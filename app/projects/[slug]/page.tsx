// app/projects/[slug]/page.tsx
"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Calendar, Briefcase, Building2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "@/lib/config";
import { MediaCarousel } from "@/components/MediaCarousel";
import { ThoughtsForm } from "@/components/ThoughtsForm";
import { BeamBadge } from "@/components/BeamBadge";
import type { MediaItem } from "@/utils/projectsData";

// ─── Types ───────────────────────────────────────────────

interface Project {
  slug: string;
  title: string;
  summary: string;
  badge?: string;
  logo?: string;
  year?: string;
  role?: string;
  company?: string;
  stack?: string[];
  media?: MediaItem[];
  problemMd?: string;
  problem?: string;
  solutionMd?: string;
  solution?: string;
  impactMd?: string;
  impact?: string;
}

// ─── Subcomponents (defined at module scope) ───────────

interface ChipProps {
  icon: React.ReactNode;
  children: React.ReactNode;
}

function Chip({ icon, children }: ChipProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/4 px-3 py-1.5 text-xs text-white/80 backdrop-blur-md shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)] hover:shadow-[0_0_32px_rgba(56,189,248,0.18)] transition">
      {icon}
      {children}
    </span>
  );
}

function MetaChips({
  year,
  role,
  company,
}: {
  year?: string;
  role?: string;
  company?: string;
}) {
  return (
    <ul className="flex flex-wrap gap-3 text-sm">
      {year && (
        <li>
          <Chip icon={<Calendar className="h-3.5 w-3.5 text-white/70" />}>
            {year}
          </Chip>
        </li>
      )}
      {role && (
        <li>
          <Chip icon={<Briefcase className="h-3.5 w-3.5 text-white/70" />}>
            {role}
          </Chip>
        </li>
      )}
      {company && (
        <li>
          <Chip icon={<Building2 className="h-3.5 w-3.5 text-white/70" />}>
            {company}
          </Chip>
        </li>
      )}
    </ul>
  );
}

function NarrativeSection({
  id,
  title,
  intro,
  md,
  accent,
  strong = false,
}: {
  id: string;
  title: string;
  intro?: string;
  md?: string;
  accent?: string;
  strong?: boolean;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-xl"
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 bg-linear-to-br ${
          accent || "from-sky-500/10 to-transparent"
        } opacity-70`}
      />

      <div className="relative z-10">
        <h4 className="mb-3 font-semibold text-sky-400">{title}</h4>

        {intro && (
          <p className={strong ? "font-medium text-white" : "text-white/80"}>
            {intro}
          </p>
        )}

        {md && (
          <div className="prose prose-invert prose-sky mt-4 max-w-none">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                ul: (props) => <ul className="list-disc pl-6" {...props} />,
              }}
            >
              {md}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </motion.section>
  );
}

// ─── Main Page Component ─────────────────────────────────

export default function ProjectDetail() {
  const params = useParams();
  const slug = params?.slug as string;

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/projects/${slug}`);
        if (!res.ok) throw new Error("Failed to fetch project");
        const data: Project = await res.json();
        setProject(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchProject();
  }, [slug]);

  if (loading) return <div className="p-10">Loading...</div>;
  if (!project) return <div className="p-10">Not found.</div>;

  return (
    <section className="relative min-h-screen pt-24 pb-20">
      {/* HERO */}
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 md:grid-cols-[340px_1fr]">
        <BeamBadge logo={project.logo} label={project.badge || "PROJECT"} />

        <div className="self-center">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-3 bg-linear-to-b from-white to-white/80 bg-clip-text text-transparent">
            {project.title}
          </h1>
          <p className="text-white/70 text-lg mb-6">{project.summary}</p>

          <MetaChips
            year={project.year}
            role={project.role}
            company={project.company}
          />

          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack?.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* MEDIA */}
      <div className="relative z-10 mx-auto mt-12 max-w-6xl px-6">
        <MediaCarousel items={project.media || []} />
      </div>

      {/* CASE STUDY */}
      <div className="relative z-10 mx-auto mt-12 max-w-6xl px-6 space-y-8">
        <NarrativeSection
          id="problem"
          title="Problem"
          md={project.problemMd || project.problem}
          accent="from-rose-500/15 to-transparent"
        />
        <NarrativeSection
          id="solution"
          title="Solution"
          md={project.solutionMd || project.solution}
          accent="from-sky-500/15 to-transparent"
        />
        <NarrativeSection
          id="impact"
          title="Impact"
          md={project.impactMd || project.impact}
          accent="from-emerald-500/15 to-transparent"
          strong
        />
      </div>

      {/* THOUGHTS */}
      <div className="relative z-10 mx-auto mt-14 max-w-3xl px-6">
        <h3 className="mb-2 text-2xl font-bold">Share your thoughts</h3>
        <p className="mb-4 text-white/70">
          What stood out to you? Any questions or suggestions?
        </p>
        <ThoughtsForm projectSlug={project.slug} />
      </div>
    </section>
  );
}
