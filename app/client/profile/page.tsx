"use client";

import { useEffect, useState } from "react";
import { User, Building2, KeyRound, Bell, CalendarDays, Mail, MapPin, Receipt } from "lucide-react";
import {
  SettingsSection,
  StatusBadge,
  Button,
  FormInput,
  FormSelect,
} from "@/components/portal";
import { LuxuryPageHeader, LuxuryCard, LuxuryLoader } from "@/components/portal/luxury";
import { useClient } from "@/components/portal/ClientProvider";
import { clientApi } from "@/lib/client/api";
import { useToast } from "@/components/ui/Toast";
import useLocale from "@/components/turelax/useLocale";
import { t } from "@/lib/i18n/shared";

function Toggle({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={onToggle}
      className={`relative h-6 w-11 shrink-0 rounded-full border transition-all duration-300 ${
        enabled ? "border-[#BFA17B] bg-[#BFA17B]" : "border-[#D8D2C8] bg-[#F1EFEA]"
      }`}
    >
      <span
        className={`absolute top-0.5 h-[18px] w-[18px] rounded-full bg-white shadow transition-all duration-300 ${
          enabled ? "left-[22px]" : "left-0.5"
        }`}
      />
    </button>
  );
}

export default function ClientProfilePage() {
  const { client, refresh, loading } = useClient();
  const locale = useLocale();
  const toast = useToast();
  const [personal, setPersonal] = useState({ name: "", phone: "", country: "" });
  const [companyInfo, setCompanyInfo] = useState({ company: "", website: "", industry: "", companySize: "" });
  const [billing, setBilling] = useState({ billingContactName: "", billingEmail: "", taxId: "", preferredPaymentMethod: "payoneer", line1: "", city: "", state: "", postalCode: "", billingCountry: "" });
  const [passwords, setPasswords] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [prefs, setPrefs] = useState<Record<string, boolean>>({ projects: true, invoices: true, messages: true, support: true, marketing: false, payment: true });
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!client) return;
    const p = client.profile as Record<string, unknown> | undefined;
    setPersonal({ name: client.name, phone: client.phone, country: client.country });
    setCompanyInfo({
      company: client.company,
      website: (p?.website as string) || "",
      industry: (p?.industry as string) || "",
      companySize: (p?.companySize as string) || "",
    });
    const addr = (p?.billingAddress as Record<string, string>) || {};
    setBilling({
      billingContactName: (p?.billingContactName as string) || client.name,
      billingEmail: (p?.billingEmail as string) || client.email,
      taxId: (p?.taxId as string) || "",
      preferredPaymentMethod: (p?.preferredPaymentMethod as string) || "payoneer",
      line1: addr.line1 || "",
      city: addr.city || "",
      state: addr.state || "",
      postalCode: addr.postalCode || "",
      billingCountry: addr.country || client.country,
    });
    if (p?.notificationPreferences) {
      setPrefs(p.notificationPreferences as Record<string, boolean>);
    }
  }, [client]);

  async function saveSection(section: string, body: Record<string, unknown>) {
    setSaving(section);
    setMessage(null);
    try {
      await clientApi.updateProfile({ section, ...body });
      await refresh();
      toast.success(t(locale, "client.profile.saved"));
    } catch (err) {
      toast.error(t(locale, "client.profile.saveFailed"), err instanceof Error ? err.message : undefined);
    } finally {
      setSaving(null);
    }
  }

  async function updatePassword() {
    setSaving("password");
    setMessage(null);
    try {
      await clientApi.changePassword(passwords);
      setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
      toast.success(t(locale, "client.profile.passwordUpdated"));
    } catch (err) {
      toast.error(t(locale, "client.profile.passwordFailed"), err instanceof Error ? err.message : undefined);
    } finally {
      setSaving(null);
    }
  }

  if (loading) return <LuxuryLoader />;

  if (!client) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E2DED6] bg-white px-6 py-16 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E2DED6] bg-[#F1EFEA]">
          <User className="h-6 w-6 text-[#8B7355]" />
        </div>
        <h3 className="mt-5 font-display text-2xl text-[#171717]">{t(locale, "client.profile.error")}</h3>
        <p className="mt-2 max-w-md text-sm text-[#66645F]">{t(locale, "client.empty.loadError")}</p>
        <button type="button" onClick={() => refresh()} className="tx-btn tx-btn-primary mt-6">
          {t(locale, "common.retry")}
        </button>
      </div>
    );
  }

  return (
    <div className="lux-stagger space-y-10">
      <LuxuryPageHeader
        label={t(locale, "client.profile.account")}
        title={t(locale, "client.pages.profileTitle")}
        description={t(locale, "client.pages.profileDesc")}
      />

      {message && (
        <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-4 py-3 text-sm text-indigo-300">{message}</div>
      )}

      <LuxuryCard className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center" delay={0.05}>
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-indigo-500/25 bg-gradient-to-br from-indigo-500/20 to-violet-600/20 text-2xl font-semibold text-indigo-200">
          {client.initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="lux-display text-xl text-zinc-100">{client.name}</h2>
            <StatusBadge status={client.status} />
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-zinc-600">
            <span className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" />{client.email}</span>
            <span className="flex items-center gap-1.5"><Building2 className="h-3.5 w-3.5" />{client.company}</span>
            <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{client.country}</span>
            <span className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" />{t(locale, "client.profile.memberSince")} {client.joined}</span>
          </div>
        </div>
      </LuxuryCard>

      <SettingsSection title={t(locale, "client.profile.personal")} icon={<User className="h-4 w-4" />} index={1} footer={<Button size="sm" onClick={() => saveSection("personal", personal)} disabled={saving === "personal"}>{saving === "personal" ? t(locale, "client.profile.saving") : t(locale, "client.profile.saveChanges")}</Button>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput label={t(locale, "client.profile.fullName")} value={personal.name} onChange={(e) => setPersonal((p) => ({ ...p, name: e.target.value }))} />
          <FormInput label={t(locale, "client.profile.email")} type="email" value={client.email} disabled />
          <FormInput label={t(locale, "client.profile.phone")} type="tel" value={personal.phone} onChange={(e) => setPersonal((p) => ({ ...p, phone: e.target.value }))} />
          <FormInput label={t(locale, "client.profile.country")} value={personal.country} onChange={(e) => setPersonal((p) => ({ ...p, country: e.target.value }))} />
        </div>
      </SettingsSection>

      <SettingsSection title={t(locale, "client.profile.company")} icon={<Building2 className="h-4 w-4" />} index={2} footer={<Button size="sm" onClick={() => saveSection("company", companyInfo)} disabled={saving === "company"}>{saving === "company" ? t(locale, "client.profile.saving") : t(locale, "client.profile.saveChanges")}</Button>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput label={t(locale, "client.profile.companyName")} value={companyInfo.company} onChange={(e) => setCompanyInfo((p) => ({ ...p, company: e.target.value }))} />
          <FormInput label={t(locale, "client.profile.website")} type="url" value={companyInfo.website} onChange={(e) => setCompanyInfo((p) => ({ ...p, website: e.target.value }))} />
          <FormInput label={t(locale, "client.profile.industry")} value={companyInfo.industry} onChange={(e) => setCompanyInfo((p) => ({ ...p, industry: e.target.value }))} />
          <FormInput label={t(locale, "client.profile.companySize")} value={companyInfo.companySize} onChange={(e) => setCompanyInfo((p) => ({ ...p, companySize: e.target.value }))} />
        </div>
      </SettingsSection>

      <SettingsSection title={t(locale, "client.profile.billing")} icon={<Receipt className="h-4 w-4" />} index={3} footer={<Button size="sm" onClick={() => saveSection("billing", { ...billing, billingAddress: { line1: billing.line1, city: billing.city, state: billing.state, postalCode: billing.postalCode, country: billing.billingCountry } })} disabled={saving === "billing"}>{saving === "billing" ? t(locale, "client.profile.saving") : t(locale, "client.profile.saveChanges")}</Button>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput label={t(locale, "client.profile.billingContact")} value={billing.billingContactName} onChange={(e) => setBilling((p) => ({ ...p, billingContactName: e.target.value }))} />
          <FormInput label={t(locale, "client.profile.billingEmail")} type="email" value={billing.billingEmail} onChange={(e) => setBilling((p) => ({ ...p, billingEmail: e.target.value }))} />
          <FormInput label={t(locale, "client.profile.taxId")} value={billing.taxId} onChange={(e) => setBilling((p) => ({ ...p, taxId: e.target.value }))} />
          <FormSelect label={t(locale, "client.profile.paymentMethod")} options={["payoneer", "stripe", "bank_transfer", "custom"]} value={billing.preferredPaymentMethod} onChange={(e) => setBilling((p) => ({ ...p, preferredPaymentMethod: e.target.value }))} />
          <div className="sm:col-span-2"><FormInput label={t(locale, "client.profile.addressLine")} value={billing.line1} onChange={(e) => setBilling((p) => ({ ...p, line1: e.target.value }))} /></div>
          <FormInput label={t(locale, "client.profile.city")} value={billing.city} onChange={(e) => setBilling((p) => ({ ...p, city: e.target.value }))} />
          <FormInput label={t(locale, "client.profile.state")} value={billing.state} onChange={(e) => setBilling((p) => ({ ...p, state: e.target.value }))} />
          <FormInput label={t(locale, "client.profile.postalCode")} value={billing.postalCode} onChange={(e) => setBilling((p) => ({ ...p, postalCode: e.target.value }))} />
          <FormInput label={t(locale, "client.profile.billingCountry")} value={billing.billingCountry} onChange={(e) => setBilling((p) => ({ ...p, billingCountry: e.target.value }))} />
        </div>
      </SettingsSection>

      <SettingsSection title={t(locale, "client.profile.password")} icon={<KeyRound className="h-4 w-4" />} index={4} footer={<Button size="sm" onClick={updatePassword} disabled={saving === "password"}>{saving === "password" ? t(locale, "client.profile.saving") : t(locale, "client.profile.updatePassword")}</Button>}>
        <div className="grid gap-4 sm:grid-cols-3">
          <FormInput label={t(locale, "client.profile.currentPassword")} type="password" value={passwords.currentPassword} onChange={(e) => setPasswords((p) => ({ ...p, currentPassword: e.target.value }))} />
          <FormInput label={t(locale, "client.profile.newPassword")} type="password" value={passwords.newPassword} onChange={(e) => setPasswords((p) => ({ ...p, newPassword: e.target.value }))} />
          <FormInput label={t(locale, "client.profile.confirmPassword")} type="password" value={passwords.confirmPassword} onChange={(e) => setPasswords((p) => ({ ...p, confirmPassword: e.target.value }))} />
        </div>
      </SettingsSection>

      <SettingsSection title={t(locale, "client.profile.notifications")} icon={<Bell className="h-4 w-4" />} index={5} footer={<Button size="sm" onClick={() => saveSection("notifications", { notificationPreferences: prefs })} disabled={saving === "notifications"}>{saving === "notifications" ? t(locale, "client.profile.saving") : t(locale, "client.profile.savePreferences")}</Button>}>
        <div className="divide-y divide-white/[0.05]">
          {Object.entries(prefs).map(([key, enabled]) => (
            <div key={key} className="flex items-center justify-between py-3.5">
              <p className="text-sm font-medium capitalize text-zinc-200">{key}</p>
              <Toggle enabled={enabled} onToggle={() => setPrefs((p) => ({ ...p, [key]: !p[key] }))} />
            </div>
          ))}
        </div>
      </SettingsSection>
    </div>
  );
}
