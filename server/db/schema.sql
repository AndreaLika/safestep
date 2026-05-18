-- ═══════════════════════════════════════════════════════════════
--  SafeStep — PostgreSQL Schema
--  Run once:  psql $DATABASE_URL -f server/db/schema.sql
-- ═══════════════════════════════════════════════════════════════

-- Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ── Users ──────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  employee_id   VARCHAR(50)  UNIQUE NOT NULL,   -- e.g. EMP-2024-001
  full_name     VARCHAR(120) NOT NULL,
  email         VARCHAR(180) UNIQUE NOT NULL,
  password_hash TEXT         NOT NULL,
  role          VARCHAR(20)  NOT NULL DEFAULT 'employee',  -- 'employee' | 'admin'
  department    VARCHAR(100),
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  last_login    TIMESTAMPTZ
);

-- ── Sessions (stored in Postgres via connect-pg-simple) ─────────
CREATE TABLE IF NOT EXISTS session (
  sid    VARCHAR      NOT NULL COLLATE "default" PRIMARY KEY,
  sess   JSON         NOT NULL,
  expire TIMESTAMPTZ  NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_session_expire ON session (expire);

-- ── Modules catalogue ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS modules (
  id          SERIAL PRIMARY KEY,
  code        VARCHAR(20)  UNIQUE NOT NULL,  -- 'MOD01', 'MOD02', …
  title       VARCHAR(200) NOT NULL,
  description TEXT,
  duration_m  INT,                           -- estimated minutes
  sort_order  INT NOT NULL DEFAULT 0,
  is_active   BOOLEAN NOT NULL DEFAULT TRUE
);

-- Seed modules
INSERT INTO modules (code, title, description, duration_m, sort_order) VALUES
  ('MOD01', 'Πυρασφάλεια',
   'Μέθοδος P.A.S.S., τύποι πυρκαγιάς, επιλογή κατάλληλου πυροσβεστήρα.',
   15, 1),
  ('MOD02', 'Μέσα Ατομικής Προστασίας',
   'Επιλογή, χρήση και συντήρηση ΜΑΠ σύμφωνα με τα Ευρωπαϊκά Πρότυπα.',
   20, 2),
  ('MOD03', 'Ηλεκτρολογικοί Κίνδυνοι',
   'Κίνδυνοι ηλεκτροπληξίας, ασφαλείς πρακτικές και διαδικασίες LOTO.',
   25, 3)
ON CONFLICT (code) DO NOTHING;

-- ── Quiz attempts ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS quiz_attempts (
  id          SERIAL PRIMARY KEY,
  user_id     INT          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  module_id   INT          NOT NULL REFERENCES modules(id),
  score_pct   INT          NOT NULL,          -- 0-100
  passed      BOOLEAN      NOT NULL,
  answers     JSONB,                          -- [{q_index, selected, correct}, …]
  attempted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Module progress (latest passing state per user/module) ─────
CREATE TABLE IF NOT EXISTS user_progress (
  id           SERIAL PRIMARY KEY,
  user_id      INT  NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  module_id    INT  NOT NULL REFERENCES modules(id),
  completed    BOOLEAN      NOT NULL DEFAULT FALSE,
  best_score   INT          NOT NULL DEFAULT 0,
  completed_at TIMESTAMPTZ,
  UNIQUE (user_id, module_id)
);

-- ── Certificates ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS certificates (
  id            SERIAL PRIMARY KEY,
  user_id       INT          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  module_id     INT          NOT NULL REFERENCES modules(id),
  attempt_id    INT          NOT NULL REFERENCES quiz_attempts(id),
  score_pct     INT          NOT NULL,
  issued_at     TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, module_id)              -- one cert per module (upserted)
);

-- ── Indexes ────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user  ON quiz_attempts (user_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_user  ON user_progress  (user_id);
CREATE INDEX IF NOT EXISTS idx_certificates_user   ON certificates   (user_id);
