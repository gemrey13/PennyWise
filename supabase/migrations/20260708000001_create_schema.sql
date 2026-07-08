-- Migration: Create PennyWise database schema
-- Description: Defines enums and all five core tables (profiles, categories, transactions, achievements, user_achievements)

-- =============================================================================
-- ENUMS
-- =============================================================================

CREATE TYPE transaction_type AS ENUM ('income', 'expense');
CREATE TYPE account_source AS ENUM ('Bank', 'E-Wallet', 'Cash');

-- =============================================================================
-- PROFILES
-- Linked via Clerk user_id. Tracks public username, avatar, XP, streak, preferences.
-- =============================================================================

CREATE TABLE profiles (
  user_id TEXT PRIMARY KEY DEFAULT (auth.jwt()->>'sub'),
  username TEXT,
  avatar_url TEXT,
  total_xp INTEGER NOT NULL DEFAULT 0,
  current_streak INTEGER NOT NULL DEFAULT 0,
  preferences JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- CATEGORIES
-- Global defaults have user_id = NULL. User-created categories have their Clerk ID.
-- =============================================================================

CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  user_id TEXT DEFAULT NULL,
  name TEXT NOT NULL,
  type transaction_type NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- TRANSACTIONS
-- Every financial entry (income or expense) linked to a user, category, and source.
-- =============================================================================

CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL DEFAULT (auth.jwt()->>'sub'),
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  type transaction_type NOT NULL,
  amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
  source account_source NOT NULL,
  transaction_date DATE NOT NULL DEFAULT CURRENT_DATE,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- ACHIEVEMENTS
-- Global static table defining available badges/milestones.
-- =============================================================================

CREATE TABLE achievements (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  icon_url TEXT,
  xp_reward INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- USER_ACHIEVEMENTS
-- Join table linking users to unlocked achievements with timestamp.
-- =============================================================================

CREATE TABLE user_achievements (
  id SERIAL PRIMARY KEY,
  user_id TEXT NOT NULL DEFAULT (auth.jwt()->>'sub'),
  achievement_id INTEGER NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, achievement_id)
);

-- =============================================================================
-- INDEXES
-- =============================================================================

CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_date ON transactions(transaction_date);
CREATE INDEX idx_transactions_type ON transactions(type);
CREATE INDEX idx_categories_user_id ON categories(user_id);
CREATE INDEX idx_user_achievements_user_id ON user_achievements(user_id);
