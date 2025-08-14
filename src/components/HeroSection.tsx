import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <BackgroundTexture />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pt-28 pb-16 text-center md:pt-36">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/70 backdrop-blur"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Full‑Stack Dev • AI Engineer • Automation Architect
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mx-auto bg-gradient-to-b from-white to-white/80 bg-clip-text 
text-4xl font-extrabold leading-[1.22] pb-[0.1em] text-transparent
text-pretty break-words sm:text-5xl md:text-6xl"
        >
          I build <Accent>AI‑powered tools</Accent>, scalable MVPs, and
          <Accent> smart workflows</Accent> for fast‑moving teams.
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 max-w-3xl text-balance text-base text-white/70 md:text-lg"
        >
          I’ve led end‑to‑end builds like an AI marketing platform and live
          preview deploy engine, reducing content turnaround from days to
          minutes and cutting delivery cycles from weeks to days. Let’s turn
          specs into shipped software.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 md:flex-row md:gap-4"
        >
          <Link to="/projects" className="w-full ">
            <Button className="h-11 w-full  rounded-2xl px-5 text-base shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
              See Projects
            </Button>
          </Link>
          <Link to="/services" className="w-full ">
            <Button
              variant="secondary"
              className="h-11 w-full md:w-auto rounded-2xl bg-white/5 px-5 text-base text-white hover:bg-white/10"
            >
              Explore Services
            </Button>
          </Link>
          <a
            href="https://calendly.com/ganeshgajelly-dev/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full  group"
          >
            <Button className="h-11 w-full rounded-2xl bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 px-5 text-base text-white shadow-lg shadow-blue-500/20 transition-[filter,transform] hover:brightness-110 active:scale-[0.99]">
              Book a 30‑min Call
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </a>
        </motion.div>

        {/* Tech strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {[
            "React & Node.js",
            "FastAPI & MongoDB",
            "OpenAI & LangChain",
            "AWS & Vercel",
          ].map((t) => (
            <span
              key={t}
              className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/70 ring-1 ring-white/10"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Accent({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative text-transparent break-words [text-shadow:0_0_24px_rgba(56,189,248,0.25)]">
      <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 bg-clip-text">
        {children}
      </span>
    </span>
  );
}

function Dot() {
  return (
    <span className="mx-1 h-1 w-1 rounded-full bg-white/30 align-middle" />
  );
}

/**
 * Layered, performant background inspired by Koyeb
 * (1) Deep navy base
 * (2) Angled beams via conic gradients
 * (3) Subtle animated grid
 * (4) Grain overlay for texture
 * (5) Soft radial glows
 */
function BackgroundTexture() {
  return (
    <div aria-hidden className="absolute inset-0 -z-0">
      {/* Base */}
      <div className="absolute inset-0 bg-[#050816]" />

      {/* Beams / ribbons */}
      <div className="absolute inset-0 opacity-[0.55] [background:conic-gradient(from_200deg_at_50%_50%,rgba(59,130,246,0.07)_0deg,transparent_120deg,transparent_240deg,rgba(99,102,241,0.07)_360deg)]" />

      {/* Radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(1000px_600px_at_50%_-10%,rgba(56,189,248,0.15),transparent_60%),radial-gradient(600px_480px_at_80%_20%,rgba(99,102,241,0.18),transparent_60%),radial-gradient(700px_520px_at_20%_30%,rgba(29,78,216,0.18),transparent_60%)]" />

      {/* Animated grid */}
      <div className="absolute inset-0 opacity-[0.12] [mask-image:radial-gradient(70%_50%_at_50%_40%,black,transparent)]">
        <Grid />
      </div>
    </div>
  );
}

function Grid() {
  return (
    <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="p" width="32" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M 32 0 L 0 0 0 32"
            fill="none"
            stroke="white"
            strokeOpacity="30"
            strokeWidth="0.9"
          />
        </pattern>
        <mask id="fade">
          <rect x="0" y="0" width="100%" height="100%" fill="url(#g)" />
          <radialGradient id="g">
            <stop offset="80%" stopColor="white" />
            <stop offset="100%" stopColor="black" />
          </radialGradient>
        </mask>
      </defs>

      {/* Slow parallax pan */}
      <motion.rect
        initial={{ x: 0, y: 0 }}
        animate={{ x: -64, y: -32 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        width="200%"
        height="200%"
        fill="url(#p)"
        mask="url(#fade)"
      />
    </svg>
  );
}
