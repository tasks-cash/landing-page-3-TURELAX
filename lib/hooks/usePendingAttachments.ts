"use client";

import { useCallback, useState } from "react";

export type PendingAttachment = {
  localId: string;
  name: string;
  size: number;
  kind: "image" | "file";
  ext: string;
  /** Local object URL used to preview images before sending. */
  previewUrl?: string;
  /** Server-side attachment id — set once the upload finished. */
  uploadId?: string;
  uploading: boolean;
};

const IMAGE_RE = /\.(jpe?g|png|webp)$/i;

/**
 * Manages the pre-send attachment flow shared by the admin chat workspace and
 * the client message composer: local preview → upload to
 * `/api/messages/attachments` → server attachment ids ready to send.
 */
export function usePendingAttachments(
  conversationId: string | null,
  onError?: (message: string) => void
) {
  const [pending, setPending] = useState<PendingAttachment[]>([]);

  const remove = useCallback((localId: string) => {
    setPending((prev) => {
      const target = prev.find((p) => p.localId === localId);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.localId !== localId);
    });
  }, []);

  const clear = useCallback(() => {
    setPending((prev) => {
      for (const p of prev) if (p.previewUrl) URL.revokeObjectURL(p.previewUrl);
      return [];
    });
  }, []);

  const addFiles = useCallback(
    async (files: File[]) => {
      if (!conversationId) return;
      for (const file of files) {
        const localId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        const ext = (file.name.split(".").pop() || "").toLowerCase();
        const kind: "image" | "file" = IMAGE_RE.test(file.name) ? "image" : "file";
        const previewUrl = kind === "image" ? URL.createObjectURL(file) : undefined;
        setPending((prev) => [
          ...prev,
          { localId, name: file.name, size: file.size, kind, ext, previewUrl, uploading: true },
        ]);
        try {
          const fd = new FormData();
          fd.append("file", file);
          fd.append("conversationId", conversationId);
          const res = await fetch("/api/messages/attachments", {
            method: "POST",
            credentials: "include",
            body: fd,
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || "Upload failed");
          setPending((prev) =>
            prev.map((p) =>
              p.localId === localId
                ? { ...p, uploadId: (data.attachment?.id as string) || undefined, uploading: false }
                : p
            )
          );
        } catch (e) {
          setPending((prev) => {
            const target = prev.find((p) => p.localId === localId);
            if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
            return prev.filter((p) => p.localId !== localId);
          });
          onError?.(e instanceof Error ? e.message : "Upload failed");
        }
      }
    },
    [conversationId, onError]
  );

  const ids = pending.filter((p) => p.uploadId).map((p) => p.uploadId as string);
  const uploading = pending.some((p) => p.uploading);

  return { pending, addFiles, remove, clear, ids, uploading };
}