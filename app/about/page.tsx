"use client";

// pages/About.tsx
import React from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Download, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { containerStagger, fadeUp, popIn } from "@/components/motions/presets";
import { BackgroundTexture } from "@/components/BackgroundTexture";

const techStack = [
  { name: "OpenAI", category: "AI" },
  { name: "React", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "FastAPI", category: "Backend" },
  { name: "LangChain", category: "AI" },
  { name: "MongoDB", category: "Database" },
  { name: "Redis", category: "Database" },
  { name: "Vercel", category: "Deployment" },
  { name: "AWS", category: "Cloud" },
  { name: "Docker", category: "DevOps" },
  { name: "Stripe", category: "Payments" },
  { name: "TypeScript", category: "Language" },
];

const philosophy = [
  {
    title: "Ship fast, iterate faster",
    description:
      "Speed is a competitive advantage. I focus on rapid prototyping and continuous iteration to get products to market quickly.",
  },
  {
    title: "Systems Over Hustle",
    description:
      "A smart system running at 50% beats a tired human running at 110%. I build once, automate forever.",
  },
  {
    title: "AI as a Force Multiplier",
    description:
      "AI isn’t here to replace thought — it’s here to make good ideas impossible to ignore and boring work disappear.",
  },
  {
    title: "Small Details, Big Impact",
    description:
      "Whether it’s code readability or the last 2% of UI polish, I care about the micro — because it compounds into macro wins.",
  },
];

const handleDownloadResume = async () => {
  try {
    const res = await fetch(
      "https://assets.ganeshgajelly.com/Ganesh_Gajelly_Resume.pdf",
      {
        mode: "cors",
        cache: "no-cache",
      },
    );
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Ganesh_Gajelly_Resume.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  } catch (e) {
    console.error("Resume download failed:", e);
    // Optional: show a toast/fallback open in new tab
    window.open(
      "https://assets.ganeshgajelly.com/Ganesh_Gajelly_Resume.pdf",
      "_blank",
      "noopener,noreferrer",
    );
  }
};

export default function About() {
  return (
    <Layout>
      <section className="relative pt-24 pb-16 px-6 overflow-hidden">
        <BackgroundTexture />

        <motion.div
          className="relative z-10 container mx-auto max-w-4xl"
          variants={containerStagger(0.1)}
          initial="hidden"
          animate="show"
        >
          {/* Header */}
          <motion.div variants={fadeUp} className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              About{" "}
              <span className="relative inline-block">
                <span className="bg-linear-to-r from-sky-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                  Ganesh
                </span>
                {/* guided beam wash */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -inset-x-3 -bottom-1 h-0.5 bg-linear-to-r from-transparent via-sky-400/70 to-transparent blur-sm"
                />
              </span>
            </h1>
            <p className="text-xl text-white/70">
              Developer who builds fast and thinks in systems
            </p>
          </motion.div>

          {/* Main Bio */}
          <motion.div
            variants={popIn}
            className="gradient-card rounded-2xl border border-border p-8 md:p-12 mb-12 backdrop-blur-xl"
          >
            <motion.div
              variants={containerStagger(0.06)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.p
                variants={fadeUp}
                className="text-lg leading-relaxed mb-6 text-foreground"
              >
                I&apos;m a developer who builds fast and thinks in systems. I
                help startups and brands automate, optimize, and scale using AI
                and clean code.
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="text-lg leading-relaxed mb-6 text-white/70"
              >
                Over the past few years, I&apos;ve specialized in building
                AI-powered tools, SaaS MVPs, and automation workflows that
                actually move the needle for businesses.
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="text-lg leading-relaxed mb-6 text-white/70"
              >
                My background spans full-stack development with the MERN stack,
                AI engineering with OpenAI and LangChain, and cloud architecture
                on AWS and Vercel.
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="text-lg leading-relaxed text-white/70"
              >
                When I&apos;m not coding, I&apos;m exploring the latest in AI
                research or helping fellow developers level up their automation
                game.
              </motion.p>
            </motion.div>
          </motion.div>

          {/* Philosophy */}
          <motion.div variants={fadeUp} className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8">
              My Philosophy
            </h2>
            <motion.div
              variants={containerStagger(0.06)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-120px" }}
              className="grid md:grid-cols-3 gap-6"
            >
              {philosophy.map((item) => (
                <motion.div
                  key={item.title}
                  variants={popIn}
                  whileHover={{ y: -4, rotateX: 1.5, rotateY: -1.5 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="gradient-card rounded-xl border border-border p-6 will-change-transform"
                >
                  <h3 className="text-lg font-semibold mb-3 text-sky-400">
                    “{item.title}”
                  </h3>
                  <p className="text-white/70">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Tech Stack */}
          <motion.div variants={fadeUp} className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8">Tech Stack</h2>
            <motion.div
              variants={popIn}
              className="gradient-card rounded-2xl border border-border p-8 backdrop-blur-xl"
            >
              <motion.div
                variants={containerStagger(0.04)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-120px" }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
              >
                {techStack.map((tech) => (
                  <motion.div
                    key={tech.name}
                    variants={fadeUp}
                    whileHover={{ scale: 1.03, y: -2 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center p-4 bg-white/6 rounded-lg border border-white/10 hover:bg-white/10"
                    style={{ transitionProperty: "transform, box-shadow" }}
                  >
                    <span className="font-medium text-foreground">
                      {tech.name}
                    </span>
                    <span className="text-xs text-white/60 mt-1">
                      {tech.category}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Status */}
          <motion.div variants={popIn} className="mb-12">
            <div className="gradient-card rounded-2xl border border-border p-8 text-center backdrop-blur-xl relative overflow-hidden">
              {/* soft beam accent */}
              <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-sky-400/10 to-indigo-500/10 opacity-60" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4 border border-sky-400/20 bg-sky-400/10 text-sky-300 shadow-[0_0_40px_rgba(56,189,248,0.25)]">
                  <div className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                  Currently Available
                </div>
                <h3 className="text-2xl font-bold mb-4">
                  Let&apos;s Work Together
                </h3>
                <p className="text-white/70 mb-6">
                  I&apos;m currently taking on new projects and would love to
                  hear about yours.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
                  {/* Schedule a Call */}
                  <motion.div
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto"
                  >
                    <Button
                      variant="default"
                      size="lg"
                      className="w-full sm:w-auto justify-center"
                    >
                      <a
                        href="https://calendly.com/ganeshgajelly-dev/30min"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Schedule a Call"
                      >
                        <ExternalLink size={16} />
                        Schedule a Call
                      </a>
                    </Button>
                  </motion.div>

                  {/* Download Resume */}
                  <motion.div
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto"
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={handleDownloadResume}
                      className="w-full sm:w-auto justify-center"
                    >
                      <Download size={16} />
                      Download Resume
                    </Button>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats with counters */}
          {/* <motion.div
            variants={containerStagger(0.06)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { label: "Projects Shipped", value: 50, suffix: "+" },
              { label: "Happy Clients", value: 25, suffix: "+" },
              { label: "Lines of Code", value: 100, suffix: "k+" },
              { label: "Years Experience", value: 5, suffix: "+" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={popIn}
                className="text-center p-6 gradient-card rounded-xl border border-border"
              >
                <div className="text-3xl font-bold text-sky-400 mb-2">
                  <Counter to={stat.value} />
                  {stat.suffix}
                </div>
                <div className="text-sm text-white/70">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div> */}
        </motion.div>
      </section>
    </Layout>
  );
}

/* Counter: counts up on view */
// function Counter({ to }: { to: number }) {
//   const ref = React.useRef<HTMLSpanElement>(null);
//   const [seen, setSeen] = React.useState(false);

//   React.useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const io = new IntersectionObserver(
//       ([e]) => {
//         if (e.isIntersecting && !seen) {
//           setSeen(true);
//           const start = performance.now();
//           const dur = 1200;
//           const animate = (t: number) => {
//             const p = Math.min((t - start) / dur, 1);
//             const eased = 1 - Math.pow(1 - p, 3);
//             el.textContent = Math.round(to * eased).toString();
//             if (p < 1) requestAnimationFrame(animate);
//           };
//           requestAnimationFrame(animate);
//         }
//       },
//       { threshold: 0.4 },
//     );
//     io.observe(el);
//     return () => io.disconnect();
//   }, [to, seen]);

//   return <span ref={ref}>0</span>;
// }
