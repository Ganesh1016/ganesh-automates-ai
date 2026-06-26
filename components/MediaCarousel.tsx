"use client";

import { useState } from "react";
import { MediaLightbox } from "./MediaLightBox";
import Image from "next/image";

// ─── Types ───────────────────────────────────────────────

export interface MediaItem {
  id: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  alt?: string;
}

interface MediaCarouselProps {
  items: MediaItem[];
}

// ─── Component ───────────────────────────────────────────

export function MediaCarousel({ items }: MediaCarouselProps) {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);

  return (
    <>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-xl z-50">
        <button
          onClick={() => {
            setOpen(true);
            setIdx(0);
          }}
          className="relative block w-full overflow-hidden rounded-xl border border-white/10 bg-black/40"
        >
          {/* lead slide */}
          {items[0]?.type === "image" ? (
            <Image
              src={items[0].src}
              alt=""
              className="h-105 w-full object-cover"
            />
          ) : (
            <video
              src={items[0].src}
              poster={items[0].poster}
              className="h-105 w-full object-cover"
            />
          )}
          {/* overlay CTA */}
          <div className="absolute inset-0 grid place-items-center bg-black/0 transition hover:bg-black/25">
            <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1 text-sm text-white/80">
              Click to view
            </span>
          </div>
        </button>

        {/* thumbnails */}
        <div className="mt-3 grid grid-cols-5 gap-2">
          {items.slice(0, 5).map((m: MediaItem, i: number) => (
            <button
              key={m.id}
              onClick={() => {
                setOpen(true);
                setIdx(i);
              }}
              className="overflow-hidden rounded-lg border border-white/10 bg-white/5"
            >
              {m.type === "image" ? (
                <Image
                  src={m.src}
                  alt=""
                  className="h-16 w-full object-cover"
                />
              ) : (
                <video
                  src={m.src}
                  poster={m.poster}
                  className="h-16 w-full object-cover"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <MediaLightbox
        items={items}
        startIndex={idx}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
