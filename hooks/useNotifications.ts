import { useCallback, useMemo, useState } from "react";

import { useLanguage } from "@/contexts/LanguageContext";
import notificationsData from "@/data/notifications.json";
import { getCurrentUser, type UserRole } from "@/lib/auth";

type NotificationRecord = {
  id: string;
  title: string;
  body: string;
  time: string;
  titleTl?: string;
  bodyTl?: string;
  timeTl?: string;
  read: boolean;
  icon: string;
  roles: UserRole[];
};

export type AppNotification = {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  icon: string;
  roles: UserRole[];
};

export function useNotifications() {
  const { language } = useLanguage();
  const role = getCurrentUser()?.role ?? "commuter";
  const [items, setItems] = useState<NotificationRecord[]>(
    () => notificationsData.notifications as NotificationRecord[],
  );

  const notifications = useMemo(
    () =>
      items
        .filter((n) => n.roles.includes(role))
        .map((n) => ({
          id: n.id,
          title: language === "tl" && n.titleTl ? n.titleTl : n.title,
          body: language === "tl" && n.bodyTl ? n.bodyTl : n.body,
          time: language === "tl" && n.timeTl ? n.timeTl : n.time,
          read: n.read,
          icon: n.icon,
          roles: n.roles,
        })),
    [items, role, language],
  );

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const markAsRead = useCallback((id: string) => {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllAsRead = useCallback(() => {
    setItems((prev) => prev.map((n) => (n.roles.includes(role) ? { ...n, read: true } : n)));
  }, [role]);

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
  };
}
