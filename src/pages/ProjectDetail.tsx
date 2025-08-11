// routes/projects/[slug].tsx
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { MediaCarousel } from "@/components/MediaCarousel";
import { MediaLightbox } from "@/components/MediaLightBox";
import { ThoughtsForm } from "@/components/ThoughtsForm";
import { BeamBadge } from "@/components/BeamBade";
import { projects } from "@/utils/projectsData"; // Assuming you have a projects data file

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return <div className="p-10">Not found.</div>;

  return (
    <section className="relative min-h-screen pt-24 pb-20">
      {/* HERO */}
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 md:grid-cols-[340px_1fr]">
        <BeamBadge
          logo={project.logo} // optional png/svg
          label={project.badge || "MULTI-TENANCY"} // e.g., key theme
        />

        <div className="self-center">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-3 bg-gradient-to-b from-white to-white/80 bg-clip-text text-transparent">
            {project.title}
          </h1>
          <p className="text-white/70 text-lg mb-6">{project.summary}</p>

          {/* Quick meta */}
          <ul className="flex flex-wrap gap-3 text-sm text-white/70">
            <li className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
              {project.year}
            </li>
            <li className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
              {project.role}
            </li>
            <li className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
              {project.company}
            </li>
          </ul>

          {/* Stack */}
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((t) => (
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
        <MediaCarousel items={project.media} />
      </div>

      {/* CASE STUDY */}
      <div className="relative z-10 mx-auto mt-12 grid max-w-6xl gap-8 px-6 md:grid-cols-3">
        <InfoBlock title="Problem" text={project.problem} />
        <InfoBlock title="Solution" text={project.solution} />
        <InfoBlock title="Impact" text={project.impact} strong />
      </div>

      {/* THOUGHTS */}
      <div className="relative z-10 mx-auto mt-14 max-w-3xl px-6">
        <h3 className="mb-2 text-2xl font-bold">Share your thoughts</h3>
        <p className="mb-4 text-white/70">
          Comments, suggestions, or questions—drop them here.
        </p>
        <ThoughtsForm projectSlug={project.slug} />
      </div>
    </section>
  );
}

function InfoBlock({ title, text, strong = false }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <h4 className="mb-2 font-semibold text-sky-400">{title}</h4>
      <p className={strong ? "font-medium text-white" : "text-white/70"}>
        {text}
      </p>
    </div>
  );
}
