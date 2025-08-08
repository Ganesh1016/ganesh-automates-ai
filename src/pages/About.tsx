import React from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Download, ExternalLink } from "lucide-react";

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
    title: "AI should reduce work, not add complexity",
    description:
      "AI tools should simplify workflows and eliminate repetitive tasks, not create more overhead or complicated interfaces.",
  },
  {
    title: "Startups don't need code. They need outcomes.",
    description:
      "The goal isn't to write beautiful code—it's to solve real problems and create measurable business value.",
  },
];

export default function About() {
  return (
    <Layout>
      <div className="pt-24 pb-16 px-6">
        <div className="container mx-auto max-w-4xl">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About <span className="text-primary">Ganesh</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Developer who builds fast and thinks in systems
            </p>
          </div>

          {/* Main Bio Section */}
          <div className="gradient-card rounded-2xl border border-border p-8 md:p-12 mb-12">
            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed mb-6 text-foreground">
                I'm a developer who builds fast and thinks in systems. I help
                startups and brands automate, optimize, and scale using AI and
                clean code.
              </p>

              <p className="text-lg leading-relaxed mb-6 text-muted-foreground">
                Over the past few years, I've specialized in building AI-powered
                tools, SaaS MVPs, and automation workflows that actually move
                the needle for businesses. I work with fast-moving teams who
                need to ship quickly and iterate even faster.
              </p>

              <p className="text-lg leading-relaxed mb-6 text-muted-foreground">
                My background spans full-stack development with the MERN stack,
                AI engineering with OpenAI and LangChain, and cloud architecture
                on AWS and Vercel. I'm passionate about creating systems that
                scale and tools that eliminate busy work.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground">
                When I'm not coding, I'm exploring the latest in AI research,
                contributing to open source projects, or helping fellow
                developers level up their automation game.
              </p>
            </div>
          </div>

          {/* Philosophy Section */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8">
              My Philosophy
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {philosophy.map((item) => (
                <div
                  key={item.title}
                  className="gradient-card rounded-xl border border-border p-6"
                >
                  <h3 className="text-lg font-semibold mb-3 text-primary">
                    "{item.title}"
                  </h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8">Tech Stack</h2>
            <div className="gradient-card rounded-2xl border border-border p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {techStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex flex-col items-center p-4 bg-secondary/50 rounded-lg hover:bg-secondary/70 transition-colors"
                  >
                    <span className="font-medium text-foreground">
                      {tech.name}
                    </span>
                    <span className="text-xs text-muted-foreground mt-1">
                      {tech.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Current Status */}
          <div className="mb-12">
            <div className="gradient-card rounded-2xl border border-border p-8 text-center">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Currently Available
              </div>
              <h3 className="text-2xl font-bold mb-4">Let's Work Together</h3>
              <p className="text-muted-foreground mb-6">
                I'm currently taking on new projects and would love to hear
                about yours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://calendly.com/ganeshgajelly-dev/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start"
                >
                  <Button variant="primary" size="lg">
                    <ExternalLink size={16} />
                    Schedule a Call
                  </Button>
                </a>
                <Button variant="outline" size="lg">
                  <Download size={16} />
                  Download Resume
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Projects Shipped", value: "50+" },
              { label: "Happy Clients", value: "25+" },
              { label: "Lines of Code", value: "100k+" },
              { label: "Years Experience", value: "5+" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center p-6 gradient-card rounded-xl border border-border"
              >
                <div className="text-3xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
