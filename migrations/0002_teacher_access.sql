BEGIN;
ALTER TABLE tutoring_requests ADD COLUMN IF NOT EXISTS teacher_id integer REFERENCES users(id) ON DELETE SET NULL;
CREATE TABLE IF NOT EXISTS teaching_scopes (
  id serial PRIMARY KEY,
  teacher_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  target_key text NOT NULL,
  target_label text NOT NULL,
  target_subject text NOT NULL,
  created_at timestamp DEFAULT now() NOT NULL,
  updated_at timestamp DEFAULT now() NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS ea_teaching_unique ON teaching_scopes(teacher_id, target_key, target_subject);
COMMIT;
