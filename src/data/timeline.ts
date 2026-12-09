export interface TimelineMilestone {
  year: string;
  title: string;
  roleOrTag: string;
  description: string;
  highlights: string[];
}

export const timelineMilestones: TimelineMilestone[] = [
  {
    year: "2022",
    title: "CS Foundations & Systems Programming",
    roleOrTag: "Academic & Core Engineering",
    description:
      "Commenced B.Sc. in Computer Science & Engineering at Daffodil International University. Mastered low-level memory concepts, data structures, algorithms, and object-oriented architecture in C and C++.",
    highlights: ["C & C++ Programming", "Data Structures & Algorithms", "OOP Fundamentals"]
  },
  {
    year: "2023",
    title: "Modern Web Platforms & Client-Server Systems",
    roleOrTag: "Full Stack Exploration",
    description:
      "Transitioned into modern full-stack engineering. Built responsive client applications and server-side endpoints using JavaScript, React, and Python/Flask, including the DriveX and UTSHOBKORI platforms.",
    highlights: ["React & Component Architecture", "REST APIs with Flask", "Modern Responsive CSS"]
  },
  {
    year: "2024",
    title: "Mobile Architecture & Offline-First Systems",
    roleOrTag: "Cross-Platform Engineering",
    description:
      "Engineered cross-platform applications with Flutter and Dart. Designed an offline-first storage architecture utilizing Hive NoSQL for instant local lookups and deterministic state transitions via Provider.",
    highlights: ["Flutter & Dart", "Hive NoSQL Storage", "Provider State Architecture"]
  },
  {
    year: "2025",
    title: "Intelligent Systems & Simulation Engineering",
    roleOrTag: "AI & Systems Development",
    description:
      "Explored reinforcement learning algorithms by developing a dynamic Q-Learning game agent in Python. Built a deterministic harbor defense simulation in C++ compiled to WebAssembly for browser deployment.",
    highlights: ["Q-Learning Reinforcement AI", "C++ Game Engine & WebAssembly", "Performance Profiling"]
  },
  {
    year: "Oct – Nov 2026",
    title: "Agentic AI Development: Testimonial SaaS",
    roleOrTag: "Solo MVP with an AI coding agent",
    description:
      "Built a testimonial.to-style app with a Claude Code agentic workflow. Rewrote the PRD, SRS and build-order plan, finished the MVP on Nov 1, and later hosted it on Vercel with Postgres.",
    highlights: ["Claude Code agent workflow", "PRD, SRS & build-order plan", "Vercel + Postgres hosting"]
  },
  {
    year: "Nov 2026",
    title: "DevOps Engineer on BS23 Training Workspace",
    roleOrTag: "E11 · DevOps & PR Review",
    description:
      "Joined the Next.js, NestJS, PostgreSQL and Prisma monorepo as E11. Created the GitHub org and monorepo with branch rulesets, set up a workflow that works on macOS and Windows, and served as the team's sole PR reviewer and migration owner. Consolidated 10 module owners' Prisma schemas into one schema and init migration (PR #12, Nov 19), and added an approval gate for migrations to the shared Neon dev database.",
    highlights: ["Branch rulesets", "Cross-platform workflow", "Prisma schema consolidation", "Migration approval gate"]
  },
  {
    year: "Dec 2026",
    title: "Team Leader & v1.0.0 Pilot Release",
    roleOrTag: "Leading an 11-member team",
    description:
      "By early December I was team leader. On Dec 7 I released v1.0.0 (pilot) from develop to main, running on Vercel (web), Render (API), a production Neon database kept separate from dev, and Supabase storage, behind a merge-commit-only protect-main ruleset. In parallel, I designed the AI core of Toyota AI ERP with my own forecasting and anomaly-detection models.",
    highlights: ["v1.0.0 pilot (Dec 7)", "Vercel · Render · Neon · Supabase", "Protect-main ruleset", "Toyota AI ERP core"]
  }
];

export interface LearningItem {
  title: string;
  description: string;
}

export const learnings: LearningItem[] = [
  {
    title: "Release & Git Workflow",
    description:
      "Git branching strategy, rulesets and a structured release process, taken from a beginner in CI/CD in November to a production pilot in December."
  },
  {
    title: "Cloud Architecture",
    description:
      "Splitting web, API, database and storage across Vercel, Render, Neon and Supabase while keeping production data separate from development."
  },
  {
    title: "Data Models & Safe Migrations",
    description:
      "Data-model trade-offs from merging many Prisma schemas, plus safe migration practice with local Docker Postgres and approval-gated deployment."
  },
  {
    title: "Agentic AI & MCP",
    description:
      "Guiding an agent with clear specs, rules and a step-by-step build order, then built-in MCP servers that let agents work directly with my own systems."
  },
  {
    title: "ML Systems & LLM Cost",
    description:
      "Designing ML-based systems in Toyota AI ERP and the BS23 AI features, and weighing LLM cost against value."
  },
  {
    title: "Technical Leadership",
    description:
      "Technical decision-making, code review and coordinating 11 people through a first production release."
  }
];
