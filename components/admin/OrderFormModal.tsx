"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, Loader2, Plus, Save, Search, UserRound } from "lucide-react";
import Modal from "@/components/portal/Modal";
import Button from "@/components/portal/Button";
import { FormInput, FormSelect, FormTextarea } from "@/components/portal/FormControls";
import { useToast } from "@/components/ui/Toast";
import { DateTimeField } from "./fields";
import {
  DESIGN_SERVICE_CATEGORIES,
  ORDER_STATUS_OPTIONS,
  ORDER_PRIORITY_OPTIONS,
  CURRENCY_OPTIONS,
} from "@/lib/admin/constants";
import { toDateInputValue, toTimeInputValue } from "@/lib/admin/datetime";

export type OrderFormValues = {
  id?: string;
  _id?: string;
  clientId: string;
  client?: string;
  title: string;
  service: string;
  description: string;
  amount: string;
  currency: string;
  status: string;
  priority: string;
  orderDate: string;
  orderTime: string;
  dueDate: string;
  dueTime: string;
  deliveredAtDate: string;
  deliveredAtTime: string;
  adminNotes: string;
  customerNotes: string;
};

const EMPTY: OrderFormValues = {
  clientId: "",
  client: "",
  title: "",
  service: DESIGN_SERVICE_CATEGORIES[0],
  description: "",
  amount: "",
  currency: "USD",
  status: "pending",
  priority: "normal",
  orderDate: "",
  orderTime: "",
  dueDate: "",
  dueTime: "",
  deliveredAtDate: "",
  deliveredAtTime: "",
  adminNotes: "",
  customerNotes: "",
};

export type OrderCustomerOption = { id: string; name: string; email: string; company: string };

type Errors = Partial<Record<keyof OrderFormValues, string>>;

function compose(date: string, time: string): string {
  return date ? `${date}T${time || "00:00"}` : "";
}

/** Small numbered section heading for the order form layout. */
function SectionHeading({ n, title }: { n: number; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-[10px] font-bold text-violet-300">
        {n}
      </span>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</h3>
      <div className="h-px flex-1 bg-white/[0.06]" />
    </div>
  );
}

export default function OrderFormModal({
  open,
  onClose,
  onSaved,
  initial,
  customers,
  onCustomersChanged,
}: {
  open: boolean;
  onClose: () => void;
  onSaved: (payload: { order: Record<string, unknown> }) => void;
  initial?: Partial<OrderFormValues> | null;
  customers: OrderCustomerOption[];
  onCustomersChanged?: (client: OrderCustomerOption) => void;
}) {
  const toast = useToast();
  const isEdit = Boolean(initial?.id || initial?._id);
  const [values, setValues] = useState<OrderFormValues>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmations, setConfirmations] = useState({ past: false, earlyDelivery: false });

  const [customerQuery, setCustomerQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [quickCreate, setQuickCreate] = useState({ open: false, name: "", email: "", creating: false });
  const blurTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!open) return;
    const now = new Date();
    setValues({
      ...EMPTY,
      orderDate: toDateInputValue(now),
      orderTime: toTimeInputValue(now),
      ...(initial ?? {}),
    });
    setErrors({});
    setServerError(null);
    setSubmitting(false);
    setConfirmations({ past: false, earlyDelivery: false });
    const sel = customers.find((c) => c.id === initial?.clientId);
    setCustomerQuery(sel ? `${sel.name}${sel.company ? ` · ${sel.company}` : ""}` : "");
    setQuickCreate({ open: false, name: "", email: "", creating: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  /* ORDER_MODAL_LOGIC2 */
  const selectedCustomer = useMemo(
    () => customers.find((c) => c.id === values.clientId),
    [customers, values.clientId]
  );

  const filteredCustomers = useMemo(() => {
    const q = customerQuery.trim().toLowerCase();
    const selLabel = selectedCustomer
      ? `${selectedCustomer.name}${selectedCustomer.company ? ` · ${selectedCustomer.company}` : ""}`.toLowerCase()
      : "";
    const base = q && selectedCustomer && q !== selLabel ? customers.filter((c) => c.id !== selectedCustomer.id) : customers;
    if (!q || q === selLabel) return base.slice(0, 8);
    return base
      .filter((c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || (c.company || "").toLowerCase().includes(q))
      .slice(0, 8);
  }, [customers, customerQuery, selectedCustomer]);

  const set = (key: keyof OrderFormValues, value: string) => setValues((v) => ({ ...v, [key]: value }));

  const orderInstant = values.orderDate ? new Date(compose(values.orderDate, values.orderTime)) : null;
  const dueInstant = values.dueDate ? new Date(compose(values.dueDate, values.dueTime)) : null;
  const deliveryBeforeCreation = Boolean(orderInstant && dueInstant && dueInstant.getTime() < orderInstant.getTime());
  const backdated = Boolean(orderInstant && !Number.isNaN(orderInstant.getTime()) && orderInstant.getTime() < Date.now() - 60_000);
  const pastDeadline = Boolean(dueInstant && !Number.isNaN(dueInstant.getTime()) && dueInstant.getTime() < Date.now());

  function validateForm(): Errors {
    const errs: Errors = {};
    if (!values.clientId) errs.clientId = "Please select a customer";
    const amount = Number(values.amount);
    if (values.amount === "" || !Number.isFinite(amount) || amount < 0) errs.amount = "Enter a valid order price";
    if (values.orderDate && orderInstant && Number.isNaN(orderInstant.getTime())) errs.orderDate = "Invalid creation date";
    if (values.dueDate && dueInstant && Number.isNaN(dueInstant.getTime())) errs.dueDate = "Invalid delivery date";
    return errs;
  }

  async function createQuickCustomer(): Promise<boolean> {
    if (!quickCreate.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quickCreate.email.trim())) {
      toast.error("Quick create needs a name and a valid email");
      return false;
    }
    setQuickCreate((q) => ({ ...q, creating: true }));
    try {
      const res = await fetch("/api/admin/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name: quickCreate.name.trim(), email: quickCreate.email.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error("Could not create customer", data.error || "Please try again.");
        return false;
      }
      const c = data.client as OrderCustomerOption;
      onCustomersChanged?.({ id: c.id, name: c.name, email: c.email, company: c.company || "" });
      setValues((v) => ({ ...v, clientId: c.id }));
      setCustomerQuery(c.name);
      setQuickCreate({ open: false, name: "", email: "", creating: false });
      toast.success("Customer created", `${c.name} added and selected.`);
      return true;
    } catch {
      toast.error("Could not create customer", "Network error.");
      return false;
    } finally {
      setQuickCreate((q) => ({ ...q, creating: false }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    const errs = validateForm();
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast.error("Please fix the highlighted fields");
      return;
    }
    if ((backdated || pastDeadline) && !confirmations.past) {
      setServerError("This order uses a backdated creation time or a past delivery deadline — tick the confirmation checkbox to proceed.");
      return;
    }
    if (deliveryBeforeCreation && !confirmations.earlyDelivery) {
      setServerError("The delivery deadline is scheduled before the creation date/time — tick the confirmation checkbox to proceed.");
      return;
    }

    setSubmitting(true);
    setServerError(null);
    try {
      const url = isEdit ? `/api/admin/orders/${initial!.id || initial!._id}` : "/api/admin/orders";
      const payload = {
        clientId: values.clientId,
        title: values.title.trim(),
        service: values.service,
        description: values.description,
        amount: Number(values.amount),
        currency: values.currency,
        status: values.status,
        priority: values.priority,
        orderDate: compose(values.orderDate, values.orderTime),
        dueDate: values.dueDate ? compose(values.dueDate, values.dueTime) : "",
        deliveredAt: values.deliveredAtDate ? compose(values.deliveredAtDate, values.deliveredAtTime) : "",
        adminNotes: values.adminNotes,
        customerNotes: values.customerNotes,
      };
      const res = await fetch(url, {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setServerError(data.error || "Unable to save order. Please try again.");
        toast.error("Save failed", data.error || "Please try again.");
        return;
      }
      toast.success(isEdit ? "Order updated" : "Order created", `${values.title || values.service} saved successfully.`);
      onSaved(data);
    } catch {
      setServerError("Network error — please try again.");
      toast.error("Save failed", "Network error — please try again.");
    } finally {
      setSubmitting(false);
    }
  }
  /* ORDER_MODAL_JSX */
  return (
    <Modal
      open={open}
      onClose={submitting ? () => {} : onClose}
      title={isEdit ? "Edit Order" : "Create New Order"}
      description={
        isEdit
          ? "All fields — including creation and delivery date/time — remain editable. Changes persist in the database."
          : "Design orders link to an existing customer and keep full control over creation and delivery date/time."
      }
      size="form-lg"
      footer={
        <div className="flex flex-wrap items-center justify-end gap-3">
          <Button variant="ghost" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} disabled={submitting} icon={submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}>
            {submitting ? "Saving…" : isEdit ? "Save Changes" : "Create Order"}
          </Button>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {serverError && (
          <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
            {serverError}
          </p>
        )}

        <SectionHeading n={1} title="Customer" />
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-400">
            Customer <span className="text-rose-400">*</span>
          </label>
          <div className="relative">
            <input
              value={customerQuery}
              onChange={(e) => {
                setCustomerQuery(e.target.value);
                setDropdownOpen(true);
                setValues((v) => ({ ...v, clientId: "" }));
              }}
              onFocus={() => setDropdownOpen(true)}
              onBlur={() => {
                blurTimer.current = setTimeout(() => setDropdownOpen(false), 180);
              }}
              placeholder="Search customers by name, email, or company…"
              className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 pl-10 text-sm text-white placeholder:text-slate-600 focus:border-violet-500/40 focus:outline-none"
            />
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
              <Search className="h-4 w-4" />
            </span>
            {dropdownOpen && (
              <ul className="absolute z-20 mt-2 max-h-56 w-full overflow-auto rounded-xl border border-white/10 bg-[#131A2B] py-1.5 shadow-2xl">
                {filteredCustomers.length === 0 && (
                  <li className="px-4 py-3 text-xs text-slate-500">No customers found — use quick create below.</li>
                )}
                {filteredCustomers.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-violet-500/10"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        if (blurTimer.current) clearTimeout(blurTimer.current);
                        setValues((v) => ({ ...v, clientId: c.id }));
                        setCustomerQuery(`${c.name}${c.company ? ` · ${c.company}` : ""}`);
                        setDropdownOpen(false);
                      }}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-[10px] font-bold text-violet-300">
                        {c.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm text-white">{c.name}</span>
                        <span className="block truncate text-[11px] text-slate-500">{c.email}{c.company ? ` · ${c.company}` : ""}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {errors.clientId && <p className="text-[11px] font-medium text-rose-400">{errors.clientId}</p>}
          {selectedCustomer && (
            <p className="flex items-center gap-1.5 text-[11px] text-emerald-400">
              <UserRound className="h-3 w-3" /> Selected: {selectedCustomer.name} ({selectedCustomer.email})
            </p>
          )}

          {!quickCreate.open ? (
            <button
              type="button"
              onClick={() => setQuickCreate((q) => ({ ...q, open: true }))}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-400 transition hover:text-violet-300"
            >
              <Plus className="h-3.5 w-3.5" /> New customer
            </button>
          ) : (
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">Quick create customer</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]">
                <input
                  value={quickCreate.name}
                  onChange={(e) => setQuickCreate((q) => ({ ...q, name: e.target.value }))}
                  placeholder="Full name"
                  className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-sm text-white placeholder:text-slate-600 focus:border-violet-500/40 focus:outline-none"
                />
                <input
                  value={quickCreate.email}
                  onChange={(e) => setQuickCreate((q) => ({ ...q, email: e.target.value }))}
                  placeholder="Email"
                  type="email"
                  className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-sm text-white placeholder:text-slate-600 focus:border-violet-500/40 focus:outline-none"
                />
                <Button variant="secondary" onClick={createQuickCustomer} disabled={quickCreate.creating} icon={quickCreate.creating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}>
                  Create
                </Button>
              </div>
            </div>
          )}
        </div>
        <SectionHeading n={2} title="Order Details" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormInput label="Order Title" value={values.title} placeholder="e.g. Brand Identity Design" onChange={(e) => set("title", e.target.value)} />
          <FormSelect label="Service Category" required value={values.service} options={[...DESIGN_SERVICE_CATEGORIES]} onChange={(e) => set("service", e.target.value)} />
          <div className="sm:col-span-2">
            <FormTextarea label="Order Description" value={values.description} rows={3} maxLength={2000} placeholder="Detailed project requirements…" onChange={(e) => set("description", e.target.value)} />
          </div>
        </div>

        <SectionHeading n={3} title="Pricing" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="grid grid-cols-[2fr_1fr] gap-2">
            <FormInput label="Order Price" required type="number" min={0} step="0.01" value={values.amount} error={errors.amount} placeholder="0.00" onChange={(e) => set("amount", e.target.value)} />
            <FormSelect label="Currency" value={values.currency} options={CURRENCY_OPTIONS} onChange={(e) => set("currency", e.target.value)} />
          </div>
        </div>
        <SectionHeading n={4} title="Dates and Times" />
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Dates &amp; Deadlines — all values editable, including after creation
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <DateTimeField
              label="Order Creation Date & Time"
              required
              dateValue={values.orderDate}
              timeValue={values.orderTime}
              onDateChange={(v) => set("orderDate", v)}
              onTimeChange={(v) => set("orderTime", v)}
              error={errors.orderDate}
              hint="Defaults to now — override any time (24h)"
            />
            <DateTimeField
              label="Expected Delivery Date & Time"
              dateValue={values.dueDate}
              timeValue={values.dueTime}
              onDateChange={(v) => set("dueDate", v)}
              onTimeChange={(v) => set("dueTime", v)}
              error={errors.dueDate}
              hint="The delivery deadline drives overdue tracking"
            />
            <div className="sm:col-span-2">
              <DateTimeField
                label="Actual Delivery Date & Time (optional)"
                dateValue={values.deliveredAtDate}
                timeValue={values.deliveredAtTime}
                onDateChange={(v) => set("deliveredAtDate", v)}
                onTimeChange={(v) => set("deliveredAtTime", v)}
                hint="Set when the work is actually delivered"
              />
            </div>
          </div>

          {(deliveryBeforeCreation || backdated || pastDeadline) && (
            <div className="mt-4 space-y-2.5 rounded-xl border border-amber-500/30 bg-amber-500/[0.08] p-4">
              <p className="flex items-start gap-2 text-xs font-medium text-amber-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>
                  {deliveryBeforeCreation && "The delivery deadline is scheduled before the order creation date/time. "}
                  {backdated && "The creation date/time is backdated (in the past). "}
                  {pastDeadline && "The delivery deadline is already in the past. "}
                </span>
              </p>
              {(backdated || pastDeadline) && (
                <label className="flex cursor-pointer items-center gap-2 text-xs text-amber-200">
                  <input type="checkbox" checked={confirmations.past} onChange={(e) => setConfirmations((c) => ({ ...c, past: e.target.checked }))} className="h-3.5 w-3.5 accent-amber-500" />
                  I confirm this backdated / past-deadline order is intentional.
                </label>
              )}
              {deliveryBeforeCreation && (
                <label className="flex cursor-pointer items-center gap-2 text-xs text-amber-200">
                  <input type="checkbox" checked={confirmations.earlyDelivery} onChange={(e) => setConfirmations((c) => ({ ...c, earlyDelivery: e.target.checked }))} className="h-3.5 w-3.5 accent-amber-500" />
                  I confirm the delivery deadline before creation is intentional.
                </label>
              )}
            </div>
          )}
        </div>

        <SectionHeading n={5} title="Status" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormSelect label="Order Status" value={values.status} options={ORDER_STATUS_OPTIONS} onChange={(e) => set("status", e.target.value)} />
          <FormSelect label="Priority" value={values.priority} options={ORDER_PRIORITY_OPTIONS} onChange={(e) => set("priority", e.target.value)} />
        </div>

        <SectionHeading n={6} title="Notes" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormTextarea label="Internal Notes (admin only)" value={values.adminNotes} rows={3} maxLength={1500} placeholder="Private notes for the admin team…" onChange={(e) => set("adminNotes", e.target.value)} />
          <FormTextarea label="Customer Notes (visible to customer)" value={values.customerNotes} rows={3} maxLength={1500} placeholder="Optional notes for the customer…" onChange={(e) => set("customerNotes", e.target.value)} />
        </div>
      </form>
    </Modal>
  );
}