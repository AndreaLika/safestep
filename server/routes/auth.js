'use strict';
const express   = require('express');
const bcrypt    = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const pool      = require('../db/pool');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

/* ── POST /api/auth/register ─────────────────────────────────── */
router.post('/register', [
  body('full_name')
    .trim()
    .isLength({ min: 3 }).withMessage('Το όνομα πρέπει να έχει τουλάχιστον 3 χαρακτήρες.')
    .not().matches(/^\d+$/).withMessage('Το όνομα δεν μπορεί να αποτελείται μόνο από αριθμούς.'),
  body('email')
    .trim()
    .isEmail().withMessage('Μη έγκυρη διεύθυνση email.')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 8 }).withMessage('Ο κωδικός πρέπει να έχει τουλάχιστον 8 χαρακτήρες.'),
  body('department').trim().optional(),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ error: errors.array()[0].msg });
  }

  const { full_name, email, password, department } = req.body;

  try {
    // Auto-generate employee ID: SS-INITIALS-NNNN
    const initials = (full_name||'').trim().split(/\s+/).map(w=>w[0]?.toUpperCase()||'').join('').slice(0,3)||'SS';
    const { rows: cnt } = await pool.query("SELECT COUNT(*) AS c FROM users WHERE role='employee'");
    const num = String(parseInt(cnt[0].c)+1).padStart(4,'0');
    const employee_id = 'SS-' + initials + '-' + num;

    // Check uniqueness
    const dup = await pool.query(
      'SELECT id FROM users WHERE email=$1 OR employee_id=$2',
      [email, employee_id.trim()]
    );
    if (dup.rows.length) {
      const taken = dup.rows[0];
      return res.status(409).json({
        error: 'Το email ή το ID εργαζομένου χρησιμοποιείται ήδη.',
      });
    }

    const hash = await bcrypt.hash(password, 12);
    const result = await pool.query(
      `INSERT INTO users (full_name, employee_id, email, password_hash, department, role)
       VALUES ($1, $2, $3, $4, $5, 'employee') RETURNING id, full_name, employee_id, role`,
      [full_name.trim(), employee_id.trim(), email, hash, department || null]
    );

    const user = result.rows[0];

    // Auto-login after register
    req.session.regenerate((err) => {
      if (err) return res.status(500).json({ error: 'Session error.' });
      req.session.userId      = user.id;
      req.session.role        = user.role;
      req.session.full_name   = user.full_name;
      req.session.employee_id = user.employee_id;
      res.status(201).json({
        id:          user.id,
        full_name:   user.full_name,
        employee_id: user.employee_id,
        role:        user.role,
      });
    });
  } catch (err) {
    console.error('Register error:', err.message);
    res.status(500).json({ error: 'Σφάλμα διακομιστή. Δοκιμάστε ξανά.' });
  }
});

/* ── POST /api/auth/login ────────────────────────────────────── */
router.post('/login', [
  body('email').trim().isEmail().normalizeEmail(),
  body('password').notEmpty(),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ error: 'Συμπληρώστε έγκυρο email και κωδικό.' });
  }

  const { email, password } = req.body;

  try {
    const result = await pool.query(
      'SELECT id, full_name, employee_id, password_hash, role FROM users WHERE email=$1',
      [email]
    );
    const user = result.rows[0];

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Λάθος email ή κωδικός.' });
    }

    // Update last_login
    await pool.query('UPDATE users SET last_login=NOW() WHERE id=$1', [user.id]);

    req.session.regenerate((err) => {
      if (err) return res.status(500).json({ error: 'Session error.' });
      req.session.userId      = user.id;
      req.session.role        = user.role;
      req.session.full_name   = user.full_name;
      req.session.employee_id = user.employee_id;
      res.json({
        id:          user.id,
        full_name:   user.full_name,
        employee_id: user.employee_id,
        role:        user.role,
      });
    });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ error: 'Σφάλμα διακομιστή.' });
  }
});

/* ── POST /api/auth/logout ───────────────────────────────────── */
router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('safestep.sid');
    res.json({ ok: true });
  });
});

/* ── GET /api/auth/me ────────────────────────────────────────── */
router.get('/me', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT u.id, u.full_name, u.employee_id, u.email, u.role, u.department,
              up.module_id, up.completed, up.best_score, up.completed_at
       FROM users u
       LEFT JOIN user_progress up ON up.user_id = u.id
       WHERE u.id = $1`,
      [req.session.userId]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'User not found.' });

    const base = result.rows[0];
    const progress = result.rows
      .filter(r => r.module_id)
      .map(r => ({
        module_id:    r.module_id,
        completed:    r.completed,
        best_score:   r.best_score,
        completed_at: r.completed_at,
      }));

    res.json({
      id:          base.id,
      full_name:   base.full_name,
      employee_id: base.employee_id,
      email:       base.email,
      role:        base.role,
      department:  base.department,
      progress,
    });
  } catch (err) {
    console.error('Me error:', err.message);
    res.status(500).json({ error: 'Σφάλμα διακομιστή.' });
  }
});

module.exports = router;

/* ── PUT /api/auth/profile ───────────────────────────────────── */
router.put('/profile', requireAuth, async (req, res) => {
  try {
    const { full_name, department } = req.body;
    if (full_name && full_name.trim().length < 3)
      return res.status(400).json({ error: 'Το όνομα πρέπει να έχει τουλάχιστον 3 χαρακτήρες.' });
    await pool.query(
      `UPDATE users SET
        full_name  = COALESCE(NULLIF($1,''), full_name),
        department = COALESCE(NULLIF($2,''), department)
       WHERE id = $3`,
      [full_name?.trim() || null, department || null, req.session.userId]
    );
    // Update session name
    if (full_name) req.session.full_name = full_name.trim();
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Σφάλμα αποθήκευσης.' });
  }
});

/* ── POST /api/auth/change-password ─────────────────────────── */
router.post('/change-password', requireAuth, async (req, res) => {
  try {
    const { current_password, new_password } = req.body;
    if (!current_password || !new_password)
      return res.status(400).json({ error: 'Συμπληρώστε τρέχοντα και νέο κωδικό.' });
    if (new_password.length < 8)
      return res.status(400).json({ error: 'Ο νέος κωδικός πρέπει να έχει τουλάχιστον 8 χαρακτήρες.' });
    const u = await pool.query('SELECT password_hash FROM users WHERE id=$1', [req.session.userId]);
    const ok = await bcrypt.compare(current_password, u.rows[0].password_hash);
    if (!ok) return res.status(400).json({ error: 'Λάθος τρέχων κωδικός.' });
    const hash = await bcrypt.hash(new_password, 12);
    await pool.query('UPDATE users SET password_hash=$1 WHERE id=$2', [hash, req.session.userId]);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Σφάλμα αποθήκευσης.' });
  }
});

module.exports = router;
