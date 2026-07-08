-- Migration: Enable Row Level Security and create access policies
-- Description: Enforces strict data isolation per product spec requirements

-- =============================================================================
-- ENABLE RLS ON ALL TABLES
-- =============================================================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

-- =============================================================================
-- PROFILES POLICIES
-- All authenticated users can READ (for leaderboard). Only owner can modify.
-- =============================================================================

CREATE POLICY "Anyone can view profiles"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert their own profile"
  ON profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (select auth.jwt()->>'sub'));

CREATE POLICY "Users can update their own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (user_id = (select auth.jwt()->>'sub'));

CREATE POLICY "Users can delete their own profile"
  ON profiles
  FOR DELETE
  TO authenticated
  USING (user_id = (select auth.jwt()->>'sub'));

-- =============================================================================
-- CATEGORIES POLICIES
-- Users see global defaults (user_id IS NULL) + their own custom categories.
-- Only owner can modify their custom categories.
-- =============================================================================

CREATE POLICY "Users can view global and own categories"
  ON categories
  FOR SELECT
  TO authenticated
  USING (user_id IS NULL OR user_id = (select auth.jwt()->>'sub'));

CREATE POLICY "Users can insert their own categories"
  ON categories
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (select auth.jwt()->>'sub'));

CREATE POLICY "Users can update their own categories"
  ON categories
  FOR UPDATE
  TO authenticated
  USING (user_id = (select auth.jwt()->>'sub'));

CREATE POLICY "Users can delete their own categories"
  ON categories
  FOR DELETE
  TO authenticated
  USING (user_id = (select auth.jwt()->>'sub'));

-- =============================================================================
-- TRANSACTIONS POLICIES
-- Strict isolation: users can ONLY access their own financial records.
-- =============================================================================

CREATE POLICY "Users can view their own transactions"
  ON transactions
  FOR SELECT
  TO authenticated
  USING (user_id = (select auth.jwt()->>'sub'));

CREATE POLICY "Users can insert their own transactions"
  ON transactions
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (select auth.jwt()->>'sub'));

CREATE POLICY "Users can update their own transactions"
  ON transactions
  FOR UPDATE
  TO authenticated
  USING (user_id = (select auth.jwt()->>'sub'));

CREATE POLICY "Users can delete their own transactions"
  ON transactions
  FOR DELETE
  TO authenticated
  USING (user_id = (select auth.jwt()->>'sub'));

-- =============================================================================
-- ACHIEVEMENTS POLICIES
-- Global read-only table. All authenticated users can view. No user writes.
-- =============================================================================

CREATE POLICY "Anyone can view achievements"
  ON achievements
  FOR SELECT
  TO authenticated
  USING (true);

-- =============================================================================
-- USER_ACHIEVEMENTS POLICIES
-- Users can only view and insert their own achievement records.
-- =============================================================================

CREATE POLICY "Users can view their own achievements"
  ON user_achievements
  FOR SELECT
  TO authenticated
  USING (user_id = (select auth.jwt()->>'sub'));

CREATE POLICY "Users can insert their own achievements"
  ON user_achievements
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (select auth.jwt()->>'sub'));
