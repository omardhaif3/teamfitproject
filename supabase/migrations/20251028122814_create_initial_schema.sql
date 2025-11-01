/*
  # Initial TeamFit Database Schema

  1. New Tables
    - `profiles`
      - `id` (uuid, primary key, references auth.users)
      - `email` (text)
      - `full_name` (text)
      - `phone_number` (text)
      - `date_of_birth` (date)
      - `gender` (text)
      - `height_cm` (integer)
      - `weight_kg` (integer)
      - `fitness_level` (text)
      - `favorite_sports` (text array)
      - `profile_picture_url` (text)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `clubs`
      - `id` (uuid, primary key)
      - `name` (text)
      - `sport_type` (text)
      - `creator_id` (uuid, references profiles)
      - `photo_url` (text)
      - `created_at` (timestamptz)

    - `matches`
      - `id` (uuid, primary key)
      - `club_id` (uuid, references clubs)
      - `name` (text)
      - `venue` (text)
      - `venue_link` (text)
      - `match_date` (date)
      - `match_time` (time)
      - `sport_type` (text)
      - `max_participants` (integer)
      - `current_participants` (integer)
      - `gamification_type` (text)
      - `invite_link` (text)
      - `created_by` (uuid, references profiles)
      - `created_at` (timestamptz)

    - `club_members`
      - `id` (uuid, primary key)
      - `club_id` (uuid, references clubs)
      - `user_id` (uuid, references profiles)
      - `joined_at` (timestamptz)
      - `status` (text)

    - `match_participants`
      - `id` (uuid, primary key)
      - `match_id` (uuid, references matches)
      - `user_id` (uuid, references profiles)
      - `joined_at` (timestamptz)
      - `status` (text)

    - `notifications`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `title` (text)
      - `message` (text)
      - `type` (text)
      - `read` (boolean)
      - `created_at` (timestamptz)

    - `player_ratings`
      - `id` (uuid, primary key)
      - `rated_user_id` (uuid, references profiles)
      - `rater_user_id` (uuid, references profiles)
      - `rating` (integer)
      - `match_id` (uuid, references matches)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
    - Add policies for club/match creators to manage their resources
    - Add policies for members to view club/match data
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email text NOT NULL,
  full_name text DEFAULT '',
  phone_number text DEFAULT '',
  date_of_birth date,
  gender text DEFAULT '',
  height_cm integer DEFAULT 0,
  weight_kg integer DEFAULT 0,
  fitness_level text DEFAULT '',
  favorite_sports text[] DEFAULT '{}',
  profile_picture_url text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS clubs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  sport_type text NOT NULL,
  creator_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  photo_url text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid REFERENCES clubs(id) ON DELETE CASCADE,
  name text NOT NULL,
  venue text DEFAULT '',
  venue_link text DEFAULT '',
  match_date date,
  match_time time,
  sport_type text NOT NULL,
  max_participants integer DEFAULT 10,
  current_participants integer DEFAULT 0,
  gamification_type text DEFAULT '',
  invite_link text DEFAULT '',
  created_by uuid REFERENCES profiles(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS club_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid REFERENCES clubs(id) ON DELETE CASCADE,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  joined_at timestamptz DEFAULT now(),
  status text DEFAULT 'active',
  UNIQUE(club_id, user_id)
);

CREATE TABLE IF NOT EXISTS match_participants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id uuid REFERENCES matches(id) ON DELETE CASCADE,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  joined_at timestamptz DEFAULT now(),
  status text DEFAULT 'joined',
  UNIQUE(match_id, user_id)
);

CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  message text NOT NULL,
  type text DEFAULT 'info',
  read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS player_ratings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  rated_user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  rater_user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  rating integer CHECK (rating >= 1 AND rating <= 5),
  match_id uuid REFERENCES matches(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(rated_user_id, rater_user_id, match_id)
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE clubs ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE club_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE player_ratings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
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
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Match creators can update their matches"
  ON matches FOR UPDATE
  TO authenticated
  USING (auth.uid() = created_by)
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Match creators can delete their matches"
  ON matches FOR DELETE
  TO authenticated
  USING (auth.uid() = created_by);

CREATE POLICY "Users can view club members"
  ON club_members FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can join clubs"
  ON club_members FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can leave clubs"
  ON club_members FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view match participants"
  ON match_participants FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can join matches"
  ON match_participants FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can leave matches"
  ON match_participants FOR DELETE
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