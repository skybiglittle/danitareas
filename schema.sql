CREATE TABLE IF NOT EXISTS tasks (
  id         SERIAL PRIMARY KEY,
  title      TEXT NOT NULL,
  due        TIMESTAMPTZ,
  status     TEXT NOT NULL DEFAULT 'pending',  -- 'pending' | 'done'
  recurrence TEXT,                              -- NULL | 'daily' | 'weekly' | 'monthly'
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- Si la tabla ya existía, esta línea añade la columna nueva:
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS recurrence TEXT;
CREATE INDEX IF NOT EXISTS tasks_status_due ON tasks (status, due);
