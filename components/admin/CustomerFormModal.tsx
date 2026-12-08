"use client";

import { useEffect, useState } from "react";
import { Loader2, UserPlus, Save } from "lucide-react";
import Modal from "@/components/portal/Modal";
import Button from "@/components/portal/Button";
import { FormInput, FormSelect, FormTextarea } from "@/components/portal/FormControls";
import { useToast } from "@/components/ui/Toast";
import { DateTimeField } from "./fields";
import { toDateInputValue, toTimeInputValue } from "@/lib/admin/datetime";

export type CustomerFormValues = {
  id?: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  city: string;
  address: string;
  customerType: string;
  status: string;
  notes: string;
  isActive: boolean;
  /** Business creation date/time (registeredAt) — editable, "yyyy-MM-dd" / "HH:mm". */
  registeredDate: string;
  registeredTime: string;
};

const EMPTY: CustomerFormValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  country: "",
  city: "",
  address: "",
  customerType: "Individual",
  status: "Active",
  notes: "",
  isActive: true,
  registeredDate: "",
  registeredTime: "",
};

type Errors = Partial<Record<keyof CustomerFormValues, string>>;

function validate(values: CustomerFormValues): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Full name is required";
  if (!values.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address";
  return errors;
}

export default function CustomerFormModal({
  open,
  onClose,
  onSaved,
  initial,
}: {
  open: boolean;
  onClose: () => void;
  onSaved: (client: Record<string, unknown>, warning?: string) => void;
  initial?: Partial<CustomerFormValues> | null;
}) {
  const toast = useToast();
  const isEdit = Boolean(initial?.id);
  const [values, setValues] = useState<CustomerFormValues>({ ...EMPTY });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [dupWarning, setDupWarning] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      const now = new Date();
      setValues({
        ...EMPTY,
        // Default: current date & time — the admin may override both.
        registeredDate: toDateInputValue(now),
        registeredTime: toTimeInputValue(now),
        ...(initial ?? {}),
      });
      setErrors({});
      setServerError(null);
      setDupWarning(null);
      setSubmitting(false);
    }
  }, [open, initial]);

  const set = (key: keyof CustomerFormValues, value: string | boolean) =>
    setValues((v) => ({ ...v, [key]: value }));

  async function handleSubmit(e: React.FormEvent, force = false) {
    e.preventDefault();
    if (submitting) return; // prevent accidental duplicate submissions
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast.error("Please fix the highlighted fields");
      return;
    }
    setSubmitting(true);
    setServerError(null);
    try {
      const url = isEdit ? `/api/admin/clients/${initial!.id}` : "/api/admin/clients";
      const res = await fetch(url, {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ ...values, ...(force ? { force: true } : {}) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data?.requiresConfirmation && data?.duplicateOf) {
          // Duplicate prevention: warn clearly, but let the admin deliberately proceed.
          setDupWarning(`${data.error} Only click “Create anyway” if this is genuinely a different customer.`);
          setSubmitting(false);
          return;
        }
        setServerError(data.error || "Unable to save customer. Please try again.");
        toast.error("Save failed", data.error || "Please try again.");
        setSubmitting(false);
        return;
      }
      setDupWarning(null);
      toast.success(isEdit ? "Customer updated" : "Customer created", `${values.name} saved successfully.`);
      onSaved(data.client ?? data, data.warning);
    } catch {
      setServerError("Network error — please try again.");
      toast.error("Save failed", "Network error — please try again.");
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <Modal
      open={open}
      onClose={submitting ? () => {} : onClose}
      title={isEdit ? "Edit Customer" : "Add New Customer"}
      description={
        isEdit
          ? "Update customer details. All changes persist in the database."
          : "Create a new customer record. Required fields are marked."
      }
      size="lg"
      footer={
        <div className="flex items-center justify-end gap-3">
          <Button variant="ghost" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={submitting}
            icon={
              submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : isEdit ? (
                <Save className="h-4 w-4" />
              ) : (
                <UserPlus className="h-4 w-4" />
              )
            }
          >
            {submitting ? "Saving…" : isEdit ? "Save Changes" : "Create Customer"}
          </Button>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {serverError && (
          <p className="col-span-full rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {serverError}
          </p>
        )}
        {dupWarning && (
          <div className="col-span-full rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
            <p>{dupWarning}</p>
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => handleSubmit(e, true)}
                disabled={submitting}
                className="rounded-xl bg-amber-500/20 px-3 py-1.5 text-xs font-semibold text-amber-100 transition hover:bg-amber-500/30 disabled:opacity-50"
              >
                Create anyway
              </button>
              <button
                type="button"
                onClick={() => setDupWarning(null)}
                disabled={submitting}
                className="rounded-xl border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-white/20 disabled:opacity-50"
              >
                Go back and edit
              </button>
            </div>
          </div>
        )}
        <FormInput label="Full Name" required value={values.name} error={errors.name} placeholder="e.g. Maria Papadaki" onChange={(e) => set("name", e.target.value)} />
        <FormInput label="Email" required type="email" value={values.email} error={errors.email} placeholder="name@company.com" onChange={(e) => set("email", e.target.value)} />
        <FormInput label="Phone" value={values.phone} placeholder="+30 694 539 7988" onChange={(e) => set("phone", e.target.value)} />
        <FormInput label="Company (optional)" value={values.company} placeholder="Company name" onChange={(e) => set("company", e.target.value)} />
        <FormSelect
          label="Customer Type"
          value={values.customerType}
          options={[{ value: "Individual", label: "Individual" }, { value: "Business", label: "Business" }]}
          onChange={(e) => set("customerType", e.target.value)}
        />
        <FormSelect
          label="Status"
          value={values.status}
          options={["Active", "Pending", "Suspended", "Inactive", "Archived"]}
          onChange={(e) => set("status", e.target.value)}
        />
        <FormInput label="Country" value={values.country} placeholder="e.g. Greece" onChange={(e) => set("country", e.target.value)} />
        <FormInput label="City" value={values.city} placeholder="e.g. Athens" onChange={(e) => set("city", e.target.value)} />
        <div className="sm:col-span-2">
          <FormInput label="Address (optional)" value={values.address} placeholder="Street address" onChange={(e) => set("address", e.target.value)} />
        </div>
        <div className="sm:col-span-2">
          <DateTimeField
            label="Customer Creation Date & Time"
            dateValue={values.registeredDate}
            timeValue={values.registeredTime}
            onDateChange={(v) => set("registeredDate", v)}
            onTimeChange={(v) => set("registeredTime", v)}
            hint="Business creation timestamp — defaults to now, editable (24h)"
          />
        </div>
        <div className="sm:col-span-2">
          <FormTextarea
            label="Internal Notes (admin only)"
            value={values.notes}
            rows={3}
            maxLength={1000}
            placeholder="Private notes about this customer…"
            onChange={(e) => set("notes", e.target.value)}
          />
        </div>
        <label className="col-span-full flex cursor-pointer items-center gap-2.5 text-sm text-slate-300">
          <input
            type="checkbox"
            checked={values.isActive}
            onChange={(e) => set("isActive", e.target.checked)}
            className="h-4 w-4 rounded border-white/20 bg-transparent accent-violet-500"
          />
          Account active (customer can log in to the client portal)
        </label>
      </form>
    </Modal>
  );
}