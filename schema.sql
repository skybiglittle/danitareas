CREATE TABLE IF NOT EXISTS tasks (
  id         SERIAL PRIMARY KEY,
  title      TEXT NOT NULL,
  due        TIMESTAMPTZ,
  status     TEXT NOT NULL DEFAULT 'pending',  -- 'pending' | 'done'
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS tasks_status_due ON tasks (status, due);
