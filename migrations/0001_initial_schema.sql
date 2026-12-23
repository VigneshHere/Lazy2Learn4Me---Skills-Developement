-- =============================================================================
-- Lazy2Learn4Me Academy — Initial Cloudflare D1 Schema (DRAFT — Phase 1)
-- Status: Documentation & design draft ONLY. NOT executed or bound in Phase 1.
-- =============================================================================

PRAGMA foreign_keys = ON;

-- Core skill domains (matches src/data/skills.ts)
CREATE TABLE IF NOT EXISTS skills (
  id TEXT PRIMARY KEY,
  display_order INTEGER NOT NULL,
  title TEXT NOT NULL,
  short_title TEXT NOT NULL,
  accent_tone TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Scalable class catalog (matches src/data/classes.ts)
CREATE TABLE IF NOT EXISTS classes (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  number_label TEXT NOT NULL,
  title TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('available', 'coming-soon', 'archived')),
  estimated_minutes INTEGER NOT NULL,
  difficulty_label TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Many-to-many mapping between classes and skill domains
CREATE TABLE IF NOT EXISTS class_skills (
  class_id TEXT NOT NULL,
  skill_id TEXT NOT NULL,
  PRIMARY KEY (class_id, skill_id),
  FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE,
  FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
);

-- Future: Student profiles (requires guardian consent flow in a later phase)
CREATE TABLE IF NOT EXISTS students (
  id TEXT PRIMARY KEY,
  display_name TEXT NOT NULL,
  grade_level TEXT,
  preferred_language TEXT NOT NULL DEFAULT 'tanglish',
  guardian_consent_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (guardian_consent_status IN ('pending', 'approved', 'revoked')),
  guardian_consent_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Future: Student learning sessions
CREATE TABLE IF NOT EXISTS learning_sessions (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  class_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'in_progress'
    CHECK (status IN ('in_progress', 'completed')),
  started_at TEXT NOT NULL DEFAULT (datetime('now')),
  completed_at TEXT,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
  FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

-- Future: Activity responses collected inside interactive modules
CREATE TABLE IF NOT EXISTS activity_responses (
  id TEXT PRIMARY KEY,
  session_id TEXT NOT NULL,
  skill_id TEXT NOT NULL,
  activity_key TEXT NOT NULL,
  response_json TEXT NOT NULL,
  score INTEGER,
  submitted_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (session_id) REFERENCES learning_sessions(id) ON DELETE CASCADE,
  FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE RESTRICT
);

-- Future: Aggregated student progress per class and skill
CREATE TABLE IF NOT EXISTS progress_records (
  student_id TEXT NOT NULL,
  class_id TEXT NOT NULL,
  skill_id TEXT NOT NULL,
  progress_percent INTEGER NOT NULL DEFAULT 0 CHECK (progress_percent BETWEEN 0 AND 100),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, class_id, skill_id),
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
  FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE,
  FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
);

-- Future: Audit log for Google Apps Script MailApp teacher report dispatches
CREATE TABLE IF NOT EXISTS teacher_report_logs (
  id TEXT PRIMARY KEY,
  session_id TEXT NOT NULL,
  recipient_alias TEXT NOT NULL,
  delivery_status TEXT NOT NULL CHECK (delivery_status IN ('queued', 'sent', 'failed')),
  sent_at TEXT,
  error_summary TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (session_id) REFERENCES learning_sessions(id) ON DELETE CASCADE
);

-- Helpful lookup indexes for future teacher dashboard queries
CREATE INDEX IF NOT EXISTS idx_sessions_student ON learning_sessions(student_id);
CREATE INDEX IF NOT EXISTS idx_sessions_class ON learning_sessions(class_id);
CREATE INDEX IF NOT EXISTS idx_responses_session ON activity_responses(session_id);
CREATE INDEX IF NOT EXISTS idx_report_logs_session ON teacher_report_logs(session_id);
