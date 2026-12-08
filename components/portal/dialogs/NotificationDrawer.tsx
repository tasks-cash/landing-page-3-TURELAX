"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  CheckCheck,
  FolderKanban,
  CreditCard,
  MessageSquare,
  Headphones,
  Settings,
} from "lucide-react";
import PremiumDialog from "./PremiumDialog";
import Button from "../Button";
import NotificationCard from "../NotificationCard";
import EmptyState from "../EmptyState";
import { clientApi } from "@/lib/client/api";
import type { DemoNotification } from "@/lib/data/portal-demo";

const CATEGORIES = [
  { id: "all", label: "All", icon: Bell },
  { id: "project", label: "Projects", icon: FolderKanban },
  { id: "payment", label: "Payments", icon: CreditCard },
  { id: "message", label: "Messages", icon: MessageSquare },
  { id: "support", label: "Support", icon: Headphones },
  { id: "invoice", label: "System", icon: Settings },
] as const;

type NotificationDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export default function NotificationDrawer({ open, onClose }: NotificationDrawerProps) {
  const [filter, setFilter] = useState<string>("all");
  const [notifications, setNotifications] = useState<DemoNotification[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    clientApi
      .getNotifications()
      .then((r) => setNotifications(r.notifications as DemoNotification[]))
      .finally(() => setLoading(false));
  }, [open]);

  const filtered =
    filter === "all" ? notifications : notifications.filter((n) => n.type === filter);
  const unread = notifications.filter((n) => !n.read).length;

  async function markAllRead() {
    await clientApi.markAllNotificationsRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  return (
    <PremiumDialog
      open={open}
      onClose={onClose}
      variant="drawer-right"
      title="Notifications"
      description={unread > 0 ? `${unread} unread updates` : "You're all caught up"}
      header={
        <div className="flex flex-1 items-center justify-between pr-2">
          <div>
            <h2 className="lux-dialog-title">Notification Center</h2>
            <p className="lux-dialog-desc">{unread > 0 ? `${unread} new` : "All clear"}</p>
          </div>
          <Button variant="ghost" size="sm" icon={<CheckCheck className="h-3.5 w-3.5" />} onClick={markAllRead}>
            Mark all read
          </Button>
        </div>
      }
    >
      <div className="flex flex-wrap gap-2 pb-4">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const active = filter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`lux-pill ${active ? "lux-pill-active" : ""}`}
            >
              <Icon className="h-3 w-3" />
              {cat.label}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="lux-skeleton h-20 rounded-2xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          variant="default"
          title="No notifications"
          description="Updates about projects, payments, and messages will appear here."
          className="border-none bg-transparent py-12"
        />
      ) : (
        <AnimatePresence mode="popLayout">
          <div className="space-y-3">
            {filtered.map((n, i) => (
              <motion.div
                key={n.id}
                layout
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ delay: i * 0.03 }}
              >
                <NotificationCard notification={n} index={i} />
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      )}
    </PremiumDialog>
  );
}
