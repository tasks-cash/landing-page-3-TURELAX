"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export type PremiumDialogSize = "sm" | "md" | "lg" | "xl" | "full" | "form-sm" | "form-md" | "form-lg";
export type PremiumDialogVariant = "modal" | "drawer-right" | "drawer-bottom";

const sizes: Record<PremiumDialogSize, string> = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-[min(96vw,1200px)]",
  /** Form modals: exact widths per admin form specs. */
  "form-sm": "max-w-[600px]",
  "form-md": "max-w-[680px]",
  "form-lg": "max-w-[820px]",
};

const panelMotion = {
  modal: {
    initial: { opacity: 0, scale: 0.92, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.94, y: 12 },
  },
  "drawer-right": {
    initial: { opacity: 0, x: "100%" },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: "100%" },
  },
  "drawer-bottom": {
    initial: { opacity: 0, y: "100%" },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: "100%" },
  },
};

type PremiumDialogProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  header?: ReactNode;
  size?: PremiumDialogSize;
  variant?: PremiumDialogVariant;
  hideClose?: boolean;
  className?: string;
  contentClassName?: string;
};

export default function PremiumDialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  header,
  size = "md",
  variant = "modal",
  hideClose = false,
  className = "",
  contentClassName = "",
}: PremiumDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const motionProps = panelMotion[variant];

  // Render through a portal on <body>: escapes any stacking context created
  // by page containers (transform / backdrop-filter / opacity), so `fixed`
  // positioning and z-index behave relative to the viewport everywhere.
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [open, onClose]);

  const isDrawer = variant !== "modal";

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className={`lux-dialog-root fixed inset-0 z-[120] flex ${isDrawer ? (variant === "drawer-right" ? "justify-end" : "items-end") : "items-center justify-center"} p-4 sm:p-6`}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? "lux-dialog-title" : undefined}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="lux-dialog-backdrop absolute inset-0"
          />
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            initial={motionProps.initial}
            animate={motionProps.animate}
            exit={motionProps.exit}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className={`lux-dialog-panel relative flex max-h-[min(92vh,900px)] w-full flex-col outline-none ${isDrawer && variant === "drawer-right" ? "h-full max-h-none rounded-none sm:max-w-md sm:rounded-l-[24px]" : ""} ${isDrawer && variant === "drawer-bottom" ? "rounded-t-[24px]" : ""} ${!isDrawer ? sizes[size] : ""} ${className}`}
          >
            <div className="lux-dialog-border" aria-hidden="true" />
            {(title || header || !hideClose) && (
              <div className="lux-dialog-header">
                {header ?? (
                  <div className="min-w-0 flex-1 pr-4">
                    {title && (
                      <h2 id="lux-dialog-title" className="lux-dialog-title">
                        {title}
                      </h2>
                    )}
                    {description && <p className="lux-dialog-desc">{description}</p>}
                  </div>
                )}
                {!hideClose && (
                  <button type="button" onClick={onClose} className="lux-dialog-close" aria-label="Close">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}
            <div className={`lux-dialog-body flex-1 overflow-y-auto ${contentClassName}`}>{children}</div>
            {footer && <div className="lux-dialog-footer">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
