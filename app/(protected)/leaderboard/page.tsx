import { auth } from "@clerk/nextjs/server";

export default async function LeaderboardPage() {
  await auth.protect();

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <h1 className="text-3xl font-bold">Leaderboard</h1>
      <p className="text-muted-foreground">
        See how you rank against other PennyWise users.
      </p>
    </div>
  );
}
