-- JobCrypt Detectives schema. Safe to re-run (IF NOT EXISTS).
-- Every user-owned table has user_id. Always filter by it.

CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS companies (
  id         SERIAL PRIMARY KEY,
  user_id    INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name       VARCHAR(150) NOT NULL,
  website    TEXT,
  location   VARCHAR(150),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- SHARED TABLE. Do not change without telling the other person.
CREATE TABLE IF NOT EXISTS cases (
  id               SERIAL PRIMARY KEY,
  user_id          INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  company_id       INT REFERENCES companies(id) ON DELETE SET NULL,
  company_name     VARCHAR(150) NOT NULL,
  role             VARCHAR(150) NOT NULL,
  package          VARCHAR(100),
  location         VARCHAR(150),
  status           VARCHAR(30) NOT NULL DEFAULT 'new_case'
    CHECK (status IN ('new_case','investigating','evidence_submitted','under_review',
                      'assessment','interrogation','case_solved','buried','cold_case','withdrawn')),
  drive_date       DATE,
  deadline         DATE,
  eligibility      TEXT,
  application_link TEXT,
  rounds           TEXT[] DEFAULT '{}',
  readiness        INT NOT NULL DEFAULT 0 CHECK (readiness BETWEEN 0 AND 100),
  buried_reason    TEXT,
  last_touched_at  TIMESTAMPTZ DEFAULT NOW(),
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at       TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_cases_user ON cases(user_id);
CREATE INDEX IF NOT EXISTS idx_cases_status ON cases(user_id, status);

CREATE TABLE IF NOT EXISTS case_status_history (
  id          SERIAL PRIMARY KEY,
  user_id     INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  case_id     INT NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
  from_status VARCHAR(30),
  to_status   VARCHAR(30) NOT NULL,
  note        TEXT,
  changed_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Prep side (Serein)
CREATE TABLE IF NOT EXISTS clue_items (
  id         SERIAL PRIMARY KEY,
  user_id    INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  case_id    INT NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
  category   VARCHAR(30) NOT NULL
    CHECK (category IN ('aptitude','dsa','technical','hr','resume','other')),
  title      TEXT NOT NULL,
  done       BOOLEAN NOT NULL DEFAULT FALSE,
  done_at    TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS documents (
  id          SERIAL PRIMARY KEY,
  user_id     INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  case_id     INT REFERENCES cases(id) ON DELETE CASCADE,
  type        VARCHAR(30) NOT NULL
    CHECK (type IN ('cv','cover_letter','portfolio','certificate','other')),
  name        VARCHAR(200) NOT NULL,
  file_url    TEXT NOT NULL,
  version     VARCHAR(50),
  uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS evidence_notes (
  id         SERIAL PRIMARY KEY,
  user_id    INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  case_id    INT NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
  type       VARCHAR(30) NOT NULL
    CHECK (type IN ('note','past_question','experience','research','link')),
  title      VARCHAR(200),
  content    TEXT,
  url        TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contacts (
  id         SERIAL PRIMARY KEY,
  user_id    INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  case_id    INT REFERENCES cases(id) ON DELETE CASCADE,
  company_id INT REFERENCES companies(id) ON DELETE SET NULL,
  name       VARCHAR(150) NOT NULL,
  role       VARCHAR(150),
  email      VARCHAR(255),
  phone      VARCHAR(50),
  linkedin   TEXT,
  notes      TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS interrogations (
  id           SERIAL PRIMARY KEY,
  user_id      INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  case_id      INT REFERENCES cases(id) ON DELETE CASCADE,
  kind         VARCHAR(10) NOT NULL DEFAULT 'mock' CHECK (kind IN ('mock','real')),
  held_on      DATE NOT NULL,
  interviewer  VARCHAR(150),
  topics       TEXT[] DEFAULT '{}',
  self_rating  INT CHECK (self_rating BETWEEN 1 AND 5),
  notes        TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS case_reports (
  id           SERIAL PRIMARY KEY,
  user_id      INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  case_id      INT NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
  what_worked  TEXT,
  what_failed  TEXT,
  improve_next TEXT,
  epitaph      VARCHAR(200),
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- Tracking side (Rex)
CREATE TABLE IF NOT EXISTS reminders (
  id         SERIAL PRIMARY KEY,
  user_id    INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  case_id    INT REFERENCES cases(id) ON DELETE CASCADE,
  type       VARCHAR(30) NOT NULL
    CHECK (type IN ('deadline','drive','assessment','interview','follow_up','cold_case')),
  title      VARCHAR(200) NOT NULL,
  remind_at  TIMESTAMPTZ NOT NULL,
  sent       BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Gamification (Serein)
CREATE TABLE IF NOT EXISTS user_xp (
  user_id        INT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  xp             INT NOT NULL DEFAULT 0,
  level          VARCHAR(30) NOT NULL DEFAULT 'Rookie',
  current_streak INT NOT NULL DEFAULT 0,
  best_streak    INT NOT NULL DEFAULT 0,
  last_active_on DATE
);

CREATE TABLE IF NOT EXISTS badges (
  id         SERIAL PRIMARY KEY,
  user_id    INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  code       VARCHAR(50) NOT NULL,
  earned_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, code)
);

CREATE TABLE IF NOT EXISTS activity_logs (
  id         SERIAL PRIMARY KEY,
  user_id    INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  action     VARCHAR(80) NOT NULL,
  case_id    INT REFERENCES cases(id) ON DELETE SET NULL,
  meta       JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
