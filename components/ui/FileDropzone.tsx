"use client";

import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, FileText, Image, FileArchive, X, Loader2 } from "lucide-react";

type QueuedFile = {
  id: string;
  file: File;
  progress: number;
  status: "pending" | "uploading" | "done" | "error";
};

type FileDropzoneProps = {
  onUpload: (files: File[]) => Promise<void>;
  accept?: string;
  maxSizeMb?: number;
  multiple?: boolean;
  className?: string;
};

function fileIcon(type: string) {
  if (type.startsWith("image/")) return <Image className="h-4 w-4 text-violet-400" />;
  if (type.includes("zip") || type.includes("archive")) return <FileArchive className="h-4 w-4 text-amber-400" />;
  return <FileText className="h-4 w-4 text-violet-400" />;
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function FileDropzone({
  onUpload,
  accept,
  maxSizeMb = 10,
  multiple = true,
  className = "",
}: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [queue, setQueue] = useState<QueuedFile[]>([]);
  const [uploading, setUploading] = useState(false);

  const addFiles = useCallback(
    (files: FileList | null) => {
      if (!files?.length) return;
      const maxBytes = maxSizeMb * 1024 * 1024;
      const next: QueuedFile[] = [];
      for (const file of Array.from(files)) {
        if (file.size > maxBytes) continue;
        next.push({
          id: `${file.name}-${file.size}-${Date.now()}`,
          file,
          progress: 0,
          status: "pending",
        });
      }
      setQueue((prev) => [...prev, ...next]);
    },
    [maxSizeMb]
  );

  const removeFile = (id: string) => setQueue((prev) => prev.filter((f) => f.id !== id));

  async function handleUpload() {
    if (!queue.length || uploading) return;
    setUploading(true);
    const pending = queue.filter((q) => q.status === "pending");
    for (const item of pending) {
      setQueue((prev) =>
        prev.map((q) => (q.id === item.id ? { ...q, status: "uploading", progress: 30 } : q))
      );
      try {
        await onUpload([item.file]);
        setQueue((prev) =>
          prev.map((q) => (q.id === item.id ? { ...q, status: "done", progress: 100 } : q))
        );
      } catch {
        setQueue((prev) =>
          prev.map((q) => (q.id === item.id ? { ...q, status: "error", progress: 0 } : q))
        );
      }
    }
    setUploading(false);
    window.setTimeout(() => setQueue((prev) => prev.filter((q) => q.status !== "done")), 2000);
  }

  return (
    <div className={className}>
      <div
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={`group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-all duration-300 ${
          dragging
            ? "border-violet-400/60 bg-violet-500/[0.08] scale-[1.01]"
            : "border-white/10 bg-white/[0.02] hover:border-violet-500/40 hover:bg-violet-500/[0.04]"
        }`}
      >
        <motion.div
          animate={dragging ? { scale: 1.1, y: -4 } : { scale: 1, y: 0 }}
          className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-500/25 bg-violet-500/10 text-violet-400 shadow-[0_0_30px_rgba(124,58,237,0.12)]"
        >
          <UploadCloud className="h-6 w-6" />
        </motion.div>
        <p className="mt-4 text-sm font-semibold text-white">
          Drag & drop files or <span className="text-violet-400 underline decoration-violet-500/40">browse</span>
        </p>
        <p className="mt-1.5 text-xs text-slate-500">Max {maxSizeMb} MB per file</p>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept={accept}
          multiple={multiple}
          onChange={(e) => addFiles(e.target.files)}
        />
      </div>

      <AnimatePresence>
        {queue.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 space-y-2 overflow-hidden"
          >
            {queue.map((item) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3"
              >
                {fileIcon(item.file.type)}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white">{item.file.name}</p>
                  <p className="text-[11px] text-slate-500">{formatSize(item.file.size)}</p>
                  {item.status === "uploading" && (
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full bg-gradient-to-r from-violet-500 to-blue-600"
                        initial={{ width: "0%" }}
                        animate={{ width: `${item.progress}%` }}
                      />
                    </div>
                  )}
                </div>
                {item.status === "uploading" ? (
                  <Loader2 className="h-4 w-4 animate-spin text-violet-400" />
                ) : item.status !== "done" ? (
                  <button type="button" onClick={() => removeFile(item.id)} className="rounded-lg p-1 text-slate-500 hover:text-white" aria-label="Remove file">
                    <X className="h-4 w-4" />
                  </button>
                ) : null}
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      {queue.some((q) => q.status === "pending") && (
        <button
          type="button"
          onClick={handleUpload}
          disabled={uploading}
          className="btn-primary mt-4 flex w-full items-center justify-center gap-2 disabled:opacity-60"
        >
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Upload {queue.filter((q) => q.status === "pending").length} file(s)
        </button>
      )}
    </div>
  );
}
