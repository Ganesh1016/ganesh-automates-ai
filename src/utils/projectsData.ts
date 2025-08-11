// utils/projectsData.ts
export type MediaItem =
  | { id: string; type: "image"; src: string; alt?: string; caption?: string }
  | {
      id: string;
      type: "video";
      src: string;
      poster?: string;
      caption?: string;
    };

export type Project = {
  id: number;
  slug: string;
  title: string;
  summary: string; // short hero copy for detail page
  description: string;
  problem: string;
  solution: string;
  impact: string;
  stack: string[];
  image: string;
  github?: string;
  demo?: string;
  featured?: boolean;
  year?: string;
  role?: string;
  company?: string;
  logo?: string;
  badge?: string;
  media?: MediaItem[];
};

export const projects = [
  {
    id: 1,
    slug: "ai-content-automation",
    logo: "/projects/agenc-logo.svg",
    title: "AI Content Automation Platform",
    summary: "Generate, schedule, and optimize multi-channel content with AI.",
    description:
      "End-to-end content generation platform using OpenAI GPT-4, with automated workflows for social media, blogs, and marketing copy.",
    problem: "Marketing teams spending 40+ hours/week on content creation",
    solution:
      "AI-powered platform that generates, schedules, and optimizes content across multiple channels",
    stack: ["React", "Node.js", "OpenAI", "MongoDB", "Redis", "Vercel"],
    impact:
      "80% reduction in content creation time, 3x increase in publishing frequency",
    image: "/placeholder.svg",
    github: "#",
    demo: "#",
    featured: true,
    year: "2025",
    role: "Tech Lead",
    company: "AgenC",
    badge: "MULTI-TENANCY",
    problemMd: `
### My thoughts
We discovered content teams were reinventing the wheel weekly…

- Stakeholders lacked visibility
- Publishing cadence was inconsistent

> Lesson: standardize briefs and automate QA.

`,
    solutionMd: `
### Behind the scenes
We built a workflow builder with guardrails:
1. AI draft → human edit → policy check
2. Auto-schedule to channels with best-time heuristics
`,
    impactMd: `
### Key learnings
- 3× publishing frequency came **after** we added review queues
- The win wasn't just AI; it was *process visibility*
`,
    media: [
      {
        id: "1",
        type: "image",
        src: "/media/agenc-01.jpg",
        caption: "Dashboard",
      },
      {
        id: "2",
        type: "video",
        src: "/media/agenc-demo.mp4",
        poster: "/media/agenc-poster.jpg",
        caption: "Workflow builder",
      },
    ],
  },
  // {
  //   id: 2,
  //   slug: "saas-analytics-dashboard",
  //   logo: "/media/agenc-logo.png",
  //   title: "SaaS Analytics Dashboard",
  //   summary: "Generate, schedule, and optimize multi-channel content with AI.",
  //   description:
  //     "Real-time analytics dashboard for SaaS businesses with AI-powered insights and automated reporting.",
  //   problem:
  //     "SaaS founders losing visibility into key metrics and user behavior",
  //   solution:
  //     "Comprehensive dashboard with AI insights, automated reports, and predictive analytics",
  //   stack: ["React", "FastAPI", "PostgreSQL", "Redis", "Chart.js", "AWS"],
  //   impact: "50% faster decision making, 25% improvement in user retention",
  //   image: "/placeholder.svg",
  //   github: "#",
  //   demo: "#",
  //   featured: true,
  //   year: "2025",
  //   role: "Tech Lead",
  //   company: "AgenC",
  //   badge: "MULTI-TENANCY",
  //   media: [
  //     {
  //       id: "1",
  //       type: "image",
  //       src: "/media/agenc-01.jpg",
  //       caption: "Dashboard",
  //     },
  //     {
  //       id: "2",
  //       type: "video",
  //       src: "/media/agenc-demo.mp4",
  //       poster: "/media/agenc-poster.jpg",
  //       caption: "Workflow builder",
  //     },
  //   ],
  // },
  // {
  //   id: 3,
  //   slug: "workflow-automation",
  //   logo: "/media/agenc-logo.png",
  //   title: "Workflow Automation Suite",
  //   summary: "Generate, schedule, and optimize multi-channel content with AI.",
  //   description:
  //     "Custom automation platform connecting multiple APIs and services for seamless business operations.",
  //   problem: "Manual processes causing delays and human errors across teams",
  //   solution:
  //     "Visual workflow builder with 100+ integrations and custom logic capabilities",
  //   stack: ["Node.js", "React", "MongoDB", "RabbitMQ", "Docker", "AWS"],
  //   impact: "90% reduction in manual tasks, saving 20 hours per week per team",
  //   image: "/placeholder.svg",
  //   github: "#",
  //   demo: "#",
  //   featured: false,
  //   year: "2025",
  //   role: "Tech Lead",
  //   company: "AgenC",
  //   badge: "MULTI-TENANCY",
  //   media: [
  //     {
  //       id: "1",
  //       type: "image",
  //       src: "/media/agenc-01.jpg",
  //       caption: "Dashboard",
  //     },
  //     {
  //       id: "2",
  //       type: "video",
  //       src: "/media/agenc-demo.mp4",
  //       poster: "/media/agenc-poster.jpg",
  //       caption: "Workflow builder",
  //     },
  //   ],
  // },
];
