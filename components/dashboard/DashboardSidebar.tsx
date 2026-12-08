"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, FolderKanban, FileText, CreditCard, MessageSquare,
  Bell, BarChart3, Settings, Users, Shield, Headphones, Megaphone,
  Briefcase, BookOpen, LogOut, ChevronLeft,
} from "lucide-react";

type NavItem = { href: string; label: string; icon: React.ReactNode };

const clientNav: NavItem[] = [
  { href: "/dashboard/client", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/client/projects", label: "Projects", icon: <FolderKanban className="h-4 w-4" /> },
  { href: "/dashboard/client/invoices", label: "Invoices", icon: <FileText className="h-4 w-4" /> },
  { href: "/dashboard/client/payments", label: "Payments", icon: <CreditCard className="h-4 w-4" /> },
  { href: "/dashboard/client/files", label: "Files", icon: <Briefcase className="h-4 w-4" /> },
  { href: "/dashboard/client/messages", label: "Messages", icon: <MessageSquare className="h-4 w-4" /> },
  { href: "/dashboard/client/support", label: "Support", icon: <Headphones className="h-4 w-4" /> },
  { href: "/dashboard/client/notifications", label: "Notifications", icon: <Bell className="h-4 w-4" /> },
  { href: "/dashboard/client/analytics", label: "Analytics", icon: <BarChart3 className="h-4 w-4" /> },
  { href: "/dashboard/client/settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
];

const adminNav: NavItem[] = [
  { href: "/dashboard/admin", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/admin/revenue", label: "Revenue", icon: <BarChart3 className="h-4 w-4" /> },
  { href: "/dashboard/admin/orders", label: "Orders", icon: <CreditCard className="h-4 w-4" /> },
  { href: "/dashboard/admin/projects", label: "Projects", icon: <FolderKanban className="h-4 w-4" /> },
  { href: "/dashboard/admin/clients", label: "Clients", icon: <Users className="h-4 w-4" /> },
  { href: "/dashboard/admin/team", label: "Team", icon: <Users className="h-4 w-4" /> },
  { href: "/dashboard/admin/invoices", label: "Invoices", icon: <FileText className="h-4 w-4" /> },
  { href: "/dashboard/admin/support", label: "Support", icon: <Headphones className="h-4 w-4" /> },
  { href: "/dashboard/admin/marketing", label: "Marketing", icon: <Megaphone className="h-4 w-4" /> },
  { href: "/dashboard/admin/portfolio", label: "Portfolio", icon: <Briefcase className="h-4 w-4" /> },
  { href: "/dashboard/admin/blog", label: "Blog", icon: <BookOpen className="h-4 w-4" /> },
  { href: "/dashboard/admin/security", label: "Security Logs", icon: <Shield className="h-4 w-4" /> },
  { href: "/dashboard/admin/settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
];

type DashboardSidebarProps = {
  variant: "client" | "admin";
  collapsed?: boolean;
  onToggle?: () => void;
};

export default function DashboardSidebar({ variant, collapsed, onToggle }: DashboardSidebarProps) {
  const pathname = usePathname();
  const nav = variant === "client" ? clientNav : adminNav;
  const title = variant === "client" ? "Client Portal" : "Admin Panel";

  return (
    <aside className={`dashboard-sidebar flex h-screen flex-col ${collapsed ? "w-[4.5rem]" : "w-64"} transition-all duration-300`}>
      <div className="flex h-16 items-center justify-between border-b border-white/5 px-4">
        {!collapsed && (
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-violet-400 to-purple-600">
              <span className="text-[10px] font-black text-white">MR</span>
            </div>
            <span className="text-xs font-bold text-white">{title}</span>
          </Link>
        )}
        {onToggle && (
          <button type="button" onClick={onToggle} className="rounded-lg p-1.5 text-slate-500 hover:bg-white/5 hover:text-white">
            <ChevronLeft className={`h-4 w-4 transition ${collapsed ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-1">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-violet-500/10 text-violet-400"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                  title={collapsed ? item.label : undefined}
                >
                  {item.icon}
                  {!collapsed && item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-white/5 p-3">
        <Link href="/" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-500 hover:bg-white/5 hover:text-white">
          <LogOut className="h-4 w-4" />
          {!collapsed && "Back to Site"}
        </Link>
      </div>
    </aside>
  );
}
