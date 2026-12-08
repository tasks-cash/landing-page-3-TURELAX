"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Plus,
  Inbox,
  CalendarDays,
  Clock,
  UserCircle2,
  Send,
  LifeBuoy,
} from "lucide-react";
import {
  StatusBadge,
  TicketCard,
  Button,
  Modal,
  FormInput,
  FormSelect,
  FormTextarea,
} from "@/components/portal";
import ClientEmptyState from "@/components/portal/ClientEmptyState";
import { LuxuryPageHeader, LuxuryStatGrid, LuxuryCard, LuxuryLoader, LuxuryErrorState } from "@/components/portal/luxury";
import { useDialogs } from "@/components/portal/dialogs";
import ContactSupportCard from "@/components/shared/ContactSupportCard";
import { clientApi } from "@/lib/client/api";
import { useToast } from "@/components/ui/Toast";
import { useClientResource } from "@/lib/hooks/useClientResource";
import useLocale from "@/components/turelax/useLocale";
import { t } from "@/lib/i18n/shared";
import type { DemoTicket } from "@/lib/data/portal-demo";

const filterPills = [
  { key: "All", labelKey: "client.support.filterAll" },
  { key: "Open", labelKey: "client.support.filterOpen" },
  { key: "Pending", labelKey: "client.support.filterPending" },
  { key: "Resolved", labelKey: "client.support.filterResolved" },
  { key: "Closed", labelKey: "client.support.filterClosed" },
] as const;

export default function ClientSupportPage() {
  const toast = useToast();
  const locale = useLocale();
  const { showSuccess } = useDialogs();
  const [filter, setFilter] = useState<(typeof filterPills)[number]["key"]>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [ticketForm, setTicketForm] = useState({ subject: "", priority: "medium", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const { data, loading, error, refetch } = useClientResource(
    () => clientApi.getTickets().then((r) => r.tickets as DemoTicket[]),
    []
  );

  const demoTickets = data ?? [];
  const filtered = filter === "All" ? demoTickets : demoTickets.filter((t) => t.status.toLowerCase() === filter.toLowerCase() || (filter === "Open" && t.status === "Open"));
  const selected = demoTickets.find((t) => t.id === (selectedId ?? demoTickets[0]?.id)) ?? demoTickets[0];

  const openCount = demoTickets.filter((t) => t.status === "Open").length;
  const inProgressCount = demoTickets.filter((t) => ["Pending", "In Progress"].includes(t.status as string)).length;

  async function createTicket() {
    setSubmitting(true);
    try {
      await clientApi.createTicket({
        subject: ticketForm.subject,
        priority: ticketForm.priority.toLowerCase(),
        message: ticketForm.message,
      });
      setModalOpen(false);
      setTicketForm({ subject: "", priority: "medium", message: "" });
      showSuccess({
        title: t(locale, "client.support.ticketSent"),
        description: t(locale, "client.support.ticketSentText"),
      });
      refetch();
    } finally {
      setSubmitting(false);
    }
  }

  async function sendReply() {
    if (!selected || !replyText.trim()) return;
    setSubmitting(true);
    try {
      await clientApi.replyTicket((selected as DemoTicket & { _id?: string })._id || selected.id, replyText.trim());
      setReplyText("");
      toast.success(t(locale, "client.support.replySent"));
      refetch();
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <LuxuryLoader />;

  return (
    <div className="lux-stagger space-y-10">
      <LuxuryPageHeader
        label={t(locale, "client.support.title")}
        title={t(locale, "client.support.title")}
        description={t(locale, "client.support.subtitle")}
        actions={
          <button type="button" onClick={() => setModalOpen(true)} className="lux-btn-primary">
            <Plus className="h-4 w-4" />
            {t(locale, "client.support.createTicket")}
          </button>
        }
      />

      {error && <LuxuryErrorState message={error} onRetry={refetch} />}

      <LuxuryStatGrid
        stats={[
          { label: t(locale, "client.support.openTickets"), value: String(openCount), icon: <Inbox className="h-4 w-4" /> },
          { label: t(locale, "client.support.inProgress"), value: String(inProgressCount), icon: <LifeBuoy className="h-4 w-4" /> },
        ]}
        columns={2}
      />

      <ContactSupportCard />

      <div className="flex flex-wrap gap-2">
        {filterPills.map((pill) => (
          <button
            key={pill.key}
            type="button"
            onClick={() => setFilter(pill.key)}
            className={`lux-pill ${filter === pill.key ? "lux-pill-active" : ""}`}
          >
            {t(locale, pill.labelKey)}
          </button>
        ))}
      </div>

      <div className="lux-comms-panel grid gap-4 p-4 lg:grid-cols-5 lg:p-0">
        <div className="space-y-3 lg:col-span-2 lg:border-r lg:border-white/[0.06] lg:p-4">
          {filtered.length === 0 ? (
            <ClientEmptyState
              icon={<LifeBuoy className="h-6 w-6" />}
              title={t(locale, "client.support.noTickets")}
              description={t(locale, "client.support.noTicketsText")}
              action={
                <button type="button" onClick={() => setModalOpen(true)} className="tx-btn tx-btn-primary">
                  {t(locale, "client.support.createTicket")}
                </button>
              }
            />
          ) : (
            filtered.map((ticket, i) => (
              <TicketCard key={ticket.id} ticket={ticket} index={i} selected={ticket.id === selected?.id} onClick={() => setSelectedId(ticket.id)} />
            ))
          )}
        </div>

        <div className="lg:col-span-3 lg:p-4">
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <LuxuryCard className="overflow-hidden" glow={false} delay={0}>
                  <div className="lux-panel-header">
                    <p className="lux-label">{selected.id}</p>
                    <h2 className="mt-1.5 text-base font-semibold text-zinc-100">{selected.subject}</h2>
                    <div className="mt-3 flex gap-2">
                      <StatusBadge status={selected.priority} dot={false} />
                      <StatusBadge status={selected.status} />
                    </div>
                  </div>
                  <div className="grid gap-3 border-b border-white/[0.06] px-6 py-4 sm:grid-cols-3">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-zinc-700" />
                      <span className="text-xs text-zinc-400">{selected.created}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-zinc-700" />
                      <span className="text-xs text-zinc-400">{selected.lastUpdate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <UserCircle2 className="h-4 w-4 text-zinc-700" />
                      <span className="text-xs text-zinc-400">{selected.assignee}</span>
                    </div>
                  </div>
                  <div className="space-y-3 px-6 py-5">
                    {((selected as DemoTicket & { replies?: { from: string; author: string; text: string }[] }).replies)?.map((reply, idx) => (
                      <div key={idx} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3.5">
                        <p className="text-sm text-zinc-300">{reply.text}</p>
                        <p className="mt-2 text-[10px] text-zinc-600">{reply.author}</p>
                      </div>
                    )) ?? (
                      <p className="text-sm text-zinc-400">{selected.preview}</p>
                    )}
                  </div>
                  <div className="border-t border-white/[0.06] px-6 py-5">
                    <textarea
                      rows={3}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder={t(locale, "client.support.replyPlaceholder")}
                      className="w-full resize-none rounded-xl border border-[#D8D2C8] bg-white px-4 py-2.5 text-sm text-[#171717] placeholder:text-[#77736D] focus:border-[#8B7355] focus:outline-none focus:ring-2 focus:ring-[#8B7355]/15"
                    />
                    <div className="mt-3 flex justify-end">
                      <Button size="sm" icon={<Send className="h-3.5 w-3.5" />} onClick={sendReply} disabled={submitting}>
                        {t(locale, "client.support.sendReply")}
                      </Button>
                    </div>
                  </div>
                </LuxuryCard>
              </motion.div>
            ) : (
              <ClientEmptyState
                icon={<LifeBuoy className="h-6 w-6" />}
                title={t(locale, "client.support.selectTicket")}
                description={t(locale, "client.support.selectTicketText")}
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={t(locale, "client.support.ticketTitle")}
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              {t(locale, "client.common.cancel")}
            </Button>
            <Button size="sm" onClick={createTicket} disabled={submitting}>
              {submitting ? t(locale, "client.common.sending") : t(locale, "client.support.submitTicket")}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <FormInput label={t(locale, "client.support.subject")} value={ticketForm.subject} onChange={(e) => setTicketForm((p) => ({ ...p, subject: e.target.value }))} placeholder="…" />
          <FormSelect label={t(locale, "client.support.priority")} options={["low", "medium", "high", "urgent"]} value={ticketForm.priority} onChange={(e) => setTicketForm((p) => ({ ...p, priority: e.target.value }))} />
          <FormTextarea label={t(locale, "client.support.description")} value={ticketForm.message} onChange={(e) => setTicketForm((p) => ({ ...p, message: e.target.value }))} rows={5} />
        </div>
      </Modal>
    </div>
  );
}
