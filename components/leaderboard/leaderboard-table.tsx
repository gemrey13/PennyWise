import { Flame } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

interface LeaderboardUser {
  rank: number;
  username: string | null;
  avatar_url: string | null;
  total_xp: number;
  current_streak: number;
}

interface LeaderboardTableProps {
  users: LeaderboardUser[];
  currentUserId: string;
}

export function LeaderboardTable({ users, currentUserId }: LeaderboardTableProps) {
  if (users.length === 0) {
    return (
      <p className="text-muted-foreground py-8 text-center text-sm">
        No users on the leaderboard yet.
      </p>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-16">#</TableHead>
            <TableHead>User</TableHead>
            <TableHead className="text-right">XP</TableHead>
            <TableHead className="text-right">Streak</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => {
            const isCurrentUser = user.username === currentUserId;
            return (
              <TableRow
                key={`${user.rank}-${user.username}`}
                className={cn(
                  isCurrentUser && "bg-primary/5"
                )}
              >
                <TableCell className="font-medium">{user.rank}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {/* Avatar */}
                    <div className="bg-muted flex size-8 items-center justify-center rounded-full text-xs font-medium">
                      {user.avatar_url ? (
                        <img
                          src={user.avatar_url}
                          alt={user.username ?? "User"}
                          className="size-full rounded-full object-cover"
                        />
                      ) : (
                        (user.username?.[0] ?? "?").toUpperCase()
                      )}
                    </div>
                    <span className="text-sm font-medium">
                      {user.username ?? "Anonymous"}
                      {isCurrentUser && (
                        <span className="text-muted-foreground ml-1 text-xs">
                          (you)
                        </span>
                      )}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-right font-medium">
                  {user.total_xp.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  <span className="inline-flex items-center gap-1">
                    {user.current_streak > 0 && (
                      <Flame className="size-3 text-orange-500" />
                    )}
                    {user.current_streak}
                  </span>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
