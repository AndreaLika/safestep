'use strict';
require('dotenv').config();

const express        = require('express');
const session        = require('express-session');
const pgSession      = require('connect-pg-simple')(session);
const cors           = require('cors');
const path           = require('path');
const pool           = require('./db/pool');

const authRoutes     = require('./routes/auth');
const progressRoutes = require('./routes/progress');
const adminRoutes    = require('./routes/admin');

const app  = express();
const PORT = process.env.PORT || 3000;

// Trust the platform proxy (Render, Fly, etc.) so secure cookies work
app.set('trust proxy', 1);

/* ── Body parsing ────────────────────────────────────────────── */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ── CORS (dev only — remove in production) ─────────────────── */
if (process.env.NODE_ENV !== 'production') {
  app.use(cors({ origin: true, credentials: true }));
}

/* ── Sessions stored in Postgres ────────────────────────────── */
app.use(session({
  store: new pgSession({
    pool,
    tableName: 'session',
    createTableIfMissing: false,   // table is created by schema.sql
  }),
  name:              'safestep.sid',
  secret:            process.env.SESSION_SECRET || 'dev-secret-change-me',
  resave:            false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure:   process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge:   8 * 60 * 60 * 1000,  // 8 hours
  },
}));

/* ── API routes ──────────────────────────────────────────────── */
app.use('/api/auth',     authRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/admin',    adminRoutes);

/* ── Serve static frontend ───────────────────────────────────── */
app.use(express.static(path.join(__dirname, '..', 'public')));

// Admin dashboard SPA — served at /admin
app.get('/admin*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'admin.html'));
});

// All other routes → main app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

/* ── Start ───────────────────────────────────────────────────── */
app.listen(PORT, () => {
  console.log(`\n🚀  SafeStep running at http://localhost:${PORT}`);
  console.log(`    ENV: ${process.env.NODE_ENV || 'development'}\n`);
});
