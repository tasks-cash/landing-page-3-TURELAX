"use client";

import { motion } from "framer-motion";
import { Package, ArrowRight } from "lucide-react";
import StatusBadge from "./StatusBadge";
import Button from "./Button";
import { formatCurrency, type DemoOrder } from "@/lib/data/portal-demo";

type OrderCardProps = {
  order: DemoOrder;
  href: string;
  index?: number;
};

export default function OrderCard({ order, href, index = 0 }: OrderCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.4) }}
      className="group flex flex-col gap-4 rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/25 sm:flex-row sm:items-center"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-400">
        <Package className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-semibold text-white">{order.service}</p>
          <StatusBadge status={order.status} />
        </div>
        <p className="mt-1 text-xs text-slate-500">
          {order.id.toUpperCase()} · {order.pkg} package · {order.date}
        </p>
      </div>
      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-1.5">
        <p className="text-base font-bold text-white">{formatCurrency(order.amount)}</p>
        <Button href={href} size="sm" variant="outline" icon={<ArrowRight className="h-3.5 w-3.5" />}>
          View Order
        </Button>
      </div>
    </motion.div>
  );
}
