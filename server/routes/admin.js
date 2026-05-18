'use strict';
const express = require('express');
const pool    = require('../db/pool');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();
router.use(requireAuth, requireAdmin);

/* ── GET /api/admin/stats ────────────────────────────────────── */
router.get('/stats', async (req, res) => {
  try {
    const [totals, recent, topScores] = await Promise.all([
      pool.query(`
        SELECT
          (SELECT COUNT(*) FROM users WHERE role='employee')                    AS total_employees,
          (SELECT COUNT(*) FROM quiz_attempts)                                  AS total_attempts,
          (SELECT COUNT(*) FROM quiz_attempts WHERE passed=true)                AS total_passes,
          (SELECT COUNT(*) FROM certificates)                                   AS total_certs,
          (SELECT COUNT(DISTINCT user_id) FROM user_progress WHERE completed)   AS employees_with_cert
      `),
      pool.query(`
        SELECT u.full_name, u.employee_id, qa.score_pct, qa.passed, qa.attempted_at,
               m.title AS module_title
        FROM quiz_attempts qa
        JOIN users   u ON u.id = qa.user_id
        JOIN modules m ON m.id = qa.module_id
        ORDER BY qa.attempted_at DESC
        LIMIT 10
      `),
      pool.query(`
        SELECT u.full_name, u.employee_id, qa.score_pct, m.title AS module_title
        FROM quiz_attempts qa
        JOIN users   u ON u.id = qa.user_id
        JOIN modules m ON m.id = qa.module_id
        WHERE qa.passed = true
        ORDER BY qa.score_pct DESC, qa.attempted_at DESC
        LIMIT 5
      `),
    ]);

    res.json({
      stats:      totals.rows[0],
      recent:     recent.rows,
      top_scores: topScores.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Σφάλμα διακομιστή.' });
  }
});

/* ── GET /api/admin/employees ────────────────────────────────── */
router.get('/employees', async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT
        u.id, u.full_name, u.employee_id, u.email, u.department,
        u.created_at, u.last_login,
        COUNT(DISTINCT up.module_id) FILTER (WHERE up.completed)  AS modules_completed,
        COUNT(DISTINCT c.id)                                       AS certificates,
        MAX(qa.attempted_at)                                       AS last_activity
      FROM users u
      LEFT JOIN user_progress up ON up.user_id = u.id
      LEFT JOIN certificates  c  ON c.user_id  = u.id
      LEFT JOIN quiz_attempts qa ON qa.user_id  = u.id
      WHERE u.role = 'employee'
      GROUP BY u.id
      ORDER BY u.full_name
    `);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Σφάλμα διακομιστή.' });
  }
});

/* ── GET /api/admin/employees/:id ────────────────────────────── */
router.get('/employees/:id', async (req, res) => {
  const userId = parseInt(req.params.id, 10);
  try {
    const [user, progress, attempts] = await Promise.all([
      pool.query(
        'SELECT id, full_name, employee_id, email, department, created_at, last_login FROM users WHERE id=$1',
        [userId]
      ),
      pool.query(
        `SELECT up.*, m.code, m.title FROM user_progress up
         JOIN modules m ON m.id = up.module_id WHERE up.user_id=$1`,
        [userId]
      ),
      pool.query(
        `SELECT qa.*, m.code, m.title FROM quiz_attempts qa
         JOIN modules m ON m.id = qa.module_id
         WHERE qa.user_id=$1 ORDER BY qa.attempted_at DESC`,
        [userId]
      ),
    ]);
    if (!user.rows.length) return res.status(404).json({ error: 'Not found.' });
    res.json({ user: user.rows[0], progress: progress.rows, attempts: attempts.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Σφάλμα διακομιστή.' });
  }
});

/* ── DELETE /api/admin/employees/:id ─────────────────────────── */
router.delete('/employees/:id', async (req, res) => {
  const userId = parseInt(req.params.id, 10);
  if (userId === req.session.userId) {
    return res.status(400).json({ error: 'Δεν μπορείτε να διαγράψετε τον εαυτό σας.' });
  }
  try {
    await pool.query('DELETE FROM users WHERE id=$1 AND role=$2', [userId, 'employee']);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Σφάλμα διαγραφής.' });
  }
});

/* ── PATCH /api/admin/employees/:id ─────────────────────────── */
router.patch('/employees/:id', async (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const { department } = req.body;
  try {
    await pool.query('UPDATE users SET department=$1 WHERE id=$2', [department, userId]);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Σφάλμα ενημέρωσης.' });
  }
});

/* ── GET /api/admin/charts ───────────────────────────────────── */
router.get('/charts', async (req, res) => {
  try {
    const [overview, departments, modules] = await Promise.all([
      pool.query(`
        SELECT COUNT(DISTINCT user_id)::int AS completed_any
        FROM user_progress
        WHERE completed = true
      `),
      pool.query(`
        SELECT COALESCE(NULLIF(TRIM(department), ''), 'Άλλο') AS dept,
               COUNT(*)::int AS count
        FROM users
        WHERE role = 'employee'
        GROUP BY 1
        ORDER BY count DESC
      `),
      pool.query(`
        SELECT m.code,
               COUNT(DISTINCT up.user_id) FILTER (WHERE up.completed)::int AS completed,
               COALESCE(ROUND(AVG(up.best_score) FILTER (WHERE up.completed)::numeric, 1), 0)::float AS avg_score
        FROM modules m
        LEFT JOIN user_progress up ON up.module_id = m.id
        GROUP BY m.id, m.code, m.sort_order
        ORDER BY m.sort_order
      `),
    ]);

    res.json({
      overview:    overview.rows[0],
      departments: departments.rows,
      modules:     modules.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Σφάλμα διακομιστή.' });
  }
});

module.exports = router;

/* ── GET /api/admin/export ───────────────────────────────────── */
router.get('/export', async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT
        u.employee_id,
        u.full_name,
        u.email,
        COALESCE(u.department,'—')                                             AS department,
        COUNT(DISTINCT CASE WHEN up.completed THEN up.module_id END)::int      AS completed_modules,
        COALESCE(ROUND(AVG(CASE WHEN up.completed THEN up.best_score END)::numeric,1),0) AS avg_score,
        COALESCE(STRING_AGG(DISTINCT CASE WHEN up.completed THEN m.code END, ', ' ORDER BY CASE WHEN up.completed THEN m.code END),'—') AS codes,
        TO_CHAR(u.created_at,'DD/MM/YYYY')                                     AS registered,
        COALESCE(TO_CHAR(u.last_login,'DD/MM/YYYY HH24:MI'),'—')               AS last_login
      FROM users u
      LEFT JOIN user_progress up ON up.user_id = u.id
      LEFT JOIN modules m ON m.id = up.module_id
      WHERE u.role = 'employee'
      GROUP BY u.id, u.employee_id, u.full_name, u.email, u.department, u.created_at, u.last_login
      ORDER BY u.full_name
    `);

    const hdr = 'ID,Ονοματεπώνυμο,Email,Τμήμα,Modules Ολοκληρωμένα,Μέσος Βαθμός,Κωδικοί,Εγγραφή,Τελευταία Σύνδεση\r\n';
    const body = rows.map(r =>
      [r.employee_id, `"${r.full_name}"`, r.email, `"${r.department}"`,
       r.completed_modules, r.avg_score, `"${r.codes}"`, r.registered, `"${r.last_login}"`].join(',')
    ).join('\r\n');

    const date = new Date().toISOString().split('T')[0];
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="safestep-report-${date}.csv"`);
    res.send('\uFEFF' + hdr + body);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Σφάλμα εξαγωγής.' });
  }
});
