"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";

/**
 * TURELAX product gallery — main image, thumbnails, prev/next, fullscreen
 * lightbox with zoom. Touch-friendly on mobile, keyboard on desktop.
 */
export default function ProductGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
  locale?: string;
}) {
  const list = images.length > 0 ? images : ["/images/turelax/hero-main.webp"];
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [zoom, setZoom] = useState(false);
  const touchStart = useRef<number | null>(null);

  const prev = useCallback(() => setIndex((i) => (i - 1 + list.length) % list.length), [list.length]);
  const next = useCallback(() => setIndex((i) => (i + 1) % list.length), [list.length]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, prev, next]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current == null) return;
    const delta = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(delta) > 45) {
      if (delta > 0) prev();
      else next();
    }
    touchStart.current = null;
  };

  return (
    <div>
      <div
        className="tx-media relative aspect-[4/3] cursor-zoom-in select-none md:aspect-[5/4]"
        onClick={() => {
          setLightbox(true);
          setZoom(false);
        }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <img
          src={list[index]}
          alt={`${title} — ${index + 1}/${list.length}`}
          className="tx-img"
        />

        <div className="absolute right-4 bottom-4 flex items-center gap-2">
          <span className="rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-ink">
            {index + 1} / {list.length}
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink">
            <ZoomIn className="h-4 w-4" strokeWidth={1.6} />
          </span>
        </div>

        {list.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-ink transition-transform hover:scale-105"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-ink transition-transform hover:scale-105"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {list.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5 md:grid-cols-6">
          {list.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => setIndex(i)}
              className={`tx-media aspect-square overflow-hidden rounded-sm border transition-all duration-300 ${
                i === index ? "border-ink" : "border-transparent opacity-70 hover:opacity-100"
              }`}
              aria-label={`Image ${i + 1}`}
            >
              <img src={src} alt="" className="tx-img" loading="lazy" />
            </button>
          ))}
        </div>
      )}
      {lightbox && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightbox(false)}
            className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => setZoom((z) => !z)}
            className="absolute top-5 right-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10"
            aria-label="Zoom"
          >
            {zoom ? <ZoomOut className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={prev}
            className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="flex max-h-[85vh] max-w-[92vw] items-center justify-center overflow-auto"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onClick={() => setZoom((z) => !z)}
          >
            <img
              src={list[index]}
              alt={`${title} — ${index + 1}/${list.length}`}
              className={`transition-transform duration-500 ${
                zoom ? "scale-[1.8] cursor-zoom-out" : "cursor-zoom-in"
              }`}
              style={{ maxHeight: "85vh", objectFit: "contain" }}
            />
          </div>

          <button
            type="button"
            onClick={next}
            className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs tracking-[0.18em] text-white/80 uppercase">
            {index + 1} / {list.length} — {title}
          </p>
        </div>
      )}
    </div>
  );
}