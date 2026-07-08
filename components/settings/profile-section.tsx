"use client";

import { useState, useTransition } from "react";
import { Flame, Star, FileText } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { updateProfile } from "@/app/(protected)/actions/settings";

interface ProfileSectionProps {
  profile: {
    username: string | null;
    total_xp: number;
    current_streak: number;
  };
  totalTransactions: number;
}

export function ProfileSection({
  profile,
  totalTransactions,
}: ProfileSectionProps) {
  const [username, setUsername] = useState(profile.username ?? "");
  const [isPending, startTransition] = useTransition();

  function handleSave() {
    if (!username.trim()) return;

    startTransition(async () => {
      const result = await updateProfile({ username: username.trim() });
      if (result.success) {
        toast.success("Username updated!");
      } else {
        toast.error(result.error ?? "Failed to update username.");
      }
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Stats row */}
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Star className="size-4 text-amber-500" />
            <span className="text-sm font-medium">
              {profile.total_xp.toLocaleString()} XP
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Flame className="size-4 text-orange-500" />
            <span className="text-sm font-medium">
              {profile.current_streak} day streak
            </span>
          </div>
          <div className="flex items-center gap-2">
            <FileText className="size-4 text-blue-500" />
            <span className="text-sm font-medium">
              {totalTransactions} transactions
            </span>
          </div>
        </div>

        {/* Username edit */}
        <div className="grid gap-2">
          <Label htmlFor="username">Display Name</Label>
          <div className="flex gap-2">
            <Input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your display name"
              maxLength={30}
              className="max-w-sm"
            />
            <Button
              onClick={handleSave}
              disabled={isPending || !username.trim()}
              size="sm"
            >
              {isPending ? "Saving..." : "Save"}
            </Button>
          </div>
          <p className="text-muted-foreground text-xs">
            This name is visible on the leaderboard.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
