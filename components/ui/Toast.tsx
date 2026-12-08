"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from "lucide-react";

export type ToastType = "success" | "error" | "warning" | "info";

export type ToastItem = {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
};

type ToastContextValue = {
  toast: (item: Omit<ToastItem, "id">) => void;
  success: (title: string, message?: string) => void;
  error: (title: string, message?: string) => void;
  warning: (title: string, message?: string) => void;
  info: (title: string, message?: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

const styles: Record<ToastType, { border: string; icon: ReactNode; glow: string }> = {
  success: {
    border: "border-emerald-500/30 bg-emerald-500/10",
    icon: <CheckCircle2 className="h-5 w-5 text-emerald-400" />,
    glow: "shadow-[0_0_30px_rgba(52,211,153,0.15)]",
  },
  error: {
    border: "border-rose-500/30 bg-rose-500/10",
    icon: <AlertCircle className="h-5 w-5 text-rose-400" />,
    glow: "shadow-[0_0_30px_rgba(244,63,94,0.15)]",
  },
  warning: {
    border: "border-amber-500/30 bg-amber-500/10",
    icon: <AlertTriangle className="h-5 w-5 text-amber-400" />,
    glow: "shadow-[0_0_30px_rgba(245,158,11,0.15)]",
  },
  info: {
    border: "border-violet-500/30 bg-violet-500/10",
    icon: <Info className="h-5 w-5 text-violet-400" />,
    glow: "shadow-[0_0_30px_rgba(124,58,237,0.15)]",
  },
};

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (item: Omit<ToastItem, "id">) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const duration = item.duration ?? 4500;
      setItems((prev) => [...prev.slice(-4), { ...item, id }]);
      window.setTimeout(() => dismiss(id), duration);
    },
    [dismiss]
  );

  const value = useMemo<ToastContextValue>(
    () => ({
      toast,
      success: (title, message) => toast({ type: "success", title, message }),
      error: (title, message) => toast({ type: "error", title, message }),
      warning: (title, message) => toast({ type: "warning", title, message }),
      info: (title, message) => toast({ type: "info", title, message }),
    }),
    [toast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed bottom-4 right-4 z-[200] flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0"
        aria-live="polite"
        aria-label="Notifications"
      >
        <AnimatePresence mode="popLayout">
          {items.map((item) => {
            const s = styles[item.type];
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 80, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={`pointer-events-auto flex items-start gap-3 rounded-xl border p-4 backdrop-blur-xl ${s.border} ${s.glow}`}
                role="alert"
              >
                <span className="mt-0.5 shrink-0">{s.icon}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  {item.message && <p className="mt-0.5 text-xs text-slate-400">{item.message}</p>}
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(item.id)}
                  className="shrink-0 rounded-lg p-1 text-slate-500 transition hover:bg-white/5 hover:text-white"
                  aria-label="Dismiss notification"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
