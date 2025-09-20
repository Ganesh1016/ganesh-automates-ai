// src/utils/blogs.ts
export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "quote"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "code"; language?: string; content: string }
  | { type: "image"; alt?: string; url: string; caption?: string };

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  cover: string; // placeholder image
  tags: string[];
  publishedAt: string; // ISO
  readingMins: number;
  featured?: boolean;
  blocks: BlogBlock[];
};

export const BLOGS: BlogPost[] = [
  {
    id: "1",
    slug: "shipping-velocity-ai-dev-agent",
    title: "Shipping Velocity — My AI Dev Agent That Writes PRs",
    excerpt:
      "How I wire up Jira + GitHub + LLMs to turn specs into branches, commits, and PRs you can actually review.",
    cover:
      "https://www.atlassian.com/blog/atlassian-engineering/how-we-reinvented-atlassian-cicd",
    tags: ["AI Agents", "DevTools", "SaaS"],
    publishedAt: "2025-08-31T10:00:00.000Z",
    readingMins: 7,
    featured: true,
    blocks: [
      {
        type: "p",
        text: "I’ve been heads-down building Velocity, an AI dev agent that wires into Jira and GitHub to propose actual changes — not just code snippets in chat.",
      },
      { type: "h2", text: "Why this matters" },
      {
        type: "ul",
        items: [
          "Spec → branch → PR is a loop we run daily.",
          "Context matters: repo, issues, CI, codeowners.",
          "Agents must be auditable: diffs > blobs.",
        ],
      },
      { type: "h3", text: "Architecture (high level)" },
      {
        type: "code",
        language: "mermaid",
        content:
          "graph TD\nUser[Issue/Spec]-->Planner\nPlanner-->Retriever[(Repo + Docs)]\nRetriever-->Coder\nCoder-->PR[Branch + PR]\nPR-->Reviewer[CI + Checks]",
      },
      {
        type: "p",
        text: "Key trick: keep prompts short, stream file context, and use tool calls for repo search + patch application.",
      },
      {
        type: "quote",
        text: "Agents don’t need to be omniscient. They need to be traceable.",
      },
    ],
  },
  {
    id: "2",
    slug: "marketing-platform-infra-choices",
    title: "Infra Notes from an AI Marketing Platform",
    excerpt:
      "What stuck (and what hurt) when running async batch generation, embeddings, and webhooks at scale.",
    cover:
      "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1400&auto=format&fit=crop",
    tags: ["Infra", "FastAPI", "MongoDB"],
    publishedAt: "2025-08-25T09:00:00.000Z",
    readingMins: 6,
    blocks: [
      {
        type: "p",
        text: "I led an AI marketing platform build with batch LLM jobs, RL-style feedback loops, and vector search. Here are my infra notes.",
      },
      { type: "h2", text: "What worked" },
      {
        type: "ul",
        items: [
          "Redis queues with backoff + retry topics",
          "Blue-green deploys to avoid batch aborts",
          "Explicit quotas per brand via rate-limit buckets",
        ],
      },
      { type: "h2", text: "What hurt" },
      {
        type: "ol",
        items: [
          "Large JSON payloads to models — use references.",
          "Webhooks without idempotency keys.",
          "Ad-hoc schema migrations early on.",
        ],
      },
      {
        type: "image",
        url: "https://picsum.photos/1200/630",
        alt: "Infra diagram placeholder",
        caption: "Rough layout of queues, workers, and APIs.",
      },
    ],
  },
  {
    id: "3",
    slug: "design-system-micro-interactions",
    title: "Micro-Interactions that Make Dev Tools Feel Premium",
    excerpt:
      "Subtle motion, focus rings, and loading states that guide attention and reduce cognitive load.",
    cover:
      "https://atlassianblog.wpengine.com/wp-content/uploads/2025/08/fy26-sil-engblog-31-1120x545_@2x-1560x760.png",
    tags: ["UX", "Design Systems"],
    publishedAt: "2025-08-18T08:00:00.000Z",
    readingMins: 4,
    blocks: [
      {
        type: "p",
        text: "You don’t need fireworks. You need clarity. Here’s a small kit of patterns I use across dashboards and admin views.",
      },
      { type: "h3", text: "Patterns" },
      {
        type: "ul",
        items: [
          "Pressable cards with 2% scale on hover",
          "Skeletal loaders that mirror final layout",
          "Actionable empty states with primary CTA",
        ],
      },
      { type: "p", text: "Consistency > novelty. Make it boringly good." },
    ],
  },
];
