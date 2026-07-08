"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@clerk/nextjs/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  transactionSchema,
  type TransactionFormData,
} from "@/lib/validations/transaction";

interface UnlockedAchievement {
  name: string;
  xpReward: number;
}

export interface ActionResult {
  success: boolean;
  error?: string;
  achievements?: UnlockedAchievement[];
}

export async function createTransaction(
  data: TransactionFormData
): Promise<ActionResult> {
  // Validate input with Zod
  const parsed = transactionSchema.safeParse(data);

  if (!parsed.success) {
    const firstError = parsed.error.issues[0];
    return {
      success: false,
      error: firstError?.message ?? "Invalid form data.",
    };
  }

  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: "Not authenticated." };
  }

  const supabase = createServerSupabaseClient();

  // Insert the transaction
  const { error: insertError } = await supabase.from("transactions").insert({
    type: parsed.data.type,
    amount: parsed.data.amount,
    source: parsed.data.source,
    category_id: parsed.data.category_id,
    transaction_date: parsed.data.transaction_date,
    notes: parsed.data.notes || null,
  });

  if (insertError) {
    return {
      success: false,
      error: "Failed to save transaction. Please try again.",
    };
  }

  // === GAMIFICATION LOGIC ===
  const unlockedAchievements: UnlockedAchievement[] = [];

  try {
    // 1. Upsert profile (create if doesn't exist)
    const { data: profileData } = await supabase
      .from("profiles")
      .select("total_xp, current_streak")
      .eq("user_id", userId)
      .single();

    let currentXp = profileData?.total_xp ?? 0;
    let currentStreak = profileData?.current_streak ?? 0;

    if (!profileData) {
      await supabase.from("profiles").insert({
        user_id: userId,
        total_xp: 0,
        current_streak: 0,
      });
    }

    // 2. Count total transactions
    const { count: totalTransactions } = await supabase
      .from("transactions")
      .select("*", { count: "exact", head: true });

    // 3. Calculate streak
    const today = parsed.data.transaction_date;
    const yesterday = new Date(
      new Date(today).getTime() - 86400000
    )
      .toISOString()
      .split("T")[0];

    const { data: recentTx } = await supabase
      .from("transactions")
      .select("transaction_date")
      .neq("transaction_date", today)
      .order("transaction_date", { ascending: false })
      .limit(1);

    const lastDate = recentTx?.[0]?.transaction_date;

    if (lastDate === yesterday) {
      currentStreak += 1;
    } else if (lastDate === today) {
      // Already logged today, keep streak
    } else {
      currentStreak = 1;
    }

    // 4. Base XP for logging a transaction
    currentXp += 10;

    // 5. Check achievement triggers
    const { data: allAchievements } = await supabase
      .from("achievements")
      .select("*");

    const { data: userAchievements } = await supabase
      .from("user_achievements")
      .select("achievement_id");

    const earnedIds = new Set(
      (userAchievements ?? []).map((ua) => ua.achievement_id)
    );

    // Get distinct sources used
    const { data: sourcesData } = await supabase
      .from("transactions")
      .select("source");

    const distinctSources = new Set(
      (sourcesData ?? []).map((s) => s.source)
    );

    const achievementChecks: Record<string, boolean> = {
      "First Step": (totalTransactions ?? 0) === 1,
      "Consistent Logger": currentStreak >= 7,
      "Streak Master": currentStreak >= 30,
      "Century Club": (totalTransactions ?? 0) >= 100,
      "Diversified": distinctSources.size >= 3,
    };

    for (const achievement of allAchievements ?? []) {
      if (earnedIds.has(achievement.id)) continue;

      const condition = achievementChecks[achievement.name];
      if (condition) {
        // Unlock this achievement
        await supabase.from("user_achievements").insert({
          user_id: userId,
          achievement_id: achievement.id,
        });

        currentXp += achievement.xp_reward;
        unlockedAchievements.push({
          name: achievement.name,
          xpReward: achievement.xp_reward,
        });
      }
    }

    // 6. Update profile
    await supabase
      .from("profiles")
      .upsert({
        user_id: userId,
        total_xp: currentXp,
        current_streak: currentStreak,
      });
  } catch {
    // Gamification errors shouldn't block the transaction success
    // The transaction was already saved successfully
  }

  // Revalidate relevant pages
  revalidatePath("/dashboard");
  revalidatePath("/transactions");
  revalidatePath("/leaderboard");

  return {
    success: true,
    achievements:
      unlockedAchievements.length > 0 ? unlockedAchievements : undefined,
  };
}
