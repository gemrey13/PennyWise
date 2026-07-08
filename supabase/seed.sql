-- Seed: Default categories and achievements for PennyWise
-- Run after migrations to populate the database with initial data.

-- =============================================================================
-- DEFAULT EXPENSE CATEGORIES (user_id = NULL → global/available to all users)
-- =============================================================================

INSERT INTO categories (user_id, name, type) VALUES
  (NULL, 'Groceries', 'expense'),
  (NULL, 'Food & Dining', 'expense'),
  (NULL, 'Transportation', 'expense'),
  (NULL, 'Utilities', 'expense'),
  (NULL, 'Entertainment', 'expense'),
  (NULL, 'Shopping', 'expense'),
  (NULL, 'Healthcare', 'expense'),
  (NULL, 'Education', 'expense'),
  (NULL, 'Rent', 'expense'),
  (NULL, 'Other', 'expense');

-- =============================================================================
-- DEFAULT INCOME CATEGORIES (user_id = NULL → global/available to all users)
-- =============================================================================

INSERT INTO categories (user_id, name, type) VALUES
  (NULL, 'Salary', 'income'),
  (NULL, 'Freelance', 'income'),
  (NULL, 'Business', 'income'),
  (NULL, 'Investments', 'income'),
  (NULL, 'Refund', 'income'),
  (NULL, 'Gift', 'income'),
  (NULL, 'Other', 'income');

-- =============================================================================
-- ACHIEVEMENTS
-- =============================================================================

INSERT INTO achievements (name, description, icon_url, xp_reward) VALUES
  ('First Step', 'Log your first transaction', NULL, 10),
  ('Consistent Logger', 'Maintain a 7-day logging streak', NULL, 50),
  ('Thrifty King', 'Keep expenses under budget for a full month', NULL, 100),
  ('Savings Star', 'Reach a savings milestone of $1,000', NULL, 100),
  ('Century Club', 'Log 100 transactions', NULL, 200),
  ('Budget Beginner', 'Create your first custom category', NULL, 15),
  ('Streak Master', 'Maintain a 30-day logging streak', NULL, 150),
  ('Big Spender Awareness', 'Review a month where expenses exceeded income', NULL, 25),
  ('Diversified', 'Log transactions across all 3 account sources', NULL, 30),
  ('Half Year Hero', 'Use PennyWise for 6 consecutive months', NULL, 300);
