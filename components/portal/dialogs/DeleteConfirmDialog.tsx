"use client";

import { AlertTriangle, Trash2 } from "lucide-react";
import PremiumDialog from "./PremiumDialog";
import Button from "../Button";

type DeleteConfirmDialogProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  impact?: string;
  itemName?: string;
  loading?: boolean;
  confirmLabel?: string;
};

export default function DeleteConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = "Delete this item?",
  description = "This action is permanent and cannot be reversed.",
  impact = "Associated data may be removed from your workspace.",
  itemName,
  loading = false,
  confirmLabel = "Delete permanently",
}: DeleteConfirmDialogProps) {
  return (
    <PremiumDialog
      open={open}
      onClose={onClose}
      size="sm"
      title={title}
      description={description}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button variant="danger" size="sm" icon={<Trash2 className="h-3.5 w-3.5" />} onClick={onConfirm} loading={loading}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="flex items-start gap-4 rounded-2xl border border-rose-500/20 bg-gradient-to-br from-rose-500/[0.08] to-transparent p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            {itemName && (
              <p className="text-sm font-semibold text-white">{itemName}</p>
            )}
            <p className="mt-1 text-sm leading-relaxed text-zinc-400">{impact}</p>
          </div>
        </div>
        <p className="text-xs text-zinc-600">Please confirm you understand this cannot be undone.</p>
      </div>
    </PremiumDialog>
  );
}
