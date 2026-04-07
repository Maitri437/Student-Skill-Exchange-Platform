/*
  # SkillSwap Database Schema

  ## Overview
  Creates the complete database schema for the SkillSwap platform - a student skill exchange system.

  ## New Tables
  
  ### `profiles`
  - `id` (uuid, primary key, references auth.users)
  - `full_name` (text) - Student's full name
  - `email` (text) - Student's email
  - `university` (text) - University/institution name
  - `major` (text) - Field of study
  - `year_of_study` (text) - Academic year
  - `bio` (text) - Short biography
  - `avatar_url` (text) - Profile picture URL
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `skills`
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles) - Skill owner
  - `skill_name` (text) - Name of the skill
  - `category` (text) - Skill category (Programming, Design, Language, etc.)
  - `proficiency_level` (text) - Beginner, Intermediate, Advanced, Expert
  - `description` (text) - Detailed description
  - `can_teach` (boolean) - Available to teach this skill
  - `want_to_learn` (boolean) - Want to learn this skill
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `exchange_requests`
  - `id` (uuid, primary key)
  - `sender_id` (uuid, references profiles) - Request sender
  - `receiver_id` (uuid, references profiles) - Request receiver
  - `sender_skill_id` (uuid, references skills) - Skill offered by sender
  - `receiver_skill_id` (uuid, references skills) - Skill requested from receiver
  - `message` (text) - Request message
  - `status` (text) - pending, accepted, rejected, completed
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ## Security
  - RLS enabled on all tables
  - Policies for authenticated users to manage their own data
  - Public read access for skills and profiles (for browsing)
  - Private access for exchange requests (only involved parties)
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  email text NOT NULL,
  university text DEFAULT '',
  major text DEFAULT '',
  year_of_study text DEFAULT '',
  bio text DEFAULT '',
  avatar_url text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create skills table
CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  skill_name text NOT NULL,
  category text NOT NULL,
  proficiency_level text NOT NULL,
  description text DEFAULT '',
  can_teach boolean DEFAULT false,
  want_to_learn boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create exchange_requests table
CREATE TABLE IF NOT EXISTS exchange_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  receiver_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  sender_skill_id uuid REFERENCES skills(id) ON DELETE CASCADE,
  receiver_skill_id uuid REFERENCES skills(id) ON DELETE CASCADE,
  message text DEFAULT '',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE exchange_requests ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Anyone can view profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Skills policies
CREATE POLICY "Anyone can view skills"
  ON skills FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own skills"
  ON skills FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own skills"
  ON skills FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own skills"
  ON skills FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Exchange requests policies
CREATE POLICY "Users can view their exchange requests"
  ON exchange_requests FOR SELECT
  TO authenticated
  USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

CREATE POLICY "Users can create exchange requests"
  ON exchange_requests FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = sender_id);

CREATE POLICY "Receivers can update request status"
  ON exchange_requests FOR UPDATE
  TO authenticated
  USING (auth.uid() = receiver_id OR auth.uid() = sender_id)
  WITH CHECK (auth.uid() = receiver_id OR auth.uid() = sender_id);

CREATE POLICY "Senders can delete their requests"
  ON exchange_requests FOR DELETE
  TO authenticated
  USING (auth.uid() = sender_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_skills_user_id ON skills(user_id);
CREATE INDEX IF NOT EXISTS idx_skills_category ON skills(category);
CREATE INDEX IF NOT EXISTS idx_exchange_requests_sender ON exchange_requests(sender_id);
CREATE INDEX IF NOT EXISTS idx_exchange_requests_receiver ON exchange_requests(receiver_id);
CREATE INDEX IF NOT EXISTS idx_exchange_requests_status ON exchange_requests(status);