import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { BackgroundBeamsDemo } from "./BackgroundBeams";

export const HeroSection: React.FC = () => {
  return (
    <section
      className="
        relative min-h-[80vh] md:min-h-screen flex items-center justify-center
        bg-[#070D1A] text-foreground overflow-hidden
      "
    >
      {/* Subtle animated beams */}
      <div className="absolute inset-0 opacity-60 pointer-events-none">
        <BackgroundBeamsDemo />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
                          text-xs font-medium mb-8
                          bg-white/5 border border-white/10 text-muted-foreground"
          >
            <Zap size={14} className="text-sky-400" />
            Full Stack Dev · AI Engineer · Automation Architect
          </div>

          {/* Headline */}
          <h1 className="text-[40px] md:text-[64px] font-extrabold leading-[1.1] mb-6 tracking-tight">
            I build{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-blue-600 drop-shadow-[0_0_12px_rgba(56,189,248,0.35)]">
              AI-powered tools
            </span>
            , <span className="text-sky-400">scalable MVPs</span>, and{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-blue-600 drop-shadow-[0_0_12px_rgba(56,189,248,0.35)]">
              smart workflows
            </span>{" "}
            for fast-moving teams.
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Helping startups and enterprises automate, optimize, and scale using
            AI and clean code. From concept to deployment in days, not months.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button asChild size="lg" className="group">
              <Link to="/projects">
                <Code size={18} />
                View Projects
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </Button>

            <Button asChild variant="outline" size="lg">
              <Link to="/services">Explore Services</Link>
            </Button>

            <Button asChild variant="cta" size="lg">
              <a
                href="https://calendly.com/ganeshgajelly-dev/30min"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a Call
              </a>
            </Button>
          </div>

          {/* Tech row */}
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              React & Node.js
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              FastAPI & MongoDB
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              OpenAI & LangChain
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              AWS & Vercel
            </span>
          </div>
        </div>
      </div>

      {/* Soft top/bottom fades */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/30 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />
    </section>
  );
};
