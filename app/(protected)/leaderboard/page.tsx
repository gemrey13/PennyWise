import { auth } from "@clerk/nextjs/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Podium } from "@/components/leaderboard/podium";
import { LeaderboardTable } from "@/components/leaderboard/leaderboard-table";
import type { Profile } from "@/lib/supabase/types";

export default async function LeaderboardPage() {
  const { userId } = await auth.protect();

  const supabase = createServerSupabaseClient();

  // Fetch all profiles ordered by total_xp descending
  const { data: profiles, error } = await supabase
    .from("profiles")
    .select("user_id, username, avatar_url, total_xp, current_streak")
    .order("total_xp", { ascending: false });

  if (error) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4">
        <h1 className="text-3xl font-bold">Leaderboard</h1>
        <p className="text-destructive">
          Failed to load leaderboard. Please try again.
        </p>
      </div>
    );
  }

  const allProfiles = (profiles ?? []) as Pick<
    Profile,
    "user_id" | "username" | "avatar_url" | "total_xp" | "current_streak"
  >[];

  // Add rank numbers
  const rankedUsers = allProfiles.map((profile, index) => ({
    rank: index + 1,
    username: profile.username,
    avatar_url: profile.avatar_url,
    total_xp: profile.total_xp,
    current_streak: profile.current_streak,
  }));

  // Split into top 3 for podium
  const top3 = rankedUsers.slice(0, 3);

  // Empty state
  if (rankedUsers.length === 0) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4">
        <h1 className="text-3xl font-bold">Leaderboard</h1>
        <div className="flex flex-1 flex-col items-center justify-center gap-2 py-12">
          <p className="text-muted-foreground text-lg">
            No rankings yet.
          </p>
          <p className="text-muted-foreground text-sm">
            Start logging transactions to earn XP and climb the leaderboard!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-6 p-4">
      <h1 className="text-3xl font-bold">Leaderboard</h1>

      {/* Top 3 Podium */}
      <Podium top3={top3} />

      {/* Full Rankings Table */}
      <LeaderboardTable users={rankedUsers} currentUserId={userId} />
    </div>
  );
}
