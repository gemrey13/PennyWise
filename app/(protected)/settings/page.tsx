import { auth } from "@clerk/nextjs/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Separator } from "@/components/ui/separator";
import { ProfileSection } from "@/components/settings/profile-section";
import { AchievementsSection } from "@/components/settings/achievements-section";
import { CategoryManager } from "@/components/settings/category-manager";
import type { Achievement, Category } from "@/lib/supabase/types";

export default async function SettingsPage() {
  const { userId } = await auth.protect();

  const supabase = createServerSupabaseClient();

  // Fetch user profile (create if doesn't exist)
  const { data: profileData } = await supabase
    .from("profiles")
    .select("username, total_xp, current_streak")
    .eq("user_id", userId)
    .single();

  const profile = profileData ?? {
    username: null,
    total_xp: 0,
    current_streak: 0,
  };

  // If no profile exists, create one
  if (!profileData) {
    await supabase.from("profiles").insert({
      user_id: userId,
      total_xp: 0,
      current_streak: 0,
    });
  }

  // Fetch total transaction count
  const { count: totalTransactions } = await supabase
    .from("transactions")
    .select("*", { count: "exact", head: true });

  // Fetch all achievements
  const { data: achievementsData } = await supabase
    .from("achievements")
    .select("*")
    .order("xp_reward", { ascending: true });

  const achievements = (achievementsData ?? []) as Achievement[];

  // Fetch user's earned achievement IDs
  const { data: userAchievementsData } = await supabase
    .from("user_achievements")
    .select("achievement_id");

  const earnedIds = new Set(
    (userAchievementsData ?? []).map((ua) => ua.achievement_id)
  );

  // Fetch all categories (RLS will filter to global + own)
  const { data: categoriesData } = await supabase
    .from("categories")
    .select("*")
    .order("name", { ascending: true });

  const categories = (categoriesData ?? []) as Category[];

  return (
    <div className="flex flex-1 flex-col gap-6 p-4">
      <h1 className="text-3xl font-bold">Settings</h1>

      <ProfileSection
        profile={profile}
        totalTransactions={totalTransactions ?? 0}
      />

      <Separator />

      <AchievementsSection
        achievements={achievements}
        earnedIds={earnedIds}
      />

      <Separator />

      <CategoryManager categories={categories} userId={userId} />
    </div>
  );
}
