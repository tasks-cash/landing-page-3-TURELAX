"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Images, ZoomIn } from "lucide-react";

export type ScreenshotItem = {
  src: string;
  label: string;
};

type ScreenshotGalleryProps = {
  screenshots: ScreenshotItem[];
  title: string;
  fallback: string;
  className?: string;
};

type PremiumImageProps = {
  src: string;
  alt: string;
  fallback: string;
  className?: string;
  loading?: "lazy" | "eager";
};

export function PremiumImage({ src, alt, fallback, className = "", loading = "lazy" }: PremiumImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src || fallback);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setCurrentSrc(src || fallback);
    setLoaded(false);
    setErrored(false);
  }, [src, fallback]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && !errored && (
        <div className="absolute inset-0 z-[1] animate-pulse bg-gradient-to-br from-white/[0.04] to-white/[0.08]" />
      )}
      <Image
        src={currentSrc}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className={`object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (!errored && currentSrc !== fallback) {
            setErrored(true);
            setCurrentSrc(fallback);
            setLoaded(false);
          }
        }}
        priority={loading === "eager"}
      />
    </div>
  );
}

export function ScreenshotGalleryModal({
  open,
  onClose,
  screenshots,
  title,
  fallback,
  initialIndex = 0,
}: {
  open: boolean;
  onClose: () => void;
  screenshots: ScreenshotItem[];
  title: string;
  fallback: string;
  initialIndex?: number;
}) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    if (open) setIndex(initialIndex);
  }, [open, initialIndex]);

  const prev = useCallback(() => {
    setIndex((i) => (i === 0 ? screenshots.length - 1 : i - 1));
  }, [screenshots.length]);

  const next = useCallback(() => {
    setIndex((i) => (i === screenshots.length - 1 ? 0 : i + 1));
  }, [screenshots.length]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, prev, next]);

  const current = screenshots[index];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[min(96vw,1600px)] overflow-hidden rounded-2xl border border-white/10 bg-[#131A2B]/95 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-violet-400/80">Screenshots</p>
                <p className="text-sm font-medium text-white">{title}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/10 p-2 text-slate-400 transition hover:text-white"
                aria-label="Close gallery"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] bg-black/40">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current?.src}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <PremiumImage
                    src={current?.src ?? fallback}
                    alt={current?.label ?? title}
                    fallback={fallback}
                    className="h-full w-full"
                    loading="eager"
                  />
                </motion.div>
              </AnimatePresence>

              {screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/50 p-2 text-white backdrop-blur-md transition hover:bg-black/70"
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/50 p-2 text-white backdrop-blur-md transition hover:bg-black/70"
                    aria-label="Next screenshot"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/50 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                {current?.label} · {index + 1} / {screenshots.length}
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto p-4 scrollbar-none">
              {screenshots.map((shot, i) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`relative h-16 w-28 shrink-0 overflow-hidden rounded-lg border transition ${
                    i === index ? "border-violet-400/50 ring-2 ring-violet-400/20" : "border-white/10 opacity-70 hover:opacity-100"
                  }`}
                >
                  <PremiumImage src={shot.src} alt={shot.label} fallback={fallback} className="h-full w-full" />
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ScreenshotGalleryStrip({
  screenshots,
  title,
  fallback,
}: ScreenshotGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!screenshots.length) return null;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {screenshots.map((shot, i) => (
          <button
            key={shot.src}
            type="button"
            onClick={() => {
              setLightboxIndex(i);
              setLightboxOpen(true);
            }}
            className="group relative overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02] text-left transition hover:border-violet-500/25"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <PremiumImage
                src={shot.src}
                alt={shot.label}
                fallback={fallback}
                className="h-full w-full transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-between px-3 py-2.5">
              <span className="text-xs font-medium text-slate-400">{shot.label}</span>
              <ZoomIn className="h-3.5 w-3.5 text-slate-600 transition group-hover:text-violet-400" />
            </div>
          </button>
        ))}
      </div>

      <ScreenshotGalleryModal
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        screenshots={screenshots}
        title={title}
        fallback={fallback}
        initialIndex={lightboxIndex}
      />
    </>
  );
}

export function ViewScreenshotsButton({
  screenshots,
  title,
  fallback,
  className = "",
  label = "View Screenshots",
}: ScreenshotGalleryProps & { className?: string; label?: string }) {
  const [open, setOpen] = useState(false);

  if (!screenshots.length) return null;

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
        }}
        className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition hover:border-violet-400/30 hover:text-violet-200 ${className}`}
      >
        <Images className="h-3.5 w-3.5" />
        {label}
      </button>
      <ScreenshotGalleryModal
        open={open}
        onClose={() => setOpen(false)}
        screenshots={screenshots}
        title={title}
        fallback={fallback}
      />
    </>
  );
}
