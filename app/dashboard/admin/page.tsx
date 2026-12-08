"use client";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";

const recentOrders = [
  { id: "ORD-2847", client: "Acme Corp", amount: "$85,000", status: "Active" },
  { id: "ORD-2846", client: "TechFlow Inc", amount: "$42,500", status: "Pending" },
  { id: "ORD-2845", client: "Global Health", amount: "$120,000", status: "Active" },
  { id: "ORD-2844", client: "StartupXYZ", amount: "$15,000", status: "Completed" },
];

export default function AdminDashboardPage() {
  return (
    <>
      <DashboardHeader title="Admin Overview" subtitle="Global statistics and operations" />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total Revenue" value="$4.2M" change="+18% vs last quarter" trend="up" />
          <StatCard label="Active Projects" value="47" change="+5 this month" trend="up" />
          <StatCard label="Total Clients" value="128" change="+12 this quarter" trend="up" />
          <StatCard label="Team Members" value="256" change="4 open positions" />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">Recent Orders</h2>
            <div className="glass-card overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5 text-left text-xs uppercase tracking-wider text-slate-500">
                    <th className="p-4">Order</th>
                    <th className="p-4">Client</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
                      <td className="p-4 font-medium text-violet-400">{order.id}</td>
                      <td className="p-4 text-white">{order.client}</td>
                      <td className="p-4 text-white">{order.amount}</td>
                      <td className="p-4">
                        <span className={`rounded-full px-2 py-0.5 text-xs ${
                          order.status === "Active" ? "bg-violet-500/10 text-violet-400" :
                          order.status === "Completed" ? "bg-emerald-500/10 text-emerald-400" :
                          "bg-amber-500/10 text-amber-400"
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">Revenue Overview</h2>
            <div className="glass-card p-6">
              <div className="flex h-48 items-end justify-between gap-2">
                {[65, 45, 78, 52, 89, 72, 95, 68, 82, 91, 76, 88].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-violet-500/80 to-violet-500/20" style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="mt-4 flex justify-between text-xs text-slate-500">
                <span>Jan</span><span>Jun</span><span>Dec</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
