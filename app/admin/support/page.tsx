"use client";

import { useMemo, useState } from "react";
import { Inbox, Loader2, CheckCircle2, Timer, Send, MessageSquareReply } from "lucide-react";
import {
  PageHeader,
  StatCard,
  StatusBadge,
  Button,
  DataTable,
  SearchFilterBar,
  Modal,
  FormTextarea,
} from "@/components/portal";
import type { Column } from "@/components/portal";
import { adminApi } from "@/lib/admin/api";
import { useAdminResource } from "@/lib/hooks/useAdminResource";

type AdminTicket = {
  id: string;
  _id: string;
  client: string;
  subject: string;
  priority: string;
  status: string;
  lastUpdate: string;
  assignee: string;
  preview: string;
};

const statusFilters = ["All", "Open", "Pending", "In Progress", "Resolved", "Closed"];

export default function AdminSupportPage() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [replyTicket, setReplyTicket] = useState<AdminTicket | null>(null);
  const [reply, setReply] = useState("");
  const [sending, setSending] = useState(false);
  const { data, loading, error, refetch } = useAdminResource(() => adminApi.getTickets(), []);

  const tickets = (data?.tickets ?? []) as AdminTicket[];

  const openCount = tickets.filter((t) => t.status === "Open").length;
  const inProgressCount = tickets.filter((t) => t.status === "In Progress" || t.status === "Pending").length;
  const resolvedCount = tickets.filter((t) => t.status === "Resolved").length;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tickets.filter((t) => {
      const matchesFilter = filter === "All" || t.status === filter;
      const matchesSearch =
        q === "" || t.subject.toLowerCase().includes(q) || t.client.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [tickets, filter, search]);

  async function sendReply() {
    if (!replyTicket || !reply.trim()) return;
    setSending(true);
    try {
      await adminApi.replyTicket(replyTicket._id || replyTicket.id, reply.trim());
      setReplyTicket(null);
      setReply("");
      refetch();
    } catch (e) {
      alert(e instanceof Error ? e.message : "Failed to send reply");
    } finally {
      setSending(false);
    }
  }

  const columns: Column<AdminTicket>[] = [
    {
      key: "ticket",
      label: "Ticket",
      render: (t) => (
        <div className="min-w-[180px]">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">{t.id}</p>
          <p className="mt-0.5 font-semibold text-white">{t.subject}</p>
        </div>
      ),
    },
    { key: "client", label: "Client", render: (t) => <span className="text-slate-400">{t.client}</span> },
    { key: "priority", label: "Priority", render: (t) => <StatusBadge status={t.priority} dot={false} /> },
    { key: "status", label: "Status", render: (t) => <StatusBadge status={t.status} /> },
    { key: "lastUpdate", label: "Last Update", render: (t) => <span className="whitespace-nowrap text-xs text-slate-500">{t.lastUpdate}</span> },
    { key: "assignee", label: "Assignee", render: (t) => <span className="text-xs text-slate-400">{t.assignee}</span> },
    {
      key: "actions",
      label: "Actions",
      className: "text-right",
      render: (t) => (
        <Button
          variant="secondary"
          size="sm"
          icon={<MessageSquareReply className="h-3.5 w-3.5" />}
          onClick={() => {
            setReply("");
            setReplyTicket(t);
          }}
        >
          Reply
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Support Tickets"
        description="Triage, assign and resolve client support requests."
        badge={`${openCount + inProgressCount} active`}
      />

      {error && (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Open" value={String(openCount)} icon={<Inbox className="h-5 w-5" />} accent="cyan" index={0} />
        <StatCard label="In Progress" value={String(inProgressCount)} icon={<Loader2 className="h-5 w-5" />} accent="violet" index={1} />
        <StatCard label="Resolved" value={String(resolvedCount)} icon={<CheckCircle2 className="h-5 w-5" />} accent="emerald" index={2} />
        <StatCard label="Total Tickets" value={String(tickets.length)} icon={<Timer className="h-5 w-5" />} accent="amber" index={3} />
      </div>

      <SearchFilterBar
        placeholder="Search by subject or client..."
        filters={statusFilters}
        activeFilter={filter}
        onFilterChange={setFilter}
        search={search}
        onSearchChange={setSearch}
      />

      <DataTable columns={columns} rows={filtered} rowKey={(t) => t._id || t.id} loading={loading} emptyMessage="No tickets match your filters." />

      <Modal
        open={replyTicket !== null}
        onClose={() => setReplyTicket(null)}
        title={replyTicket?.subject ?? ""}
        description={replyTicket ? `${replyTicket.id} · ${replyTicket.client}` : undefined}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setReplyTicket(null)}>Cancel</Button>
            <Button size="sm" icon={<Send className="h-3.5 w-3.5" />} onClick={sendReply} disabled={sending || !reply.trim()}>
              {sending ? "Sending…" : "Send Reply"}
            </Button>
          </>
        }
      >
        {replyTicket && (
          <div className="space-y-4">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Client message</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{replyTicket.preview}</p>
            </div>
            <FormTextarea
              label="Your reply"
              rows={5}
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Write a reply to the client..."
            />
          </div>
        )}
      </Modal>
    </div>
  );
}
