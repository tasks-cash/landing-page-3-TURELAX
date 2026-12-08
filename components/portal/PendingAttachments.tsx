"use client";

import { FileText, ImageIcon, Loader2, X } from "lucide-react";
import type { PendingAttachment } from "@/lib/hooks/usePendingAttachments";
import { formatBytes } from "./MessageAttachments";

/**
 * Pre-send attachment preview strip: image thumbnails and file chips with a
 * remove button, plus a spinner while an upload is still running.
 */
export default function PendingAttachments({
  items,
  onRemove,
}: {
  items: PendingAttachment[];
  onRemove: (localId: string) => void;
}) {
  if (!items.length) return null;
  return (
    <div className="mb-2.5 flex flex-wrap gap-2">
      {items.map((item) => (
        <div
          key={item.localId}
          className="relative flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] px-2.5 py-2"
          title={item.name}
        >
          {item.kind === "image" && item.previewUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={item.previewUrl} alt={item.name} className="h-12 w-12 rounded-lg object-cover" />
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] text-slate-300">
              <FileText className="h-4 w-4" />
            </span>
          )}
          <span className="min-w-0 pr-4">
            <span className="block max-w-[160px] truncate text-[11px] font-semibold text-white">{item.name}</span>
            <span className="mt-0.5 flex items-center gap-1 text-[9px] text-slate-500">
              {item.uploading ? (
                <>
                  <Loader2 className="h-2.5 w-2.5 animate-spin" /> Uploading…
                </>
              ) : (
                <>
                  {item.kind === "image" ? <ImageIcon className="h-2.5 w-2.5" /> : <FileText className="h-2.5 w-2.5" />}
                  {(item.ext || "file").toUpperCase()} · {formatBytes(item.size)}
                </>
              )}
            </span>
          </span>
          <button
            type="button"
            onClick={() => onRemove(item.localId)}
            className="absolute right-1 top-1 rounded-md p-1 text-slate-500 transition hover:bg-white/[0.08] hover:text-white"
            aria-label={`Remove ${item.name}`}
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      ))}
    </div>
  );
}