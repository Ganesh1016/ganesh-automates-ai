// src/pages/BlogDetail.tsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { BLOGS, BlogBlock } from "@/utils/blogsData";

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOGS.find((b) => b.slug === slug);

  if (!post) {
    return (
      <Layout>
        <section className="relative pt-24 pb-16 px-6">
          <BackgroundTexture />
          <div className="relative z-10 container mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold mb-4">Post not found</h1>
            <Link to="/blog">
              <Button variant="primary">Back to Blog</Button>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="relative pt-24 pb-16 px-6">
        <BackgroundTexture />

        <div className="relative z-10 container mx-auto max-w-3xl">
          {/* Cover */}
          <div className="rounded-2xl overflow-hidden border border-border gradient-card mb-8">
            <img
              src={post.cover}
              alt={post.title}
              className="w-full h-[320px] md:h-[420px] object-cover"
            />
          </div>

          {/* Title + meta */}
          <div className="mb-6">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              {post.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/70"
                >
                  {t}
                </span>
              ))}
              <span className="text-[11px] text-white/50 ml-auto">
                {formatDate(post.publishedAt)} • {post.readingMins} min read
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              {post.title}
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">{post.excerpt}</p>
          </div>

          {/* Content */}
          <article className="prose prose-invert max-w-none prose-p:text-white/80 prose-li:marker:text-white/50">
            {post.blocks.map((b, i) => (
              <ContentBlock key={i} block={b} />
            ))}
          </article>

          {/* Footer nav */}
          <div className="mt-10 flex items-center justify-between">
            <Link to="/blog">
              <Button variant="ghost">← Back to all posts</Button>
            </Link>
            <Link to="/contact">
              <Button variant="primary">Discuss a project</Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function ContentBlock({ block }: { block: BlogBlock }) {
  if (block.type === "p") return <p>{block.text}</p>;
  if (block.type === "h2")
    return (
      <h2 className="text-2xl md:text-3xl font-bold mt-8">{block.text}</h2>
    );
  if (block.type === "h3")
    return <h3 className="text-xl md:text-2xl font-bold mt-6">{block.text}</h3>;
  if (block.type === "quote")
    return (
      <blockquote className="border-l-2 border-white/20 pl-4 italic text-white/80">
        {block.text}
      </blockquote>
    );
  if (block.type === "ul")
    return (
      <ul className="list-disc pl-6">
        {block.items.map((it, idx) => (
          <li key={idx}>{it}</li>
        ))}
      </ul>
    );
  if (block.type === "ol")
    return (
      <ol className="list-decimal pl-6">
        {block.items.map((it, idx) => (
          <li key={idx}>{it}</li>
        ))}
      </ol>
    );
  if (block.type === "code")
    return (
      <pre className="rounded-xl border border-white/10 bg-black/40 p-4 overflow-x-auto text-sm">
        <code>{block.content}</code>
      </pre>
    );
  if (block.type === "image")
    return (
      <figure className="my-6 rounded-2xl overflow-hidden border border-border gradient-card">
        <img
          src={block.url}
          alt={block.alt ?? ""}
          className="w-full object-cover"
        />
        {block.caption && (
          <figcaption className="text-sm text-white/60 p-3">
            {block.caption}
          </figcaption>
        )}
      </figure>
    );
  return null;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function BackgroundTexture() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[#050816]" />
      <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_80%_10%,rgba(56,189,248,0.16),transparent_60%),radial-gradient(700px_520px_at_20%_30%,rgba(99,102,241,0.18),transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.12] [mask-image:radial-gradient(70%_50%_at_50%_40%,black,transparent)] bg-[linear-gradient(to_right,rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.07)_1px,transparent_1px)] bg-[size:32px_32px]" />
    </div>
  );
}
