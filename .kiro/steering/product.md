---
inclusion: always
---

# Product Specification: Budget & Finance Tracker

## Product Overview
A modern, high-performance, and visually sleek personal finance tracker designed to help users log income, track expenses, manage account balances across multiple sources (Bank, E-Wallet, Cash), and visualize their financial habits via an interactive dashboard. The platform incorporates a gamified system of achievements and a global community leaderboard to motivate financial consistency.

## Route Access & Authentication Rules

### 🔓 Public Routes (No Authentication Required)
- `/` -> Homepage / Marketing Landing Page
- `/about` -> About the product, features, and creators

### 🔒 Protected Routes (Authentication Strictly Required via Clerk)
- `/auth/login` -> Clerk authentication portal (Google & GitHub login)
- `/dashboard` -> Main financial dashboard with charts and quick actions
- `/transactions` -> Unified or tabbed view for managing historical Income and Expense logs
- `/leaderboard` -> Global ranking of users showcasing point leaders, stats, and visualization charts
- `/settings` -> User profile management, account configuration, and custom categories

## Key Features & Requirements

### 1. Dashboard & Analytics
- Visual overview of current month total income, total expenses, and net balance.
- Interactive charts (Recharts) showing monthly expense breakdowns and income vs. expense trends.
- **Quick Action Shortcuts**: Floating or prominent buttons to instantly trigger "Add Income" or "Add Expense" modals from anywhere on the dashboard. Controlled globally via Zustand.

### 2. Transaction Management (Income & Expenses)
- **Account Sources**: Every transaction must be linked to a specific financial source: `Bank`, `E-Wallet`, or `Cash`.
- **Income & Expense Logging**: Requires Amount, Source, Category, and Date. Contains optional Notes.

### 3. Category Isolation & Customization
- **Global Defaults**: System-provided default categories (e.g., Groceries, Food, Refund) have a `user_id` of `NULL` and are available to all users.
- **User-Specific Custom Categories**: Saved with the user's specific `user_id`. Row Level Security (RLS) ensures that user-created categories are strictly isolated and visible only to the authenticated user who created them.

### 4. Gamified Achievements & Points System
- **XP / Score**: Users earn experience points (XP) for maintaining a savings habit (e.g., +10 XP for logging an expense, +50 XP for completing a week-long logging streak, +100 XP for hitting a savings milestone).
- **Achievements/Badges**: System features unlockable badges (e.g., "Thrifty King" for keeping expenses under budget, "Consistent Logger" for a 7-day streak).
- Tracking logic is maintained in the profile state and computed upon new transaction logs.

### 5. Community Leaderboard (`/leaderboard`)
- **Public Visibility Layout**: A public leaderboard where users can see how they rank compared to other app users. Rank is determined by XP/Score or a computed "Savings Rate Efficiency Score."
- **Visuals**: Features a top 3 visual podium component followed by a rich Shadcn Table containing sorting, filtering, and pagination.
- Includes a macro analytics chart (e.g., global average savings rate vs. the leading bracket).

### 6. Global State Architecture (Zustand)
- **Modal Store**: Tracks open/closed states of global UI components (`isAddIncomeOpen`, `isAddExpenseOpen`).
- **Gamification Store**: Handles state for popping up a UI notification/toast whenever a user triggers a level-up or unlocks a financial achievement.

### 7. Database Schema Blueprint (Supabase SQL)
- **profiles**: Linked via Clerk `user_id`. Tracks public username, avatar url, `total_xp`, `current_streak`, and user preferences. Enforces a policy allowing **all** authenticated users to read profiles for leaderboard visualization, but only the owner can modify theirs.
- **categories**: Enforces isolated RLS based on `user_id IS NULL` OR `user_id = auth.uid()`.
- **transactions**: Enforces strict RLS; users can **never** view another user's private financial entries.
- **achievements**: Global static table outlining available badges.
- **user_achievements**: Join table linking `user_id` to `achievement_id` along with an `unlocked_at` timestamp.