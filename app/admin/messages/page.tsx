"use client";

import { useEffect, useState } from "react";
import { MessagesSquare, Inbox, Users, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/portal";
import { useToast } from "@/components/ui/Toast";
import ChatWorkspace from "@/components/admin/ChatWorkspace";
import ContactInbox from "@/components/admin/ContactInbox";
import type { ChatMode } from "@/lib/services/chat-settings";

const tabs = [
  { key: "chats", label: "Customer Chats", icon: <MessagesSquare className="h-4 w-4" /> },
  { key: "inbox", label: "Contact Inbox", icon: <Inbox className="h-4 w-4" /> },
] as const;

type TabKey = (typeof tabs)[number]["key"];

export default function AdminMessagesPage() {
  const toast = useToast();
  const [tab, setTab] = useState<TabKey>("chats");
  const [chatMode, setChatMode] = useState<ChatMode>("admin-only");
  const [modeSaving, setModeSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/admin/messages/mode", { credentials: "include" });
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && (data.mode === "two-sided" || data.mode === "admin-only")) {
          setChatMode(data.mode);
        }
      } catch {
        /* default stays admin-only */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function toggleChatMode() {
    if (modeSaving) return;
    const next: ChatMode = chatMode === "two-sided" ? "admin-only" : "two-sided";
    const previous = chatMode;
    setChatMode(next);
    setModeSaving(true);
    try {
      const res = await fetch("/api/admin/messages/mode", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ mode: next }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setChatMode(previous);
        toast.error("Mode not changed", data.error || "Please try again.");
        return;
      }
      toast.success(
        next === "two-sided" ? "Two-sided mode enabled" : "Admin-only mode enabled",
        next === "two-sided"
          ? "You can now post messages in the name of real customers."
          : "Only admin messages can be sent now."
      );
    } finally {
      setModeSaving(false);
    }
  }

  const twoSided = chatMode === "two-sided";

  return (
    <div className="space-y-6">
      <PageHeader
        title="Message Center"
        description="Customer conversations and public contact messages — all in one place."
        actions={
          <button
            type="button"
            onClick={toggleChatMode}
            disabled={modeSaving}
            aria-pressed={twoSided}
            title={twoSided ? "Click to switch to admin-only messaging" : "Click to enable two-sided messaging"}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
              twoSided
                ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-300 hover:border-emerald-400/60"
                : "border-white/[0.1] bg-white/[0.04] text-slate-300 hover:border-white/20 hover:text-white"
            }`}
          >
            {twoSided ? <Users className="h-3.5 w-3.5" /> : <ShieldCheck className="h-3.5 w-3.5" />}
            {twoSided ? "Two-sided mode" : "Admin-only mode"}
            <span className="hidden text-[10px] font-medium opacity-70 sm:inline">
              {twoSided ? "· Click to restrict to admin" : "· Click to allow customer senders"}
            </span>
          </button>
        }
      />

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
              tab === t.key
                ? "bg-violet-500/20 text-violet-300"
                : "text-slate-500 hover:bg-white/[0.03] hover:text-white"
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {tab === "chats" ? <ChatWorkspace chatMode={chatMode} /> : <ContactInbox />}
    </div>
  );
}