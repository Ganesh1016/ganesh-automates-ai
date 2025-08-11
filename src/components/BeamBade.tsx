// components/visuals/BeamBadge.tsx
import { motion } from "framer-motion";

export function BeamBadge({ logo, label }: { logo?: string; label?: string }) {
  return (
    <div className="relative h-[320px] w-full max-w-[340px] rounded-3xl bg-[#0a0f1e] p-[14px]">
      {/* Card */}
      <div className="relative h-full w-full rounded-2xl bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] border border-white/10 overflow-hidden">
        {/* Glow under edges */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-sky-400/10 shadow-[0_0_60px_rgba(56,189,248,0.25)_inset]" />

        {/* Animated beam around border */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(56,189,248,0)" />
              <stop offset="40%" stopColor="rgba(56,189,248,0.9)" />
              <stop offset="100%" stopColor="rgba(99,102,241,0.0)" />
            </linearGradient>
            <filter id="blur">
              <feGaussianBlur stdDeviation="1.6" />
            </filter>
          </defs>
          {/* Path: rounded rect */}
          <motion.rect
            x="3"
            y="3"
            width="94"
            height="94"
            rx="6"
            ry="6"
            fill="none"
            stroke="url(#g)"
            strokeWidth="1.6"
            pathLength={1}
            strokeDasharray="0.18 0.82" // 18% beam, 82% gap
            initial={{ strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            filter="url(#blur)"
          />
        </svg>

        {/* Center logo */}
        <div className="absolute inset-0 grid place-items-center">
          {logo ? (
            <img
              src={logo}
              alt="project logo"
              className="h-20 w-20 opacity-90"
            />
          ) : (
            <div className="h-20 w-20 rounded-xl bg-white/5" />
          )}
          {label && (
            <p className="absolute bottom-5 text-xs tracking-widest text-white/50">
              {label}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
