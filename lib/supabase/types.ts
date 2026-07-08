/**
 * TypeScript types for the PennyWise database schema.
 * These mirror the PostgreSQL tables defined in supabase/migrations/.
 */

// =============================================================================
// ENUMS
// =============================================================================

export type TransactionType = "income" | "expense";

export type AccountSource = "Bank" | "E-Wallet" | "Cash";

// =============================================================================
// TABLE TYPES
// =============================================================================

export interface Profile {
  user_id: string;
  username: string | null;
  avatar_url: string | null;
  total_xp: number;
  current_streak: number;
  preferences: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  user_id: string | null;
  name: string;
  type: TransactionType;
  created_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  category_id: number | null;
  type: TransactionType;
  amount: number;
  source: AccountSource;
  transaction_date: string;
  notes: string | null;
  created_at: string;
}

export interface Achievement {
  id: number;
  name: string;
  description: string;
  icon_url: string | null;
  xp_reward: number;
  created_at: string;
}

export interface UserAchievement {
  id: number;
  user_id: string;
  achievement_id: number;
  unlocked_at: string;
}

// =============================================================================
// INSERT TYPES (omit auto-generated fields)
// =============================================================================

export type ProfileInsert = Omit<Profile, "created_at" | "updated_at"> &
  Partial<Pick<Profile, "created_at" | "updated_at">>;

export type CategoryInsert = Omit<Category, "id" | "created_at">;

export type TransactionInsert = Omit<
  Transaction,
  "id" | "user_id" | "created_at"
> &
  Partial<Pick<Transaction, "user_id">>;

export type AchievementInsert = Omit<Achievement, "id" | "created_at">;

export type UserAchievementInsert = Omit<
  UserAchievement,
  "id" | "user_id" | "unlocked_at"
> &
  Partial<Pick<UserAchievement, "user_id" | "unlocked_at">>;

// =============================================================================
// UPDATE TYPES (all fields optional except id)
// =============================================================================

export type ProfileUpdate = Partial<
  Omit<Profile, "user_id" | "created_at">
>;

export type CategoryUpdate = Partial<Omit<Category, "id" | "created_at">>;

export type TransactionUpdate = Partial<
  Omit<Transaction, "id" | "user_id" | "created_at">
>;
