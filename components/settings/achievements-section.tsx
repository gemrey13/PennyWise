import { CheckCircle, Lock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Achievement } from "@/lib/supabase/types";

interface AchievementsSectionProps {
  achievements: Achievement[];
  earnedIds: Set<number>;
}

export function AchievementsSection({
  achievements,
  earnedIds,
}: AchievementsSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Achievements ({earnedIds.size}/{achievements.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement) => {
            const isEarned = earnedIds.has(achievement.id);
            return (
              <div
                key={achievement.id}
                className={cn(
                  "flex items-start gap-3 rounded-lg border p-3 transition-colors",
                  isEarned
                    ? "border-amber-300 bg-amber-50/50 dark:border-amber-700 dark:bg-amber-950/20"
                    : "border-border bg-muted/30 opacity-60"
                )}
              >
                <div
                  className={cn(
                    "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full",
                    isEarned
                      ? "bg-amber-100 text-amber-600 dark:bg-amber-900 dark:text-amber-400"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {isEarned ? (
                    <CheckCircle className="size-4" />
                  ) : (
                    <Lock className="size-4" />
                  )}
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-tight">
                    {achievement.name}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    {achievement.description}
                  </p>
                  <Badge
                    variant="outline"
                    className="text-xs"
                  >
                    +{achievement.xp_reward} XP
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
