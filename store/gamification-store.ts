import { create } from "zustand";

export type NotificationType = "level-up" | "badge-unlocked" | "streak-milestone";

export interface GamificationNotification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
}

export interface GamificationState {
  notifications: GamificationNotification[];
}

export interface GamificationActions {
  addNotification: (
    notification: Omit<GamificationNotification, "id">
  ) => void;
  dismissNotification: (id: string) => void;
  clearNotifications: () => void;
}

export const useGamificationStore = create<
  GamificationState & GamificationActions
>((set) => ({
  notifications: [],

  addNotification: (notification) =>
    set((state) => ({
      notifications: [
        ...state.notifications,
        { ...notification, id: crypto.randomUUID() },
      ],
    })),

  dismissNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),

  clearNotifications: () => set({ notifications: [] }),
}));
