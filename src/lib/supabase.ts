import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type User = {
  id: string;
  email: string;
  password?: string;
  full_name: string;
  phone_number: string;
  date_of_birth: string | null;
  gender: string;
  height: number;
  weight: number;
  fitness_level: string;
  favorite_sports: string[];
  profile_picture_url: string;
  created_at: string;
  updated_at: string;
};

export type Club = {
  id: string;
  name: string;
  description: string;
  photo_url: string;
  sport_type: string;
  venue: string;
  venue_link: string;
  meeting_day: string;
  meeting_time: string;
  current_members: number;
  max_members: number;
  visibility: string;
  invite_link: string;
  creator_id: string;
  created_at: string;
};

export type Match = {
  id: string;
  sport_type: string;
  venue: string;
  venue_link: string;
  date_time: string;
  current_participants: number;
  max_participants: number;
  status: string;
  visibility: string;
  invite_link: string;
  creator_id: string;
  created_at: string;
};

export type ClubMembership = {
  membership_id: string;
  club_id: string;
  user_id: string;
  joined_at: string;
  role: string;
  status: string;
};

export type MatchParticipation = {
  participation_id: string;
  match_id: string;
  user_id: string;
  joined_at: string;
  status: string;
};

export type Notification = {
  notification_id: string;
  user_id: string;
  title: string;
  message: string;
  timestamp: string;
  type: string;
  is_read: boolean;
};

export type Invitation = {
  invite_id: string;
  club_id?: string;
  match_id?: string;
  invite_link: string;
  expires_at: string | null;
  for_email: string;
};
