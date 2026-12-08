"use client";

import { useState } from "react";
import { UserPlus, Users, Activity, MailPlus, Pencil, Trash2, Briefcase, CheckCircle2 } from "lucide-react";
import {
  PageHeader,
  StatCard,
  StatusBadge,
  Button,
  DataTable,
  Modal,
  FormInput,
  FormSelect,
} from "@/components/portal";
import type { Column } from "@/components/portal";
import { adminApi } from "@/lib/admin/api";
import { useAdminResource } from "@/lib/hooks/useAdminResource";

const roleOptions = ["Admin", "Project Manager", "Designer", "Developer", "Account Manager", "QA"];
const permissionPresets = [
  "Full Access",
  "Projects & Files",
  "Clients & Billing",
  "Support Only",
  "Content (Blog & Portfolio)",
];

type TeamMember = {
  id: string;
  employeeId: string;
  name: string;
  initials: string;
  email: string;
  role: string;
  position: string;
  department: string;
  status: string;
  permissions: string[];
  joinDate: string;
  lastLogin: string | null;
  isSimulated: boolean;
  activeProjects: number;
  completedProjects: number;
  workload: number;
};

export default function AdminUsersPage() {
  const [addOpen, setAddOpen] = useState(false);
  const { data, loading, error } = useAdminResource(() => adminApi.getTeamMembers(), []);

  // Database-driven roster — never static demo data.
  const members = (data?.members ?? []) as TeamMember[];
  const summary = data?.summary;

  const activeCount = summary?.active ?? members.filter((m) => m.status === "active").length;
  const totalProjects = members.reduce((s, m) => s + (m.completedProjects || 0), 0);
  const activeAssignments = members.reduce((s, m) => s + (m.activeProjects || 0), 0);

  const columns: Column<TeamMember & Record<string, unknown>>[] = [
    {
      key: "member",
      label: "Member",
      render: (m) => (
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-700 text-[11px] font-bold text-white shadow-[0_0_14px_rgba(139,92,246,0.25)]">
            {m.initials}
          </span>
          <div className="min-w-0">
            <p className="font-semibold text-white">
              {m.name}
              <span className="ml-2 font-mono text-[10px] text-slate-500">{m.employeeId}</span>
              {m.isSimulated && (
                <span className="ml-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-sky-300">
                  Simulated
                </span>
              )}
            </p>
            <p className="text-xs text-slate-500">{m.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      label: "Role",
      render: (m) => (
        <div>
          <p className="text-slate-300">{m.position || m.role}</p>
          <p className="text-[11px] text-slate-600">{m.department}</p>
        </div>
      ),
    },
    { key: "status", label: "Status", render: (m) => <StatusBadge status={m.status} /> },
    {
      key: "workload",
      label: "Workload",
      render: (m) => (
        <div className="flex items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1 text-indigo-300">
            <Briefcase className="h-3 w-3" /> {m.activeProjects} active
          </span>
          <span className="inline-flex items-center gap-1 text-emerald-300">
            <CheckCircle2 className="h-3 w-3" /> {m.completedProjects} done
          </span>
        </div>
      ),
    },
    {
      key: "permissions",
      label: "Permissions",
      render: (m) => (
        <div className="flex flex-wrap items-center gap-1.5">
          {m.permissions.slice(0, 3).map((p) => (
            <span
              key={p}
              className="rounded-full border border-violet-500/20 bg-violet-500/[0.08] px-2 py-0.5 text-[10px] font-semibold text-violet-300"
            >
              {p}
            </span>
          ))}
          {m.permissions.length > 3 && (
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[10px] font-semibold text-slate-400">
              +{m.permissions.length - 3}
            </span>
          )}
          {m.permissions.length === 0 && <span className="text-xs text-slate-600">—</span>}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users & Team"
        description="Manage team members, roles and access permissions."
        actions={
          <Button icon={<UserPlus className="h-4 w-4" />} onClick={() => setAddOpen(true)}>
            Add User
          </Button>
        }
      />

      {error && <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Team Members"
          value={String(members.length)}
          icon={<Users className="h-5 w-5" />}
          accent="violet"
          hint={`${activeCount} active accounts`}
          index={0}
        />
        <StatCard
          label="Active Assignments"
          value={String(activeAssignments)}
          icon={<Activity className="h-5 w-5" />}
          accent="emerald"
          hint="Projects currently in delivery"
          index={1}
        />
        <StatCard
          label="Completed Projects"
          value={String(totalProjects)}
          icon={<MailPlus className="h-5 w-5" />}
          accent="amber"
          hint="Delivered across the team"
          index={2}
        />
        <StatCard
          label="Departments"
          value={String(summary?.departments?.length ?? 0)}
          icon={<Users className="h-5 w-5" />}
          accent="cyan"
          hint="Leadership, Design, Development…"
          index={3}
        />
      </div>

      <DataTable
        columns={columns}
        rows={members}
        rowKey={(m) => m.id}
        loading={loading}
        pageSize={20}
        emptyMessage="No team members yet."
      />

      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Team Member"
        description="Send an invitation with a role and permission preset."
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setAddOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" icon={<MailPlus className="h-3.5 w-3.5" />} onClick={() => setAddOpen(false)}>
              Send Invite
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <FormInput label="Full name" placeholder="e.g. Jordan Blake" />
          <FormInput label="Email address" type="email" placeholder="client@example.com" />
          <FormSelect label="Role" options={roleOptions} />
          <FormSelect
            label="Permissions preset"
            options={permissionPresets}
            hint="You can fine-tune permissions after the invite is accepted."
          />
        </div>
      </Modal>
    </div>
  );
}
