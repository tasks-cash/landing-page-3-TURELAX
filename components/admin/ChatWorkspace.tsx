"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Archive,
  ArchiveRestore,
  MessageSquare,
  Paperclip,
  Pencil,
  Plus,
  Search,
  Send,
  User,
} from "lucide-react";
import { Button, FormInput, FormSelect, FormTextarea, Modal } from "@/components/portal";
import MessageAttachments, { type MessageAttachmentData } from "@/components/portal/MessageAttachments";
import PendingAttachments from "@/components/portal/PendingAttachments";
import { useToast } from "@/components/ui/Toast";
import { usePendingAttachments } from "@/lib/hooks/usePendingAttachments";
import type { ChatMode } from "@/lib/services/chat-settings";

type ChatMessage = {
  id: string;
  senderRole: "admin" | "customer";
  author: string;
  text: string;
  time: string;
  displayedAt: string;
  displayedLabel: string;
  edited: boolean;
  simulated: boolean;
  attachments: MessageAttachmentData[];
};

type ChatConversation = {
  id: string;
  conversationId: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  title: string;
  status: string;
  lastMessage: string;
  time: string;
  unread: number;
  simulated: boolean;
  messages: ChatMessage[];
};

type CustomerOption = {
  id: string;
  name: string;
  email: string;
  isActive: boolean;
  status: string;
  archived: boolean;
};

const POLL_MS = 10000;

export default function ChatWorkspace({ chatMode }: { chatMode: ChatMode }) {
  const toast = useToast();
  const [conversations, setConversations] = useState<ChatConversation[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [showArchived, setShowArchived] = useState(false);
  const [loading, setLoading] = useState(true);

  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  // Sender selection (two-sided mode only). "" → send as the logged-in admin.
  const [senderClientId, setSenderClientId] = useState("");
  // Optional displayed send date & time (empty → current date/time).
  const [sendDate, setSendDate] = useState("");
  const [sendTime, setSendTime] = useState("");

  const [newOpen, setNewOpen] = useState(false);
  const [customers, setCustomers] = useState<CustomerOption[]>([]);

  // Message editing (customer messages require two-sided mode).
  const [editTarget, setEditTarget] = useState<ChatMessage | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const res = await fetch("/api/admin/messages", { credentials: "include" });
      if (res.ok) {
        const data = await res.json();
        setConversations(data.conversations || []);
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const t = window.setInterval(() => load(true), POLL_MS);
    return () => window.clearInterval(t);
  }, [load]);

  // Real customers straight from the database (same source as the Clients section).
  const loadCustomers = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/clients", { credentials: "include" });
      if (!res.ok) return;
      const data = await res.json();
      setCustomers(
        (data.clients || []).map((c: Record<string, unknown>) => ({
          id: c.id as string,
          name: c.name as string,
          email: (c.email as string) || "",
          isActive: c.isActive !== false,
          archived: c.archived === true,
          status: (c.status as string) || "Active",
        }))
      );
    } catch {
      /* customer list is optional until send */
    }
  }, []);

  // Two-sided mode: show sender selection backed by the real customer list.
  // Admin-only mode: hide it and reset any selected customer sender.
  useEffect(() => {
    if (chatMode !== "two-sided") {
      setSenderClientId("");
      return;
    }
    loadCustomers();
  }, [chatMode, loadCustomers]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [selectedId, conversations]);

  const filtered = conversations.filter((c) => {
    if (showArchived) return c.status === "archived";
    if (c.status === "archived") return false;
    const q = search.trim().toLowerCase();
    return (
      q === "" ||
      c.clientName.toLowerCase().includes(q) ||
      (c.title || "").toLowerCase().includes(q) ||
      c.clientEmail.toLowerCase().includes(q) ||
      c.lastMessage.toLowerCase().includes(q)
    );
  });

  const selected = conversations.find((c) => c.id === selectedId) || filtered[0] || null;

  // Attachments: pre-send previews + upload state for the open conversation.
  const {
    pending,
    addFiles,
    remove: removePending,
    clear: clearPending,
    ids: pendingIds,
    uploading: uploadingAttachments,
  } = usePendingAttachments(selected?.conversationId ?? null, (msg) => toast.error("Upload failed", msg));

  // Only real, existing, active clients may be picked as senders.
  const senderOptions = [
    { value: "", label: "Administration (me)" },
    ...customers
      .filter((c) => c.isActive && !c.archived && (c.status || "Active") === "Active")
      .map((c) => ({ value: c.id, label: `${c.name}${c.email ? ` (${c.email})` : ""}` })),
  ];

  async function handleSend() {
    if (!selected || sending) return;
    if (!text.trim() && pendingIds.length === 0) return;
    setSending(true);
    const asClientId = chatMode === "two-sided" ? senderClientId : "";
    const payload: Record<string, unknown> = {
      conversationId: selected.conversationId,
      text: text.trim(),
    };
    if (asClientId) payload.senderClientId = asClientId;
    if (pendingIds.length > 0) payload.attachments = pendingIds;
    if (sendDate) payload.date = sendDate;
    if (sendTime) payload.time = sendTime;
    try {
      const res = await fetch("/api/admin/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error("Message not sent", data.error || "Please try again.");
        return;
      }
      setText("");
      clearPending();
      setSendDate("");
      setSendTime("");
      toast.success(
        "Message sent",
        asClientId ? "Posted in the customer's name." : "Delivered to the customer."
      );
      load(true);
    } finally {
      setSending(false);
    }
  }

  async function saveEdit(nextText: string): Promise<boolean> {
    if (!editTarget) return false;
    const res = await fetch(`/api/admin/messages/${editTarget.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ text: nextText }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      toast.error("Edit failed", data.error || "Please try again.");
      return false;
    }
    toast.success("Message updated", "Previous values were kept in the edit history.");
    setEditTarget(null);
    load(true);
    return true;
  }

  async function toggleArchive() {
    if (!selected) return;
    const next = selected.status === "archived" ? "active" : "archived";
    const res = await fetch(`/api/admin/conversations/${selected.conversationId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ status: next }),
    });
    if (res.ok) {
      toast.success(next === "archived" ? "Conversation archived" : "Conversation restored");
      load(true);
    } else {
      const data = await res.json().catch(() => ({}));
      toast.error("Update failed", data.error || "Please try again.");
    }
  }

  async function openNewConversation() {
    setNewOpen(true);
    loadCustomers();
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
      {/* LEFT — conversation list */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85">
        <div className="space-y-3 border-b border-white/[0.06] px-4 py-3.5">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {showArchived ? "Archived" : "Conversations"}
            </p>
            <Button size="sm" variant="secondary" onClick={openNewConversation} icon={<Plus className="h-3.5 w-3.5" />}>
              New
            </Button>
          </div>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-600" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations…"
              className="h-9 w-full rounded-xl border border-white/[0.08] bg-white/[0.03] pl-9 pr-3 text-sm text-white placeholder:text-slate-600 focus:border-violet-500/40 focus:outline-none"
            />
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setShowArchived(false)}
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${!showArchived ? "bg-violet-500/20 text-violet-300" : "text-slate-500 hover:text-white"}`}
            >
              Active
            </button>
            <button
              type="button"
              onClick={() => setShowArchived(true)}
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${showArchived ? "bg-violet-500/20 text-violet-300" : "text-slate-500 hover:text-white"}`}
            >
              Archived
            </button>
          </div>
        </div>

        <div className="max-h-[560px] overflow-y-auto">
          {loading ? (
            <p className="p-6 text-sm text-slate-500">Loading conversations…</p>
          ) : filtered.length === 0 ? (
            <p className="p-6 text-sm text-slate-500">No conversations found.</p>
          ) : (
            filtered.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedId(c.id)}
                className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors ${
                  selected?.id === c.id ? "bg-violet-500/[0.08]" : "hover:bg-white/[0.03]"
                }`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-700 text-xs font-bold text-white">
                  <User className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-white">{c.clientName}</span>
                    <span className="flex items-center gap-1.5">
                      {c.simulated && (
                        <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-sky-300">
                          Simulated
                        </span>
                      )}
                      {c.unread > 0 && (
                        <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-violet-500/30 px-1 text-[9px] font-bold text-violet-200">
                          {c.unread}
                        </span>
                      )}
                    </span>
                  </span>
                  {c.title && <span className="mt-0.5 block truncate text-xs font-medium text-violet-300/80">{c.title}</span>}
                  <span className="mt-0.5 block truncate text-xs text-slate-500">{c.lastMessage}</span>
                  <span className="mt-1 block text-[10px] text-slate-600">{c.time}</span>
                </span>
              </button>
            ))
          )}
        </div>
      </div>
      {/* RIGHT — conversation thread */}
      <div className="flex min-h-[560px] flex-col rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85">
        {selected ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-white">
                  {selected.clientName}
                  {selected.title ? <span className="text-violet-300"> — {selected.title}</span> : null}
                </p>
                <p className="text-xs text-slate-500">
                  {selected.clientEmail} · Conversation #{selected.conversationId}
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={toggleArchive}
                icon={selected.status === "archived" ? <ArchiveRestore className="h-3.5 w-3.5" /> : <Archive className="h-3.5 w-3.5" />}
              >
                {selected.status === "archived" ? "Restore" : "Archive"}
              </Button>
            </div>

            <div ref={scrollRef} className="max-h-[420px] flex-1 space-y-3 overflow-y-auto px-5 py-5">
              {selected.messages.length === 0 && (
                <p className="py-10 text-center text-sm text-slate-500">No messages yet. Start the conversation below.</p>
              )}
              {selected.messages.map((m) => (
                <div key={m.id} className={`flex ${m.senderRole === "admin" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[78%] rounded-2xl px-4 py-3 ${
                      m.senderRole === "admin"
                        ? "rounded-br-md border border-violet-500/20 bg-violet-500/10"
                        : "rounded-bl-md border border-white/[0.08] bg-white/[0.04]"
                    }`}
                  >
                    <div className="mb-1 flex flex-wrap items-center gap-1.5 text-[10px]">
                      <span className="font-semibold text-slate-400">{m.author}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 font-semibold ${
                          m.senderRole === "admin"
                            ? "bg-violet-500/15 text-violet-300"
                            : "bg-emerald-500/10 text-emerald-300"
                        }`}
                      >
                        {m.senderRole === "admin" ? "Admin" : "Customer"}
                      </span>
                      {m.edited && <span className="text-slate-600">(edited)</span>}
                      {m.simulated && (
                        <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-sky-300">
                          Simulated
                        </span>
                      )}
                    </div>
                    {m.text && (
                      <p className="whitespace-pre-wrap text-sm leading-relaxed text-zinc-200">{m.text}</p>
                    )}
                    {m.attachments?.length > 0 && <MessageAttachments attachments={m.attachments} />}
                    <div className="mt-1.5 flex items-center justify-end gap-2 text-[10px] text-slate-600">
                      <span title={m.displayedLabel}>{m.displayedLabel}</span>
                      {(m.senderRole === "admin" || chatMode === "two-sided") && (
                        <button
                          type="button"
                          onClick={() => setEditTarget(m)}
                          className="rounded-md border border-white/[0.08] p-1 text-slate-500 transition hover:border-violet-500/40 hover:text-violet-300"
                          aria-label="Edit message"
                          title={m.senderRole === "admin" ? "Edit admin message" : "Edit customer message"}
                        >
                          <Pencil className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* Composer (+ sender selection in two-sided mode) */}
            <div className="border-t border-white/[0.06] px-4 py-3.5">
              {chatMode === "two-sided" && (
                <div className="mb-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
                  <FormSelect
                    label="Send as"
                    value={senderClientId}
                    options={senderOptions}
                    onChange={(e) => setSenderClientId(e.target.value)}
                  />
                  <p className="mt-1.5 text-[10px] text-slate-600">
                    Pick a real customer from Clients to post the message as an incoming message from them,
                    or keep Administration to send as yourself. The conversation stays linked to its own customer.
                  </p>
                </div>
              )}

              <PendingAttachments items={pending} onRemove={removePending} />

              <div className="mb-2.5 flex flex-wrap items-end gap-2">
                <FormInput
                  label="Send date"
                  type="date"
                  value={sendDate}
                  onChange={(e) => setSendDate(e.target.value)}
                />
                <FormInput
                  label="Send time"
                  type="time"
                  value={sendTime}
                  onChange={(e) => setSendTime(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".jpg,.jpeg,.png,.webp,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip,.psd,.ai"
                  className="hidden"
                  onChange={(e) => {
                    const files = Array.from(e.target.files || []);
                    if (files.length) addFiles(files);
                    e.target.value = "";
                  }}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={!selected}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-400 transition hover:border-violet-500/40 hover:text-violet-300 disabled:opacity-40"
                  title="Attach images or files"
                  aria-label="Attach images or files"
                >
                  <Paperclip className="h-4 w-4" />
                </button>
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                  placeholder="Write a message to the customer…"
                  className="h-11 min-w-0 flex-1 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 text-sm text-white placeholder:text-slate-600 focus:border-violet-500/40 focus:outline-none"
                />
                <Button
                  onClick={handleSend}
                  disabled={sending || uploadingAttachments || (!text.trim() && pendingIds.length === 0)}
                  loading={sending}
                  variant="primary"
                  icon={<Send className="h-3.5 w-3.5" />}
                  className="h-11"
                >
                  Send
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-10 text-slate-500">
            <MessageSquare className="h-10 w-10 opacity-40" />
            <p className="text-sm">Select a conversation or create a new one.</p>
          </div>
        )}
      </div>

      {newOpen && (
        <NewConversationDialog
          customers={customers}
          onClose={() => setNewOpen(false)}
          onCreated={() => {
            setNewOpen(false);
            load(true);
          }}
        />
      )}
      {editTarget && (
        <EditMessageDialog
          message={editTarget}
          onClose={() => setEditTarget(null)}
          onSave={saveEdit}
        />
      )}
    </div>
  );
}

function NewConversationDialog({
  customers,
  onClose,
  onCreated,
}: {
  customers: CustomerOption[];
  onClose: () => void;
  onCreated: () => void;
}) {
  const toast = useToast();
  const [clientId, setClientId] = useState(customers[0]?.id || "");
  const [title, setTitle] = useState("");
  const [firstMessage, setFirstMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    if (!clientId) {
      setError("Please select a customer");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ clientId, title, firstMessage }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Failed to create conversation");
        return;
      }
      toast.success("Conversation created", title || "New conversation saved.");
      onCreated();
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      open
      onClose={onClose}
      title="New Conversation"
      description="Select a customer, optionally add a title and a first message."
      size="form-sm"
      footer={
        <div className="flex items-center justify-end gap-2">
          <Button variant="ghost" onClick={onClose} disabled={saving}>Cancel</Button>
          <Button variant="primary" onClick={submit} loading={saving} disabled={saving}>Create</Button>
        </div>
      }
    >
      <div className="space-y-4">
        {error && <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}
        <FormSelect
          label="Customer"
          required
          value={clientId}
          options={customers.map((c) => ({ value: c.id, label: `${c.name}${c.email ? ` (${c.email})` : ""}` }))}
          onChange={(e) => setClientId(e.target.value)}
        />
        <FormInput label="Conversation title (optional)" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Logo redesign kickoff" />
        <FormTextarea label="First message (optional)" rows={3} value={firstMessage} onChange={(e) => setFirstMessage(e.target.value)} placeholder="Opening message to the customer…" />
      </div>
    </Modal>
  );
}

function EditMessageDialog({
  message,
  onClose,
  onSave,
}: {
  message: ChatMessage;
  onClose: () => void;
  onSave: (content: string) => Promise<boolean>;
}) {
  const [content, setContent] = useState(message.text);
  const [saving, setSaving] = useState(false);

  async function submit() {
    if (!content.trim()) return;
    setSaving(true);
    try {
      await onSave(content.trim());
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={message.senderRole === "admin" ? "Edit admin message" : "Edit customer message"}
      description="Update the message content. Previous values are kept in the edit history; audit timestamps are never changed."
      size="md"
      footer={
        <div className="flex items-center justify-end gap-2">
          <Button variant="ghost" onClick={onClose} disabled={saving}>Cancel</Button>
          <Button variant="primary" onClick={submit} loading={saving} disabled={saving || !content.trim()}>Save changes</Button>
        </div>
      }
    >
      <FormTextarea label="Message content" required rows={4} value={content} onChange={(e) => setContent(e.target.value)} />
    </Modal>
  );
}