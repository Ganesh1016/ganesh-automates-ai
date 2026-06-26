"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

export type MediaItem =
  | { id: string; type: "image"; src: string; alt?: string; caption?: string }
  | {
      id: string;
      type: "video";
      src: string;
      poster?: string;
      caption?: string;
    };

type Props = {
  items: MediaItem[];
  open: boolean;
  startIndex?: number;
  onClose: () => void;
};

export function MediaLightbox({ items, open, startIndex = 0, onClose }: Props) {
  const [index, setIndex] = React.useState(startIndex);
  const total = items.length;
  const active = items[index];

  // Track previous open state to detect transitions
  const prevOpenRef = React.useRef(open);

  // Reset index when opening (avoid setState in effect)
  if (open && !prevOpenRef.current) {
    setIndex(startIndex);
  }
  prevOpenRef.current = open;

  // Scroll lock + hotkeys
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function prevSlide() {
    setIndex((i) => (i - 1 + total) % total);
  }
  function nextSlide() {
    setIndex((i) => (i + 1) % total);
  }

  // ... rest of component unchanged
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-999 bg-black/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* dialog container */}
          <div
            role="dialog"
            aria-modal="true"
            className="absolute inset-0 m-auto flex max-h[92vh] max-w-[92vw] items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* media with rounded corners + spring ease + swipe */}
            <motion.div
              key={active?.id}
              className="relative"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 24 }}
              drag="x"
              dragElastic={0.08}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) nextSlide();
                if (info.offset.x > 80) prevSlide();
              }}
            >
              {active?.type === "image" ? (
                <Image
                  src={active.src}
                  alt={active.alt || ""}
                  className="max-h-[88vh] max-w-[88vw] rounded-xl shadow-2xl"
                  loading="eager"
                />
              ) : (
                <video
                  src={active?.src}
                  poster={active?.poster}
                  controls
                  className="max-h-[88vh] max-w-[88vw] rounded-xl bg-black shadow-2xl"
                />
              )}

              {/* caption + counter */}
              <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
                {active?.caption && (
                  <span className="rounded-lg bg-black/60 px-3 py-1 text-sm text-white/90 backdrop-blur">
                    {active.caption}
                  </span>
                )}
                <span className="rounded-lg bg-black/50 px-2 py-1 text-xs text-white/80 backdrop-blur">
                  {index + 1}/{total}
                </span>
              </div>
            </motion.div>

            {/* controls */}
            {total > 1 && (
              <>
                <button
                  aria-label="Previous"
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 text-black shadow-lg ring-1 ring-black/10 hover:bg-white/90 transition"
                  onClick={prevSlide}
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
                </button>
                <button
                  aria-label="Next"
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 text-black shadow-lg ring-1 ring-black/10 hover:bg-white/90 transition"
                  onClick={nextSlide}
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
                </button>
              </>
            )}

            <button
              aria-label="Close"
              className="absolute top-4 right-4 z-50 rounded-full bg-white p-2 text-black shadow-lg ring-1 ring-black/10 hover:bg-white/90 transition"
              onClick={onClose}
            >
              <X className="h-5 w-5" strokeWidth={2.5} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
