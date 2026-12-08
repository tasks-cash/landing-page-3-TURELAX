"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Archive, ArchiveRestore, Eye, Pencil, Plus, UserCheck, UserX, Users, Wallet, DollarSign, ShoppingCart } from "lucide-react";
import { Button, DataTable, PageHeader, SearchFilterBar, StatCard, StatusBadge, type Column } from "@/components/portal";
import { adminApi } from "@/lib/admin/api";
import { useAdminResource } from "@/lib/hooks/useAdminResource";
import { formatMoney } from "@/lib/admin/constants";
import { toDateInputValue, toTimeInputValue } from "@/lib/admin/datetime";
import CustomerFormModal, { type CustomerFormValues } from "@/components/admin/CustomerFormModal";
import { useToast } from "@/components/ui/Toast";

type AdminClient = {
  id: string;
  name: string;
  initials: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  city: string;
  address: string;
  customerType: string;
  ordersCount: number;
  projectsCount: number;
  totalSpent: number;
  totalInvoiced: number;
  totalPaid: number;
  outstandingBalance: number;
  status: string;
  archived: boolean;
  isActive: boolean;
  isSimulated?: boolean;
  isTestAccount?: boolean;
  preferredContact?: string;
  whatsappNumber?: string;
  notes: string;
  /** Business creation timestamp (ISO) — editable via the customer form. */
  registeredAt: string;
  createdAt: string;
};

const filters = ["All", "Real", "Simulated", "Active", "Pending", "Inactive", "Archived", "Test Accounts"];

export default function AdminClientsPage() {
  const toast = useToast();
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CustomerFormValues | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const { data, loading, error, refetch } = useAdminResource(
    () => adminApi.getClients({ includeArchived: true }),
    []
  );

  const allClients = (data?.clients ?? []) as unknown as AdminClient[];

  // Normal business views never include internal test accounts.
  const businessClients = useMemo(() => allClients.filter((c) => !c.isTestAccount), [allClients]);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allClients.filter((c) => {
      // Internal test accounts are excluded from every normal view —
      // visible only under the dedicated "Test Accounts" filter.
      const isTest = Boolean(c.isTestAccount);
      let matchesFilter: boolean;
      switch (activeFilter) {
        case "Test Accounts":
          matchesFilter = isTest;
          break;
        case "Real":
          matchesFilter = !isTest && !c.isSimulated && !c.archived;
          break;
        case "Simulated":
          matchesFilter = !isTest && Boolean(c.isSimulated) && !c.archived;
          break;
        case "Archived":
          matchesFilter = !isTest && c.archived;
          break;
        case "All":
          matchesFilter = !isTest && !c.archived;
          break;
        default:
          matchesFilter = !isTest && !c.archived && c.status === activeFilter;
      }
      const matchesSearch =
        q === "" ||
        c.name.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        (c.country || "").toLowerCase().includes(q) ||
        (c.phone || "").toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [allClients, search, activeFilter]);

  const totalInvoiced = businessClients.reduce((s, c) => s + (c.totalInvoiced || 0), 0);
  const totalOutstanding = businessClients.reduce((s, c) => s + (c.outstandingBalance || 0), 0);
  const activeClients = businessClients.filter((c) => c.status === "Active" && !c.archived).length;

  function openCreate() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(c: AdminClient) {
    const reg = new Date(c.registeredAt || c.createdAt || Date.now());
    setEditing({
      id: c.id,
      name: c.name,
      email: c.email,
      phone: c.phone,
      company: c.company,
      country: c.country,
      city: c.city,
      address: c.address,
      customerType: c.customerType || "Individual",
      status: c.status || "Active",
      notes: c.notes || "",
      isActive: c.isActive,
      registeredDate: toDateInputValue(reg),
      registeredTime: toTimeInputValue(reg),
    });
    setModalOpen(true);
  }

  async function patchClient(id: string, body: Record<string, unknown>, okMessage: string) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/clients/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(body),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error("Update failed", d.error || "Please try again.");
      } else {
        toast.success("Customer updated", okMessage);
        refetch();
      }
    } catch {
      toast.error("Update failed", "Network error.");
    } finally {
      setBusyId(null);
    }
  }
  const columns: Column<AdminClient>[] = [
    { key: "id", label: "Customer ID", render: (c) => (<span className="inline-flex items-center gap-1.5"><span className="font-mono text-xs uppercase text-violet-300">{c.id.slice(-6).toUpperCase()}</span>{c.isSimulated && (<span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-sky-300">Simulated</span>)}</span>) },
    {
      key: "name",
      label: "Customer",
      render: (c) => (
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 text-xs font-bold text-white">{c.initials}</span>
          <div className="min-w-0">
            <p className="font-semibold text-white">{c.name}</p>
            <p className="truncate text-xs text-slate-500">{c.email}</p>
          </div>
        </div>
      ),
    },
    { key: "phone", label: "Phone", render: (c) => <span className="text-slate-400">{c.phone || "—"}</span> },
    { key: "company", label: "Company", render: (c) => <span className="text-slate-400">{c.company || "—"}</span> },
    { key: "ordersCount", label: "Orders", render: (c) => <span className="font-semibold text-white">{c.ordersCount}</span> },
    { key: "totalPaid", label: "Total Spending", render: (c) => <span className="font-semibold text-emerald-300">{formatMoney(c.totalPaid)}</span> },
    { key: "outstandingBalance", label: "Outstanding", render: (c) => <span className={`font-semibold ${c.outstandingBalance > 0 ? "text-amber-300" : "text-slate-500"}`}>{formatMoney(c.outstandingBalance)}</span> },
    { key: "status", label: "Status", render: (c) => <StatusBadge status={c.archived ? "Archived" : c.status} /> },
    {
      key: "actions",
      label: "Actions",
      className: "text-right",
      render: (c) => (
        <div className="ml-auto flex items-center justify-end gap-1.5">
          <button type="button" onClick={() => openEdit(c)} aria-label={`Edit ${c.name}`} disabled={busyId === c.id} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.07] text-slate-500 transition hover:border-violet-500/40 hover:text-violet-300">
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label={c.isActive ? `Deactivate ${c.name}` : `Activate ${c.name}`}
            disabled={busyId === c.id}
            onClick={() => patchClient(c.id, { isActive: !c.isActive }, c.isActive ? `${c.name} deactivated.` : `${c.name} activated.`)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.07] text-slate-500 transition hover:border-emerald-500/40 hover:text-emerald-300"
          >
            {c.isActive ? <UserX className="h-3.5 w-3.5" /> : <UserCheck className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            aria-label={c.archived ? `Restore ${c.name}` : `Archive ${c.name}`}
            disabled={busyId === c.id}
            onClick={() =>
              patchClient(
                c.id,
                { archived: !c.archived, status: c.archived ? "Active" : "Archived" },
                c.archived ? `${c.name} restored.` : `${c.name} archived — orders and payments preserved.`
              )
            }
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.07] text-slate-500 transition hover:border-amber-500/40 hover:text-amber-300"
          >
            {c.archived ? <ArchiveRestore className="h-3.5 w-3.5" /> : <Archive className="h-3.5 w-3.5" />}
          </button>
          <Link href={`/admin/clients/${c.id}`} aria-label={`View ${c.name}`} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.07] text-slate-500 transition hover:border-violet-500/40 hover:text-violet-300">
            <Eye className="h-3.5 w-3.5" />
          </Link>
        </div>
      ),
    },
  ];
  return (
    <div className="space-y-6">
      <PageHeader
        title="Customers"
        badge={`${businessClients.filter((c) => !c.archived).length} total`}
        description="Add, edit, and manage customer records with full financial history."
        actions={
          <Button variant="primary" onClick={openCreate} icon={<Plus className="h-4 w-4" />}>
            Add Customer
          </Button>
        }
      />
      {error && <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Customers" value={String(businessClients.length)} icon={<Users className="h-5 w-5" />} accent="violet" index={0} />
        <StatCard label="Active" value={String(activeClients)} icon={<UserCheck className="h-5 w-5" />} accent="emerald" index={1} />
        <StatCard label="Total Invoiced" value={formatMoney(totalInvoiced)} icon={<DollarSign className="h-5 w-5" />} accent="cyan" index={2} />
        <StatCard label="Outstanding Balances" value={formatMoney(totalOutstanding)} icon={<Wallet className="h-5 w-5" />} accent="amber" index={3} />
      </div>

      <SearchFilterBar
        placeholder="Search by name, email, phone, or company…"
        filters={filters}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        search={search}
        onSearchChange={setSearch}
      />

      <DataTable<AdminClient>
        columns={columns}
        rows={rows}
        rowKey={(c) => c.id}
        loading={loading}
        pageSize={15}
        emptyMessage="No customers match your search. Use “Add Customer” to create one."
      />

      <CustomerFormModal
        open={modalOpen}
        initial={editing}
        onClose={() => setModalOpen(false)}
        onSaved={(_client, warning) => {
          setModalOpen(false);
          refetch();
          if (warning) toast.error("Possible duplicate customer", warning);
        }}
      />
    </div>
  );
}