"use client";

import { useState } from "react";
import {
  Download,
  File as FileIcon,
  FileArchive,
  FileImage,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Presentation,
  X,
} from "lucide-react";
import Modal from "./Modal";
import Button from "./Button";

export type MessageAttachmentData = {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  kind: "image" | "file";
  ext: string;
  url: string;
};

export function formatBytes(size: number): string {
  if (!size) return "0 KB";
  if (size >= 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(size / 1024))} KB`;
}

function fileIcon(ext: string) {
  switch (ext) {
    case "pdf":
    case "doc":
    case "docx":
    case "txt":
      return <FileText className="h-4 w-4" />;
    case "xls":
    case "xlsx":
    case "csv":
      return <FileSpreadsheet className="h-4 w-4" />;
    case "ppt":
    case "pptx":
      return <Presentation className="h-4 w-4" />;
    case "zip":
      return <FileArchive className="h-4 w-4" />;
    case "psd":
    case "ai":
    case "fig":
      return <FileImage className="h-4 w-4" />;
    default:
      return <FileIcon className="h-4 w-4" />;
  }
}

/**
 * Renders the images/files attached to a chat message:
 * image thumbnails with a click-to-zoom lightbox and download button,
 * file rows with name/type/size and download, and an inline PDF preview.
 */
export default function MessageAttachments({ attachments }: { attachments: MessageAttachmentData[] }) {
  const [lightbox, setLightbox] = useState<MessageAttachmentData | null>(null);

  if (!attachments?.length) return null;

  const images = attachments.filter((a) => a.kind === "image");
  const files = attachments.filter((a) => a.kind !== "image");

  return (
    <div className="mt-2 space-y-2">
      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {images.map((img) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setLightbox(img)}
              className="group relative overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.03]"
              title={`${img.name} — click to enlarge`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.url}
                alt={img.name}
                loading="lazy"
                className="h-28 w-full object-cover transition group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-1 right-1 flex items-center gap-1 rounded-md bg-black/60 px-1.5 py-0.5 text-[9px] font-semibold text-white opacity-0 transition group-hover:opacity-100">
                <ImageIcon className="h-2.5 w-2.5" /> {formatBytes(img.size)}
              </span>
            </button>
          ))}
        </div>
      )}

      {files.map((file) => (
        <div key={file.id} className="space-y-2">
          <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-slate-300">
              {fileIcon(file.ext)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-semibold text-white">{file.name}</span>
              <span className="mt-0.5 block text-[10px] text-slate-500">
                {(file.ext || "file").toUpperCase()} · {formatBytes(file.size)}
              </span>
            </span>
            <a
              href={`${file.url}?download=1`}
              download={file.name}
              className="flex items-center gap-1 rounded-lg border border-white/[0.1] px-2.5 py-1.5 text-[10px] font-semibold text-slate-300 transition hover:border-violet-500/40 hover:text-white"
              title="Download file"
            >
              <Download className="h-3 w-3" /> Download
            </a>
          </div>
          {file.ext === "pdf" && (
            <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02]">
              <iframe
                src={file.url}
                title={`Preview of ${file.name}`}
                className="h-64 w-full"
                loading="lazy"
              />
            </div>
          )}
        </div>
      ))}

      {lightbox && (
        <Modal
          open
          onClose={() => setLightbox(null)}
          title={lightbox.name}
          description={`${(lightbox.ext || "image").toUpperCase()} · ${formatBytes(lightbox.size)}`}
          size="lg"
          footer={
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" onClick={() => setLightbox(null)}>Close</Button>
              <a
                href={`${lightbox.url}?download=1`}
                download={lightbox.name}
                className="inline-flex"
              >
                <Button variant="primary" icon={<Download className="h-3.5 w-3.5" />}>Download</Button>
              </a>
            </div>
          }
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lightbox.url} alt={lightbox.name} className="mx-auto max-h-[65vh] w-auto rounded-xl" />
        </Modal>
      )}
    </div>
  );
}