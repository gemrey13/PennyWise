import { Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface PodiumUser {
  rank: number;
  username: string | null;
  avatar_url: string | null;
  total_xp: number;
}

interface PodiumProps {
  top3: PodiumUser[];
}

const PODIUM_CONFIG = [
  { position: 1, label: "1st", color: "text-amber-500", bgColor: "bg-amber-50 dark:bg-amber-950/30", borderColor: "border-amber-400", height: "h-32" },
  { position: 0, label: "2nd", color: "text-gray-400", bgColor: "bg-gray-50 dark:bg-gray-950/30", borderColor: "border-gray-300", height: "h-24" },
  { position: 2, label: "3rd", color: "text-orange-600", bgColor: "bg-orange-50 dark:bg-orange-950/30", borderColor: "border-orange-400", height: "h-20" },
];

function getInitials(username: string | null): string {
  if (!username) return "?";
  return username
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function Podium({ top3 }: PodiumProps) {
  if (top3.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8">
        <Trophy className="text-muted-foreground mb-2 size-12" />
        <p className="text-muted-foreground text-sm">
          No rankings yet. Start logging transactions to earn XP!
        </p>
      </div>
    );
  }

  // Reorder for podium display: 2nd, 1st, 3rd
  const displayOrder = [1, 0, 2];

  return (
    <div className="flex items-end justify-center gap-4 py-8">
      {displayOrder.map((orderIndex) => {
        const config = PODIUM_CONFIG[orderIndex];
        const user = top3[orderIndex];

        if (!user || !config) return null;

        return (
          <Card
            key={user.rank}
            className={cn(
              "flex w-28 flex-col items-center border-2 sm:w-36",
              config.borderColor,
              config.bgColor
            )}
          >
            <CardContent className="flex flex-col items-center gap-2 p-4">
              {/* Avatar */}
              <div
                className={cn(
                  "flex size-12 items-center justify-center rounded-full border-2 text-sm font-bold sm:size-14",
                  config.borderColor,
                  config.color
                )}
              >
                {user.avatar_url ? (
                  <img
                    src={user.avatar_url}
                    alt={user.username ?? "User"}
                    className="size-full rounded-full object-cover"
                  />
                ) : (
                  getInitials(user.username)
                )}
              </div>

              {/* Rank label */}
              <span className={cn("text-lg font-bold", config.color)}>
                {config.label}
              </span>

              {/* Username */}
              <p className="max-w-full truncate text-center text-xs font-medium">
                {user.username ?? "Anonymous"}
              </p>

              {/* XP */}
              <span className="text-muted-foreground text-xs">
                {user.total_xp.toLocaleString()} XP
              </span>
            </CardContent>

            {/* Podium base */}
            <div
              className={cn(
                "w-full rounded-b-lg",
                config.bgColor,
                config.height
              )}
            />
          </Card>
        );
      })}
    </div>
  );
}
