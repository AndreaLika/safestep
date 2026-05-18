'use strict';
const express = require('express');
const pool    = require('../db/pool');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
router.use(requireAuth);

/* ── GET /api/progress ───────────────────────────────────────── */
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT up.module_id, m.code, m.title, up.completed,
              up.best_score, up.completed_at
       FROM user_progress up
       JOIN modules m ON m.id = up.module_id
       WHERE up.user_id = $1
       ORDER BY m.sort_order`,
      [req.session.userId]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Σφάλμα διακομιστή.' });
  }
});

/* ── POST /api/progress/attempt ─────────────────────────────── */
/*   Body: { module_code, score_pct, answers: [{q_index, selected, correct}] }  */
router.post('/attempt', async (req, res) => {
  const { module_code, score_pct, answers } = req.body;
  if (!module_code || score_pct == null) {
    return res.status(422).json({ error: 'module_code και score_pct απαιτούνται.' });
  }

  const pct    = Math.max(0, Math.min(100, parseInt(score_pct, 10)));
  const passed = pct >= 80;
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // Resolve module
    const mod = await client.query('SELECT id FROM modules WHERE code=$1', [module_code]);
    if (!mod.rows.length) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Module not found.' });
    }
    const moduleId = mod.rows[0].id;

    // Insert attempt
    const attempt = await client.query(
      `INSERT INTO quiz_attempts (user_id, module_id, score_pct, passed, answers)
       VALUES ($1, $2, $3, $4, $5) RETURNING id`,
      [req.session.userId, moduleId, pct, passed, JSON.stringify(answers || [])]
    );
    const attemptId = attempt.rows[0].id;

    // Upsert progress — only promote if this attempt is better
    await client.query(
      `INSERT INTO user_progress (user_id, module_id, completed, best_score, completed_at)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (user_id, module_id) DO UPDATE
         SET completed    = GREATEST(user_progress.completed::int, EXCLUDED.completed::int)::boolean,
             best_score   = GREATEST(user_progress.best_score, EXCLUDED.best_score),
             completed_at = CASE
               WHEN EXCLUDED.completed AND user_progress.completed_at IS NULL
               THEN EXCLUDED.completed_at
               ELSE user_progress.completed_at
             END`,
      [req.session.userId, moduleId, passed, pct, passed ? new Date() : null]
    );

    // Upsert certificate if passed
    if (passed) {
      await client.query(
        `INSERT INTO certificates (user_id, module_id, attempt_id, score_pct)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (user_id, module_id) DO UPDATE
           SET attempt_id = EXCLUDED.attempt_id,
               score_pct  = GREATEST(certificates.score_pct, EXCLUDED.score_pct),
               issued_at  = CASE
                 WHEN EXCLUDED.score_pct > certificates.score_pct
                 THEN NOW() ELSE certificates.issued_at END`,
        [req.session.userId, moduleId, attemptId, pct]
      );
    }

    await client.query('COMMIT');

    res.json({ ok: true, passed, score_pct: pct, attempt_id: attemptId });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Attempt error:', err.message);
    res.status(500).json({ error: 'Σφάλμα αποθήκευσης.' });
  } finally {
    client.release();
  }
});

/* ── GET /api/progress/certificate/:moduleCode ──────────────── */
router.get('/certificate/:moduleCode', async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT c.score_pct, c.issued_at,
              u.full_name, u.employee_id,
              m.title AS module_title, m.code AS module_code
       FROM certificates c
       JOIN users   u ON u.id = c.user_id
       JOIN modules m ON m.id = c.module_id
       WHERE c.user_id=$1 AND m.code=$2`,
      [req.session.userId, req.params.moduleCode]
    );
    if (!rows.length) return res.status(404).json({ error: 'Δεν βρέθηκε πιστοποιητικό.' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Σφάλμα διακομιστή.' });
  }
});


/* ── GET /api/progress/leaderboard ──────────────────────────── */
router.get('/leaderboard', async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT
        u.id, u.full_name, u.department,
        COUNT(DISTINCT CASE WHEN up.completed THEN up.module_id END)::int      AS completed_count,
        COALESCE(ROUND(AVG(CASE WHEN up.completed THEN up.best_score END)::numeric,0),0)::int AS avg_score
      FROM users u
      LEFT JOIN user_progress up ON up.user_id = u.id
      WHERE u.role = 'employee'
      GROUP BY u.id, u.full_name, u.department
      ORDER BY completed_count DESC, avg_score DESC
      LIMIT 25
    `);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Σφάλμα.' });
  }
});

module.exports = router;
