-- Ajout non destructif. Les anciennes ressources sans cible sont réservées à l’administration.
BEGIN;
CREATE TABLE IF NOT EXISTS path_requests (
  id serial PRIMARY KEY, user_id integer NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  profile text NOT NULL, parcours jsonb NOT NULL, created_at timestamp DEFAULT now() NOT NULL,
  updated_at timestamp DEFAULT now() NOT NULL
);
DO $$ DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['course_videos','live_sessions','lesson_resources'] LOOP
    EXECUTE format('ALTER TABLE %I ADD COLUMN IF NOT EXISTS target_key text, ADD COLUMN IF NOT EXISTS target_subject text NOT NULL DEFAULT '''', ADD COLUMN IF NOT EXISTS target_label text NOT NULL DEFAULT '''', ADD COLUMN IF NOT EXISTS owner_id integer REFERENCES users(id) ON DELETE SET NULL', t);
  END LOOP;
END $$;
CREATE INDEX IF NOT EXISTS ea_livesessions_scope ON live_sessions(target_key);
CREATE INDEX IF NOT EXISTS ea_coursevideos_scope ON course_videos(target_key);
CREATE INDEX IF NOT EXISTS ea_resources_scope ON lesson_resources(target_key);
CREATE TABLE IF NOT EXISTS resource_files (
  resource_id integer PRIMARY KEY REFERENCES lesson_resources(id) ON DELETE CASCADE,
  pdf text NOT NULL, created_at timestamp DEFAULT now() NOT NULL, updated_at timestamp DEFAULT now() NOT NULL
);
COMMIT;
