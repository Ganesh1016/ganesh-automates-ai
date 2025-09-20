// src/pages/BlogIndex.tsx
import React from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BLOGS } from "@/utils/blogsData";

export default function BlogIndex() {
  const posts = [...BLOGS].sort(
    (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt)
  );

  return (
    <Layout>
      <section className="relative pt-24 pb-16 px-6">
        <BackgroundTexture />

        <div className="relative z-10 container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-14">
            <div className="mt-2 flex justify-center">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60">
                ✍️ In-public notes & build logs
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mt-5">
              Recent <span className="text-primary">Posts</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mt-4">
              Essays and build updates on AI agents, product dev, infra, and
              solo-building — written for founders and fast teams.
            </p>
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {posts.map((p) => (
              <article
                key={p.id}
                className="gradient-card rounded-2xl border border-border overflow-hidden backdrop-blur-xl transition-transform duration-300 hover:scale-[1.02]"
              >
                <Link to={`/blog/${p.slug}`}>
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={p.cover}
                      alt={p.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </Link>

                <div className="p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    {p.tags.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/70"
                      >
                        {t}
                      </span>
                    ))}
                    <span className="text-[11px] text-white/50 ml-auto">
                      {formatDate(p.publishedAt)} • {p.readingMins} min read
                    </span>
                  </div>

                  <Link to={`/blog/${p.slug}`}>
                    <h2 className="text-xl md:text-2xl font-semibold leading-snug">
                      {p.title}
                    </h2>
                  </Link>

                  <p className="mt-2 text-sm text-muted-foreground">
                    {p.excerpt}
                  </p>

                  <div className="mt-5">
                    <Link to={`/blog/${p.slug}`}>
                      <Button variant="primary" size="sm">
                        Read post
                      </Button>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center p-8 gradient-card rounded-2xl border border-border backdrop-blur-xl">
            <h3 className="text-3xl font-bold mb-3">Want the deep dives?</h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              I share experiments and postmortems as I build. If you’re hiring
              or want to collaborate, let’s talk.
            </p>
            <Link to="/contact">
              <Button variant="primary" size="lg">
                Start a Conversation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/** Matches your site’s background treatment */
function BackgroundTexture() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[#050816]" />
      <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_80%_10%,rgba(56,189,248,0.16),transparent_60%),radial-gradient(700px_520px_at_20%_30%,rgba(99,102,241,0.18),transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.12] [mask-image:radial-gradient(70%_50%_at_50%_40%,black,transparent)] bg-[linear-gradient(to_right,rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.07)_1px,transparent_1px)] bg-[size:32px_32px]" />
    </div>
  );
}
