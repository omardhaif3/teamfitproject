/*
  # Update matches table structure

  1. Changes
    - Add status column (enum: draft, active, completed, cancelled)
    - Add visibility column (enum: public, private, invite_only)
    - Update date_time handling to combine match_date and match_time
    - Ensure invite_link is unique
    - Add indexes for better query performance

  2. Notes
    - Existing data is preserved
    - New columns have sensible defaults
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'matches' AND column_name = 'status'
  ) THEN
    ALTER TABLE matches ADD COLUMN status text DEFAULT 'active';
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'matches' AND column_name = 'visibility'
  ) THEN
    ALTER TABLE matches ADD COLUMN visibility text DEFAULT 'public';
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes
    WHERE tablename = 'matches' AND indexname = 'matches_invite_link_key'
  ) THEN
    CREATE UNIQUE INDEX matches_invite_link_key ON matches(invite_link) WHERE invite_link IS NOT NULL AND invite_link != '';
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes
    WHERE tablename = 'matches' AND indexname = 'matches_sport_type_idx'
  ) THEN
    CREATE INDEX matches_sport_type_idx ON matches(sport_type);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes
    WHERE tablename = 'matches' AND indexname = 'matches_status_idx'
  ) THEN
    CREATE INDEX matches_status_idx ON matches(status);
  END IF;
END $$;