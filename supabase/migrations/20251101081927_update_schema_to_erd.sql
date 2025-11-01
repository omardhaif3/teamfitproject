/*
  # Update schema to match ERD

  1. Rename tables to match ERD:
    - profiles -> users
    - club_members -> club_memberships
    - match_participants -> match_participations

  2. Update table structures:
    - users: add password (but since auth is handled by Supabase, maybe not needed), adjust fields
    - clubs: add description, venue, venue_link, meeting_day, meeting_time, current_members, max_members, visibility, invite_link
    - matches: remove club_id, add date_time (timestamp), status, visibility
    - club_memberships: add role
    - match_participations: no change
    - notifications: add timestamp (use created_at), is_read (use read)
    - Add invitations table

  3. Adjust foreign keys and constraints
*/

-- Rename tables
ALTER TABLE profiles RENAME TO users;
ALTER TABLE club_members RENAME TO club_memberships;
ALTER TABLE match_participants RENAME TO match_participations;

-- Update users table
ALTER TABLE users ADD COLUMN password text; -- Note: password is handled by auth.users, but adding for ERD compliance
ALTER TABLE users RENAME COLUMN height_cm TO height;
ALTER TABLE users RENAME COLUMN weight_kg TO weight;

-- Update clubs table
ALTER TABLE clubs ADD COLUMN description text DEFAULT '';
ALTER TABLE clubs ADD COLUMN venue text DEFAULT '';
ALTER TABLE clubs ADD COLUMN venue_link text DEFAULT '';
ALTER TABLE clubs ADD COLUMN meeting_day text DEFAULT '';
ALTER TABLE clubs ADD COLUMN meeting_time time DEFAULT '00:00:00';
ALTER TABLE clubs ADD COLUMN current_members integer DEFAULT 0;
ALTER TABLE clubs ADD COLUMN max_members integer DEFAULT 50;
ALTER TABLE clubs ADD COLUMN visibility text DEFAULT 'public';
ALTER TABLE clubs ADD COLUMN invite_link text DEFAULT '';

-- Update matches table
ALTER TABLE matches DROP COLUMN club_id;
ALTER TABLE matches DROP COLUMN match_date;
ALTER TABLE matches DROP COLUMN match_time;
ALTER TABLE matches DROP COLUMN name;
ALTER TABLE matches DROP COLUMN gamification_type;
ALTER TABLE matches ADD COLUMN date_time timestamptz;
ALTER TABLE matches RENAME COLUMN created_by TO creator_id;
-- status and visibility already added in previous migration

-- Update club_memberships
ALTER TABLE club_memberships ADD COLUMN role text DEFAULT 'member';

-- Update notifications
ALTER TABLE notifications RENAME COLUMN read TO is_read;
ALTER TABLE notifications ADD COLUMN timestamp timestamptz DEFAULT now();

-- Create invitations table
CREATE TABLE IF NOT EXISTS invitations (
  invite_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid REFERENCES clubs(id) ON DELETE CASCADE,
  match_id uuid REFERENCES matches(id) ON DELETE CASCADE,
  invite_link text NOT NULL UNIQUE,
  expires_at timestamptz,
  for_email text,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on invitations
ALTER TABLE invitations ENABLE ROW LEVEL SECURITY;

-- Policies for invitations
CREATE POLICY "Users can view invitations for their clubs/matches"
  ON invitations FOR SELECT
  TO authenticated
  USING (
    club_id IN (SELECT id FROM clubs WHERE creator_id = auth.uid()) OR
    match_id IN (SELECT id FROM matches WHERE creator_id = auth.uid())
  );

CREATE POLICY "Users can create invitations for their clubs/matches"
  ON invitations FOR INSERT
  TO authenticated
  WITH CHECK (
    club_id IN (SELECT id FROM clubs WHERE creator_id = auth.uid()) OR
    match_id IN (SELECT id FROM matches WHERE creator_id = auth.uid())
  );

-- Update RLS policies to use new table names
-- Drop old policies
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
DROP POLICY IF EXISTS "Users can view all clubs" ON clubs;
DROP POLICY IF EXISTS "Users can create clubs" ON clubs;
DROP POLICY IF EXISTS "Club creators can update their clubs" ON clubs;
DROP POLICY IF EXISTS "Club creators can delete their clubs" ON clubs;
DROP POLICY IF EXISTS "Users can view all matches" ON matches;
DROP POLICY IF EXISTS "Users can create matches" ON matches;
DROP POLICY IF EXISTS "Match creators can update their matches" ON matches;
DROP POLICY IF EXISTS "Match creators can delete their matches" ON matches;
DROP POLICY IF EXISTS "Users can view club members" ON club_members;
DROP POLICY IF EXISTS "Users can join clubs" ON club_members;
DROP POLICY IF EXISTS "Users can leave clubs" ON club_members;
DROP POLICY IF EXISTS "Users can view match participants" ON match_participants;
DROP POLICY IF EXISTS "Users can join matches" ON match_participants;
DROP POLICY IF EXISTS "Users can leave matches" ON match_participants;
DROP POLICY IF EXISTS "Users can view own notifications" ON notifications;
DROP POLICY IF EXISTS "Users can update own notifications" ON notifications;
DROP POLICY IF EXISTS "System can create notifications" ON notifications;
DROP POLICY IF EXISTS "Users can view all ratings" ON player_ratings;
DROP POLICY IF EXISTS "Users can create ratings" ON player_ratings;

-- Recreate policies with new table names
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can view all clubs"
  ON clubs FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create clubs"
  ON clubs FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = creator_id);

CREATE POLICY "Club creators can update their clubs"
  ON clubs FOR UPDATE
  TO authenticated
  USING (auth.uid() = creator_id)
  WITH CHECK (auth.uid() = creator_id);

CREATE POLICY "Club creators can delete their clubs"
  ON clubs FOR DELETE
  TO authenticated
  USING (auth.uid() = creator_id);

CREATE POLICY "Users can view all matches"
  ON matches FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create matches"
  ON matches FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = creator_id);

CREATE POLICY "Match creators can update their matches"
  ON matches FOR UPDATE
  TO authenticated
  USING (auth.uid() = creator_id)
  WITH CHECK (auth.uid() = creator_id);

CREATE POLICY "Match creators can delete their matches"
  ON matches FOR DELETE
  TO authenticated
  USING (auth.uid() = creator_id);

CREATE POLICY "Users can view club memberships"
  ON club_memberships FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can join clubs"
  ON club_memberships FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can leave clubs"
  ON club_memberships FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view match participations"
  ON match_participations FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can join matches"
  ON match_participations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can leave matches"
  ON match_participations FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications"
  ON notifications FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "System can create notifications"
  ON notifications FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can view all ratings"
  ON player_ratings FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create ratings"
  ON player_ratings FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = rater_user_id);
