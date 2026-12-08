"use client";

import { useState } from "react";
import {
  Building2,
  Globe,
  Landmark,
  Mail,
  Bell,
  Shield,
  Palette,
  ImagePlus,
  Save,
  Info,
  LogOut,
} from "lucide-react";
import {
  PageHeader,
  Button,
  SettingsSection,
  FormInput,
  FormTextarea,
  FormSelect,
} from "@/components/portal";

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onToggle}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-violet-500/30 ${
        on ? "bg-violet-500 shadow-[0_0_14px_rgba(139,92,246,0.4)]" : "bg-white/10"
      }`}
    >
      <span
        className={`inline-block h-[18px] w-[18px] transform rounded-full bg-white shadow transition-transform duration-300 ${
          on ? "translate-x-[22px]" : "translate-x-[3px]"
        }`}
      />
    </button>
  );
}

function ToggleRow({
  label,
  description,
  on,
  onToggle,
}: {
  label: string;
  description?: string;
  on: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-1">
      <div>
        <p className="text-sm font-medium text-slate-200">{label}</p>
        {description && <p className="mt-0.5 text-xs text-slate-500">{description}</p>}
      </div>
      <Toggle on={on} onToggle={onToggle} />
    </div>
  );
}

const accentSwatches = [
  { name: "Cyan", className: "bg-violet-400", ring: "ring-violet-400" },
  { name: "Violet", className: "bg-violet-500", ring: "ring-violet-500" },
  { name: "Emerald", className: "bg-emerald-400", ring: "ring-emerald-400" },
  { name: "Amber", className: "bg-amber-400", ring: "ring-amber-400" },
  { name: "Rose", className: "bg-rose-400", ring: "ring-rose-400" },
];

const saveFooter = (
  <Button variant="outline" size="sm" icon={<Save className="h-3.5 w-3.5" />}>
    Save
  </Button>
);

export default function AdminSettingsPage() {
  const [maintenance, setMaintenance] = useState(false);
  const [notifications, setNotifications] = useState({
    newOrder: true,
    paymentReceived: true,
    newTicket: true,
    newClient: false,
    weeklySummary: true,
  });
  const [security, setSecurity] = useState({ twoFactor: true, sessionTimeout: false });
  const [accent, setAccent] = useState("Violet");

  const toggleNotification = (key: keyof typeof notifications) =>
    setNotifications((n) => ({ ...n, [key]: !n[key] }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="System-wide configuration for your agency workspace."
        actions={<Button icon={<Save className="h-4 w-4" />}>Save All Changes</Button>}
      />

      <div className="mx-auto max-w-3xl space-y-6">
        <SettingsSection
          title="Company Settings"
          description="Public company details used across invoices and emails."
          icon={<Building2 className="h-4 w-4" />}
          footer={saveFooter}
          index={0}
        >
          <div className="space-y-4">
            <FormInput label="Company name" defaultValue="Turelax (TURELAX)" />
            <div className="grid gap-4 sm:grid-cols-2">
              <FormInput label="Support email" type="email" defaultValue="support@turelax.online" />
              <FormInput label="Phone" type="tel" defaultValue="+1 415 555 0100" />
            </div>
            <FormTextarea
              label="Address"
              rows={3}
              defaultValue={"548 Market Street, Suite 92\nSan Francisco, CA 94104\nUnited States"}
            />
          </div>
        </SettingsSection>

        <SettingsSection
          title="Website Settings"
          description="Global metadata and availability for the public site."
          icon={<Globe className="h-4 w-4" />}
          footer={saveFooter}
          index={1}
        >
          <div className="space-y-4">
            <FormInput label="Site title" defaultValue="TURELAX — Du design à la réalité" />
            <FormTextarea
              label="Meta description"
              rows={3}
              defaultValue="TURELAX — catalogue premium de mobilier, produits en bois, créations sur palettes, emballages et équipements professionnels."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <FormSelect label="Timezone" options={["UTC", "GST", "EST", "PST"]} />
              <FormSelect
                label="Default language"
                options={["English", "Arabic", "German", "Japanese"]}
              />
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
              <ToggleRow
                label="Maintenance mode"
                description="Temporarily take the public website offline for visitors."
                on={maintenance}
                onToggle={() => setMaintenance((v) => !v)}
              />
            </div>
          </div>
        </SettingsSection>

        <SettingsSection
          title="Payment Instructions"
          description="Bank details shown to clients on invoices."
          icon={<Landmark className="h-4 w-4" />}
          footer={saveFooter}
          index={2}
        >
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormInput label="Bank name" defaultValue="Mercury Bank" />
              <FormInput label="Account name" defaultValue="Turelax SASU" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormInput label="Account number / IBAN" defaultValue="US89 0250 0001 4477 9210 03" />
              <FormInput label="SWIFT / BIC" defaultValue="MCRYUS33" />
            </div>
            <FormTextarea
              label="Payment note shown to clients"
              rows={3}
              defaultValue="Please include your invoice number as the payment reference. Bank transfers typically clear within 1–2 business days."
            />
          </div>
        </SettingsSection>

        <SettingsSection
          title="Email Settings"
          description="Outgoing email identity and SMTP delivery."
          icon={<Mail className="h-4 w-4" />}
          footer={saveFooter}
          index={3}
        >
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormInput label="Sender name" defaultValue="TURELAX" />
              <FormInput label="Sender email" type="email" defaultValue="support@turelax.online" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormInput label="SMTP host" defaultValue="" placeholder="Configurer via variables d'environnement" />
              <FormInput label="Port" type="number" defaultValue="587" />
            </div>
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-4 py-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <p className="text-xs leading-relaxed text-amber-200/80">
                SMTP credentials are stored securely (placeholder).
              </p>
            </div>
          </div>
        </SettingsSection>

        <SettingsSection
          title="Notification Settings"
          description="Choose which events trigger team notifications."
          icon={<Bell className="h-4 w-4" />}
          footer={saveFooter}
          index={4}
        >
          <div className="divide-y divide-white/[0.05]">
            <div className="pb-3">
              <ToggleRow
                label="New order received"
                description="Notify when a client places a new order."
                on={notifications.newOrder}
                onToggle={() => toggleNotification("newOrder")}
              />
            </div>
            <div className="py-3">
              <ToggleRow
                label="Payment received"
                description="Notify when an invoice payment is confirmed."
                on={notifications.paymentReceived}
                onToggle={() => toggleNotification("paymentReceived")}
              />
            </div>
            <div className="py-3">
              <ToggleRow
                label="New support ticket"
                description="Notify when a client opens a support request."
                on={notifications.newTicket}
                onToggle={() => toggleNotification("newTicket")}
              />
            </div>
            <div className="py-3">
              <ToggleRow
                label="New client registration"
                description="Notify when someone creates a client account."
                on={notifications.newClient}
                onToggle={() => toggleNotification("newClient")}
              />
            </div>
            <div className="pt-3">
              <ToggleRow
                label="Weekly summary"
                description="A digest of revenue, orders and tickets every Monday."
                on={notifications.weeklySummary}
                onToggle={() => toggleNotification("weeklySummary")}
              />
            </div>
          </div>
        </SettingsSection>

        <SettingsSection
          title="Security Settings"
          description="Access controls and session policies for the team."
          icon={<Shield className="h-4 w-4" />}
          footer={saveFooter}
          index={5}
        >
          <div className="space-y-4">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
              <ToggleRow
                label="Two-factor auth required for team"
                description="All team members must enable 2FA to sign in."
                on={security.twoFactor}
                onToggle={() => setSecurity((s) => ({ ...s, twoFactor: !s.twoFactor }))}
              />
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
              <ToggleRow
                label="Session timeout after 30 min"
                description="Automatically sign out inactive sessions."
                on={security.sessionTimeout}
                onToggle={() => setSecurity((s) => ({ ...s, sessionTimeout: !s.sessionTimeout }))}
              />
            </div>
            <FormSelect
              label="Password policy"
              options={["Standard", "Strong", "Paranoid"]}
              defaultValue="Strong"
              hint="Applies to all new and reset passwords."
            />
            <div className="flex justify-start border-t border-white/[0.06] pt-4">
              <Button variant="danger" size="sm" icon={<LogOut className="h-3.5 w-3.5" />}>
                Sign out all sessions
              </Button>
            </div>
          </div>
        </SettingsSection>

        <SettingsSection
          title="Branding Settings"
          description="Logo, accent color and dashboard theme."
          icon={<Palette className="h-4 w-4" />}
          footer={saveFooter}
          index={6}
        >
          <div className="space-y-5">
            <div>
              <p className="mb-1.5 text-xs font-semibold text-slate-400">Logo</p>
              <button
                type="button"
                className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-8 text-center transition hover:border-violet-500/40 hover:bg-violet-500/[0.04]"
              >
                <ImagePlus className="h-6 w-6 text-slate-500" />
                <span className="text-xs font-medium text-slate-400">
                  Drop logo here or <span className="text-violet-400">browse</span>
                </span>
                <span className="text-[11px] text-slate-600">SVG or PNG, max 2 MB</span>
              </button>
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold text-slate-400">Accent color</p>
              <div className="flex items-center gap-3">
                {accentSwatches.map((s) => (
                  <button
                    key={s.name}
                    type="button"
                    aria-label={`${s.name} accent`}
                    onClick={() => setAccent(s.name)}
                    className={`h-8 w-8 rounded-full ${s.className} transition-transform hover:scale-110 ${
                      accent === s.name ? `ring-2 ring-offset-2 ring-offset-[#131A2B] ${s.ring}` : ""
                    }`}
                  />
                ))}
                <span className="ml-1 text-xs text-slate-500">{accent} selected</span>
              </div>
            </div>
            <FormSelect label="Theme" options={["Dark", "Darker", "Midnight"]} />
          </div>
        </SettingsSection>
      </div>
    </div>
  );
}
