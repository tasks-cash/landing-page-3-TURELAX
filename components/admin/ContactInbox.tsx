"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Mail, Archive, CheckCircle2, MessageSquare, RefreshCw, Search, Copy, Check, MessageCircle, Phone } from "lucide-react";
import { PageHeader, Button } from "@/components/portal";
import {
  buildWhatsAppLink,
  formatPhone,
  CHANNEL_LABELS,
  CONTACT_CHANNELS,
  WHATSAPP_TEMPLATES,
  type ContactChannel,
} from "@/lib/utils/whatsapp";

type ContactEvent = {
  type: string;
  at: string;
  by: string;
  note: string;
  simulated: boolean;
};

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  company: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  /** Simulated-dataset marker + context (internal metadata). */
  isSimulated?: boolean;
  country?: string;
  source?: string;
  preferredContact?: string;
  whatsappNumber?: string;
  dialingCode?: string;
  whatsappAvailable?: boolean;
  lastWhatsappInteractionAt?: string | null;
  internalNote?: string;
  communicationEvents?: ContactEvent[];
};

const EVENT_LABELS: Record<string, string> = {
  contact_form_submitted: "Contact form submitted",
  whatsapp_requested: "Customer requested WhatsApp communication",
  admin_opened_whatsapp: "Administrator opened WhatsApp",
  whatsapp_incoming: "Incoming WhatsApp message received",
  whatsapp_outgoing: "Outgoing message successfully sent",
  customer_replied: "Customer replied",
};

/** Public-website contact form inbox (kept from the original Message Center). */
export default function ContactInbox() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [channelFilter, setChannelFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(false);

  const loadMessages = useCallback(async () => {
    setLoading(true);
    try {
      const qs = filter !== "all" ? `?status=${filter}` : "";
      const res = await fetch(`/api/admin/contacts${qs}`, { credentials: "include" });
      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages || []);
        if (data.messages?.length && !selected) setSelected(data.messages[0].id);
      }
    } finally {
      setLoading(false);
    }
  }, [filter, selected]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  async function updateStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/contacts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
    }
  }

  /** Record a real communication event (opening a chat ≠ sending a message). */
  async function logEvent(id: string, type: string) {
    try {
      await fetch(`/api/admin/contacts/${id}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ type }),
      });
      loadMessages();
    } catch {
      /* event logging is best-effort */
    }
  }

  function copyNumber(num: string) {
    navigator.clipboard?.writeText(num).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    });
  }

  const q = search.trim().toLowerCase();
  const filtered = messages.filter(
    (m) =>
      (channelFilter === "all" || (m.preferredContact || "email") === channelFilter) &&
      (q === "" ||
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        (m.company || "").toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q))
  );
  const active = messages.find((m) => m.id === selected);
  const unread = messages.filter((m) => m.status === "new").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Contact Inbox"
        description="Contact form submissions from the public website."
        badge={unread ? `${unread} new` : undefined}
        actions={
          <Button variant="secondary" onClick={loadMessages}>
            <RefreshCw className="h-4 w-4" /> Refresh
          </Button>
        }
      />

      <div className="flex flex-wrap gap-2">
        {["all", "new", "read", "replied", "archived"].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(s)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
              filter === s ? "bg-violet-500/20 text-violet-300" : "text-slate-500 hover:text-white"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-600">Channel</span>
        <button
          type="button"
          onClick={() => setChannelFilter("all")}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
            channelFilter === "all" ? "bg-violet-500/20 text-violet-300" : "text-slate-500 hover:text-white"
          }`}
        >
          All Contacts
        </button>
        {CONTACT_CHANNELS.map((c: ContactChannel) => (
          <button
            key={c}
            type="button"
            onClick={() => setChannelFilter(c)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              channelFilter === c ? "bg-violet-500/20 text-violet-300" : "text-slate-500 hover:text-white"
            }`}
          >
            {CHANNEL_LABELS[c]}
          </button>
        ))}
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-600" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search contacts by name, email, subject or message…"
          className="h-9 w-full rounded-xl border border-white/[0.08] bg-white/[0.03] pl-9 pr-3 text-sm text-white placeholder:text-slate-600 focus:border-violet-500/40 focus:outline-none"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85"
        >
          <div className="border-b border-white/[0.06] px-4 py-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Contact Inbox</p>
          </div>
          {loading ? (
            <p className="p-6 text-sm text-slate-500">Loading messages...</p>
          ) : filtered.length === 0 ? (
            <p className="p-6 text-sm text-slate-500">No contact messages.</p>
          ) : (
            <div className="max-h-[560px] overflow-y-auto">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item.id)}
                  className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors ${
                    selected === item.id ? "bg-violet-500/[0.08]" : "hover:bg-white/[0.03]"
                  }`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-700 text-xs font-bold text-white">
                    {item.name.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="flex min-w-0 items-center gap-1.5">
                        <span className="truncate text-sm font-semibold text-white">{item.name}</span>
                        {item.isSimulated && (
                          <span className="shrink-0 rounded-full border border-sky-400/30 bg-sky-400/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-sky-300">
                            Simulated
                          </span>
                        )}
                      </span>
                      {item.status === "new" && <span className="h-2 w-2 rounded-full bg-emerald-400" />}
                    </span>
                    <span className="mt-0.5 flex items-center gap-1.5">
                      <span className="truncate text-xs text-slate-500">{item.subject}</span>
                      <span
                        className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider ${
                          item.preferredContact === "whatsapp"
                            ? "bg-emerald-500/15 text-emerald-300"
                            : item.preferredContact === "telegram"
                              ? "bg-sky-500/15 text-sky-300"
                              : item.preferredContact === "instagram"
                                ? "bg-pink-500/15 text-pink-300"
                                : item.preferredContact === "google-meet"
                                  ? "bg-violet-500/15 text-violet-300"
                                  : "bg-white/[0.06] text-slate-400"
                        }`}
                      >
                        {CHANNEL_LABELS[(item.preferredContact || "email") as ContactChannel]}
                      </span>
                    </span>
                    <span className="mt-1 block truncate text-[11px] text-slate-600">{item.email}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85 p-6"
        >
          {active ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.06] pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold text-white">{active.subject}</h2>
                    {active.isSimulated && (
                      <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-sky-300">
                        Simulated
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-slate-400">
                    {active.name} · <a href={`mailto:${active.email}`} className="text-violet-400 hover:underline">{active.email}</a>
                  </p>
                  {(active.company || active.country) && (
                    <p className="text-sm text-slate-500">
                      {[active.company, active.country].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  {active.phone && <p className="text-sm text-slate-500">{active.phone}</p>}
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs capitalize text-slate-400">{active.status}</span>
              </div>
              <p className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-zinc-200">{active.message}</p>
              <p className="mt-4 text-xs text-slate-600">
                Received {new Date(active.createdAt).toLocaleString()}
              </p>

              {/* WhatsApp / communication channel information */}
              <div className="mt-5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Preferred channel</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                      active.preferredContact === "whatsapp"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : active.preferredContact === "telegram"
                          ? "bg-sky-500/15 text-sky-300"
                          : active.preferredContact === "instagram"
                            ? "bg-pink-500/15 text-pink-300"
                            : active.preferredContact === "google-meet"
                              ? "bg-violet-500/15 text-violet-300"
                              : "bg-white/[0.06] text-slate-400"
                    }`}
                  >
                    {CHANNEL_LABELS[(active.preferredContact || "email") as ContactChannel]}
                  </span>
                </div>
                {active.whatsappAvailable && active.whatsappNumber ? (
                  <div className="mt-3 space-y-2">
                    <p className="flex items-center gap-2 text-sm text-slate-300">
                      <Phone className="h-3.5 w-3.5 text-emerald-300" />
                      {formatPhone(active.whatsappNumber)}
                      {active.dialingCode && <span className="text-xs text-slate-500">(dialing code {active.dialingCode})</span>}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {active.isSimulated ? (
                        <span
                          className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-500"
                          title="Simulated contact — external messaging is disabled"
                        >
                          <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                          <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-sky-300">
                            Simulated — disabled
                          </span>
                        </span>
                      ) : (
                        <a
                          href={buildWhatsAppLink(active.whatsappNumber, WHATSAPP_TEMPLATES.greeting, active.name, active.company)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => logEvent(active.id, "admin_opened_whatsapp")}
                          className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300"
                        >
                          <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => copyNumber(active.whatsappNumber || "")}
                        className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-violet-400/40 hover:text-white"
                      >
                        {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
                        {copied ? "Copied" : "Copy phone number"}
                      </button>
                    </div>
                    {active.lastWhatsappInteractionAt && (
                      <p className="text-xs text-slate-500">
                        Last WhatsApp interaction: {new Date(active.lastWhatsappInteractionAt).toLocaleString()}
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-slate-500">No WhatsApp number on file for this contact.</p>
                )}
              </div>

              {/* Internal notes */}
              {active.internalNote && (
                <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-300">Internal note</p>
                  <p className="mt-1 text-sm text-slate-300">{active.internalNote}</p>
                </div>
              )}

              {/* Communication timeline */}
              {(active.communicationEvents || []).length > 0 && (
                <div className="mt-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Communication history</p>
                  <ul className="mt-3 space-y-2">
                    {(active.communicationEvents || [])
                      .slice()
                      .sort((a, b) => new Date(a.at).getTime() - new Date(b.at).getTime())
                      .map((e, i) => (
                        <li key={i} className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                          <span className="text-slate-300">{EVENT_LABELS[e.type] || e.type}</span>
                          <span className="text-slate-600">{new Date(e.at).toLocaleString()}</span>
                          {e.by && <span className="text-slate-500">· {e.by}</span>}
                          {e.simulated && (
                            <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-sky-300">
                              Simulated
                            </span>
                          )}
                          {e.note && <span className="w-full pl-3 text-[10px] text-slate-500">{e.note}</span>}
                        </li>
                      ))}
                  </ul>
                </div>
              )}
              <div className="mt-6 flex flex-wrap gap-2">
                <a href={`mailto:${active.email}?subject=Re: ${encodeURIComponent(active.subject)}`} className="inline-flex items-center gap-2 rounded-lg border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
                  <Mail className="h-4 w-4" /> Reply by Email
                </a>
                <Button variant="secondary" onClick={() => updateStatus(active.id, "replied")}>
                  <CheckCircle2 className="h-4 w-4" /> Mark Replied
                </Button>
                <Button variant="secondary" onClick={() => updateStatus(active.id, "archived")}>
                  <Archive className="h-4 w-4" /> Archive
                </Button>
              </div>
            </>
          ) : (
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center text-slate-500">
              <MessageSquare className="h-10 w-10 opacity-40" />
              <p className="mt-4 text-sm">Select a contact message to view details</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}