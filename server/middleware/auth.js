'use strict';

/** Require a logged-in session — redirects to / otherwise */
function requireAuth(req, res, next) {
  if (req.session && req.session.userId) return next();
  if (req.xhr || req.headers.accept?.includes('application/json')) {
    return res.status(401).json({ error: 'Απαιτείται σύνδεση.' });
  }
  res.redirect('/');
}

/** Require admin role */
function requireAdmin(req, res, next) {
  if (req.session && req.session.role === 'admin') return next();
  if (req.xhr || req.headers.accept?.includes('application/json')) {
    return res.status(403).json({ error: 'Δεν έχετε δικαίωμα πρόσβασης.' });
  }
  res.status(403).send('Forbidden');
}

module.exports = { requireAuth, requireAdmin };
