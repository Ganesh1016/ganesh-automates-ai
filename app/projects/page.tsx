"use client";

import React, { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ExternalLink, ArrowUpRight, Sparkles } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { useRouter } from "next/navigation";
import { Project } from "@/utils/projectsData"; // Import Project type
import axios from "axios";
import { API_BASE_URL } from "@/lib/config";
import Image from "next/image";

const container: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.1,
      duration: 0.5,
      ease: [0.42, 0, 0.58, 1],
    },
  },
};

const item = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } };

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get<Project[]>(
          `${API_BASE_URL}/api/projects`,
        );
        setProjects(response.data);
      } catch (error) {
        console.error("Error fetching projects:", error);
      }
    };

    fetchProjects();
  }, []);

  return (
    <Layout>
      <section className="relative min-h-screen pt-24 pb-20">
        {/* Background texture: grid + soft radial glows to match hero */}
        <BackgroundTexture />

        <motion.div
          className="relative z-10 mx-auto max-w-6xl px-6"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {/* Header */}
          <motion.div variants={item} className="text-center mb-14">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/70">
              <Sparkles className="h-3.5 w-3.5" /> Recent work
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
              <span className="bg-linear-to-b from-white to-white/80 bg-clip-text text-transparent">
                Recent{" "}
              </span>
              <span className="bg-linear-to-r from-sky-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                Projects
              </span>
            </h1>
            <p className="mt-5 text-lg md:text-xl text-white/70 max-w-3xl mx-auto">
              A showcase of AI‑powered tools, SaaS apps, and automation systems
              I’ve built for startups and enterprises.
            </p>
          </motion.div>

          {/* Projects list */}
          <div className="space-y-10">
            {projects.map((p) => (
              <motion.article
                key={p.id} // ⬅️ put key at the map root
                variants={item}
                whileHover={{
                  y: -6,
                  boxShadow: "0 0 40px rgba(56,189,248,0.18)",
                }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className={`relative overflow-hidden rounded-2xl my-8 border border-white/10 bg-white/5 p-6 md:p-8 shadow-[0_12px_40px_rgba(2,6,23,0.55)] backdrop-blur-xl ${
                  p.featured ? "ring-1 ring-sky-400/20" : ""
                } cursor-pointer`}
                onClick={() => router.push(`/projects/${p.slug}`)} // ⬅️ make the whole card navigate
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ")
                    router.push(`/projects/${p.slug}`);
                }}
              >
                {/* light gradient hint */}
                <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-linear-to-br from-sky-400 via-transparent to-indigo-500" />

                <div className="relative grid items-center gap-8 md:grid-cols-2">
                  {/* Text */}
                  <div className="space-y-6">
                    {p.featured && (
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />{" "}
                        Featured Project
                      </span>
                    )}

                    <header>
                      <h3 className="text-2xl md:text-3xl font-bold mb-3 decoration-sky-400/40">
                        {p.title}
                      </h3>
                      <p className="text-base md:text-lg text-white/70">
                        {p.description}
                      </p>
                    </header>

                    {/* Tech stack ... unchanged */}

                    <div className="flex flex-wrap gap-3 pt-2">
                      {/* Visit button that does NOT trigger card navigation */}
                      <Button
                        variant="secondary"
                        className="h-10 rounded-xl bg-white/8 text-white hover:bg-white/15"
                        onClick={(e) => {
                          e.stopPropagation(); // ⬅️ prevent bubbling to the card
                          if (p.demo) {
                            window.open(
                              p.demo,
                              "_blank",
                              "noopener,noreferrer",
                            ); // ⬅️ safe open
                          }
                        }}
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Visit
                      </Button>
                    </div>
                  </div>

                  {/* Screenshot */}
                  <motion.div
                    whileHover={{ scale: 1.015 }}
                    className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5"
                  >
                    <Image
                      src={p.image || "/placeholder.svg"} // ⬅️ handle empty string
                      alt={`${p.title} screenshot`}
                      className="block h-72 w-full object-cover md:h-80"
                      onClick={(e) => {
                        // Keep image click navigating with the card (do nothing here)
                      }}
                    />
                    {/* Shine */}
                    <motion.span
                      aria-hidden
                      className="pointer-events-none absolute inset-0"
                      initial={{ x: "-120%" }}
                      whileHover={{ x: "120%" }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      style={{
                        background:
                          "linear-gradient(110deg, transparent 0%, rgba(255,255,255,.10) 20%, transparent 40%)",
                      }}
                    />
                    {/* Placeholder overlay */}
                    {(p.image === "/placeholder.svg" || !p.image) && (
                      <div className="absolute inset-0 grid place-items-center">
                        <div className="text-center text-white/60">
                          <ArrowUpRight className="mx-auto mb-3 h-10 w-10 opacity-60" />
                          <p>Project Screenshot</p>
                          <p className="text-sm">Coming Soon</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            variants={item}
            className="mt-14 rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl"
          >
            <h3 className="text-2xl font-bold mb-3">Have a project in mind?</h3>
            <p className="mx-auto mb-6 max-w-2xl text-white/70">
              Let’s discuss how I can help bring your ideas to life with AI and
              modern tech.
            </p>
            <Button
              onClick={() => router.push("/contact")}
              className="h-11 rounded-2xl bg-linear-to-r from-sky-500 via-blue-500 to-indigo-500"
            >
              Start a Conversation
            </Button>
          </motion.div>
        </motion.div>
      </section>
    </Layout>
  );
}

function Block({
  heading,
  content,
  strong = false,
}: {
  heading: string;
  content: string;
  strong?: boolean;
}) {
  return (
    <div>
      <h4 className="mb-1 font-semibold text-sky-400">{heading}</h4>
      <p className={strong ? "font-medium text-white" : "text-white/70"}>
        {content}
      </p>
    </div>
  );
}

function BackgroundTexture() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {/* Deep base */}
      <div className="absolute inset-0 bg-[#050816]" />
      {/* Radial glows */}
      <div className="absolute inset-0 bg-[radial-gradient(800px_480px_at_80%_10%,rgba(56,189,248,0.18),transparent_60%),radial-gradient(700px_520px_at_20%_30%,rgba(99,102,241,0.18),transparent_60%)]" />
      {/* Grid with vignette */}
      <div className="absolute inset-0 opacity-[0.12] [radial-gradient(70%_50%_at_50%_40%,black,transparent)] bg-[linear-gradient(to_right,rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.07)_1px,transparent_1px)] bg-position-[32px_32px]" />
    </div>
  );
}
