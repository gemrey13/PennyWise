"use client";

import { useEffect } from "react";
import { Flame, Star, Trophy, X } from "lucide-react";
import {
  useGamificationStore,
  type NotificationType,
} from "@/store/gamification-store";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<NotificationType, typeof Trophy> = {
  "badge-unlocked": Trophy,
  "streak-milestone": Flame,
  "level-up": Star,
};

const ACCENT_MAP: Record<NotificationType, string> = {
  "badge-unlocked": "border-amber-400 bg-amber-50 dark:bg-amber-950/30",
  "streak-milestone": "border-orange-400 bg-orange-50 dark:bg-orange-950/30",
  "level-up": "border-purple-400 bg-purple-50 dark:bg-purple-950/30",
};

const ICON_COLOR_MAP: Record<NotificationType, string> = {
  "badge-unlocked": "text-amber-500",
  "streak-milestone": "text-orange-500",
  "level-up": "text-purple-500",
};

export function GamificationNotification() {
  const { notifications, dismissNotification } = useGamificationStore();

  // Auto-dismiss after 5 seconds
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    for (const notification of notifications) {
      const timer = setTimeout(() => {
        dismissNotification(notification.id);
      }, 5000);
      timers.push(timer);
    }

    return () => {
      for (const timer of timers) {
        clearTimeout(timer);
      }
    };
  }, [notifications, dismissNotification]);

  // Only show max 3 notifications at a time
  const visibleNotifications = notifications.slice(0, 3);

  if (visibleNotifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-3">
      {visibleNotifications.map((notification) => {
        const Icon = ICON_MAP[notification.type];
        return (
          <div
            key={notification.id}
            role="alert"
            aria-live="polite"
            className={cn(
              "animate-in slide-in-from-right fade-in duration-300",
              "flex w-80 items-start gap-3 rounded-lg border-2 p-4 shadow-lg",
              ACCENT_MAP[notification.type]
            )}
            onClick={() => dismissNotification(notification.id)}
          >
            <div
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm dark:bg-black/20",
                ICON_COLOR_MAP[notification.type]
              )}
            >
              <Icon className="size-5" />
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm font-semibold leading-tight">
                🎉 {notification.title}
              </p>
              <p className="text-muted-foreground text-xs">
                {notification.description}
              </p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                dismissNotification(notification.id);
              }}
              className="text-muted-foreground hover:text-foreground shrink-0"
              aria-label="Dismiss notification"
            >
              <X className="size-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
