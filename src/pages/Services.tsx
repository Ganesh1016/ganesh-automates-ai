import React from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Check,
  Bot,
  Wand2,
  Workflow,
  Database,
  PlugZap,
  Settings2,
  Gauge,
  Rocket,
  PanelsTopLeft,
  ArrowRight,
  Ship,
  Globe,
} from "lucide-react";
import { Link } from "react-router-dom";

type ServiceCategory = {
  title: string;
  description: string;
  icon: React.ElementType;
  services: string[];
};

const categories: ServiceCategory[] = [
  {
    title: "AI & Automation",
    description:
      "Cut manual ops with reliable AI agents and pipelines you can audit.",
    icon: Bot,
    services: [
      "Design AI workflows (tool use, retrieval, H/ITL review)",
      "Content repurposing & multi‑channel publishing",
      "LLM data extraction, summarization, and routing",
      "Internal assistants for support, and ops",
      "Guardrails, policies, and approval queues",
    ],
  },
  {
    title: "Product Development",
    description:
      "Ship production‑ready apps that are easy to evolve, not just demo.",
    icon: Rocket,
    services: [
      "SaaS MVPs (auth, billing, multi‑tenant dashboards)",
      "Analytics & admin panels your team will actually use",
      "File ingestion + semantic / vector search ",
      "RBAC, orgs/spaces, and permissions models",
    ],
  },
  {
    title: "Integrations & APIs",
    description:
      "Move data between systems with idempotency and retries baked in.",
    icon: PlugZap,
    services: [
      "Stripe, Notion, HubSpot, Slack & custom OAuth apps",
      "Webhook design and event pipelines",
      "Custom REST/GraphQL APIs with versioning",
      "Background workers, queues, and dead‑letter flows",
    ],
  },
  {
    title: "Data & Infra",
    description: "Foundations that stay stable as features and traffic grow.",
    icon: Database,
    services: [
      "Postgres/Mongo schema design & indexing strategy",
      "Vector DB setup and retrieval tuning",
      "Caching layers (Redis), rate limits, and quotas",
      "CI/CD, environments, rollbacks, and blue‑green",
      "Observability: logs, metrics, traces, and alerts",
    ],
  },
  // {
  //   title: "Consulting & Architecture",
  //   description:
  //     "Decide what to build now, what to defer, and why, backed by diagrams.",
  //   icon: Settings2,
  //   services: [
  //     "AI adoption strategy and feasibility mapping",
  //     "System architecture reviews",
  //     "Security, privacy, and data‑handling patterns",
  //   ],
  // },
  {
    title: "UX & Developer Experience",
    description: "Interfaces that feel fast; codebases that stay friendly.",
    icon: PanelsTopLeft,
    services: [
      "Design systems & accessible component libraries",
      "Micro‑interactions and motion that guide attention",
      "Docs, CLIs, and project scaffolds",
      "Local dev speedups and hot‑reload happiness",
    ],
  },
  {
    title: "Website Development",
    description:
      "Modern, fast websites that are easy to update and built to grow with your business.",
    icon: Globe, // pick an icon that matches your style set
    services: [
      "Responsive, mobile-friendly designs",
      "Landing pages that convert visitors into leads",
      "Multi-page business websites",
      "Blog and content management setup",
      "SEO-friendly structure and metadata",
      "Integration with contact forms, chat, and CRM",
      "Hosting, domains, and performance optimization",
      "Ongoing maintenance and content updates",
    ],
  },
];
const tools = [
  "OpenAI / OpenAI SDK",
  "Claude",
  "Langchain / Langflow / Langgraph",
  "React / Node.js",
  "FastAPI / Python",
  "TypeScript",
  "Postgres / MongoDB",
  "Redis / Queues",
  "Vector DBs",
  "Vercel / AWS",
  "Cloudflare",
  "Docker / CI/CD",
  "Stripe/Razorpay",
];

export default function Services() {
  return (
    <Layout>
      <section className="relative pt-24 pb-16 px-6">
        <BackgroundTexture />

        <div className="relative z-10 container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Ship Products <span className="text-primary">Fast</span>, Ship
              Them Right
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From AI automation to full-stack apps and integrations — I turn
              ideas into working software quickly and keep iteration easy.
            </p>

            {/* Light social proof chips (grounded) */}
            <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs text-white/60">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                Built for startups & solo founders
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                Async-first, transparent delivery
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                Quality Hype
              </span>
            </div>
          </div>

          {/* Service Categories */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {categories.map((cat) => (
              <div
                key={cat.title}
                className="relative gradient-card rounded-2xl border border-border p-7 transition-transform duration-300 hover:scale-[1.02] backdrop-blur-xl"
              >
                <div className="mb-5 inline-flex items-center gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                    <cat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">{cat.title}</h3>
                </div>

                <p className="text-sm text-muted-foreground mb-5">
                  {cat.description}
                </p>

                <ul className="space-y-3">
                  {cat.services.map((s) => (
                    <li key={s} className="flex items-start gap-3">
                      <Check className="h-4 w-4 mt-1 text-primary flex-shrink-0" />
                      <span className="text-sm">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* How I Work */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                How I Work
              </h2>
              <p className="text-lg text-muted-foreground">
                Clear scope, fast delivery, and frequent feedback.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Discovery",
                  desc: "We align on goals, constraints, and success criteria. One focused call.",
                  icon: Gauge,
                },
                {
                  step: "02",
                  title: "Plan",
                  desc: "A short, practical roadmap with milestones and risk notes.",
                  icon: Workflow,
                },
                {
                  step: "03",
                  title: "Build",
                  desc: "Async-first delivery with visible progress and rapid iterations.",
                  icon: Wand2,
                },
                {
                  step: "04",
                  title: "Ship",
                  desc: "Deploy, document, handoff. I’m around to support and refine.",
                  icon: Ship,
                },
              ].map((p) => (
                <div
                  key={p.step}
                  className="relative text-center gradient-card rounded-2xl border border-border p-6"
                >
                  <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 border border-primary/20">
                    <p.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-sm text-white/60">{p.step}</div>
                  <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Common Tools (compact) */}
          <div className="gradient-card rounded-2xl border border-border p-6 mb-16">
            <h3 className="text-2xl font-bold text-center mb-5">
              Common Tools I Work With
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {tools.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center p-8 gradient-card rounded-2xl border border-border backdrop-blur-xl">
            <h3 className="text-3xl font-bold mb-4">
              Let’s talk through your idea
            </h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              We’ll map the shortest path to something real and useful.
            </p>
            <Link to="/contact">
              <Button variant="primary" size="lg">
                Start a Conversation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

/* Local background texture to match the rest of the site */
function BackgroundTexture() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[#050816]" />
      <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_80%_10%,rgba(56,189,248,0.16),transparent_60%),radial-gradient(700px_520px_at_20%_30%,rgba(99,102,241,0.18),transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.12] [mask-image:radial-gradient(70%_50%_at_50%_40%,black,transparent)] bg-[linear-gradient(to_right,rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.07)_1px,transparent_1px)] bg-[size:32px_32px]" />
    </div>
  );
}
