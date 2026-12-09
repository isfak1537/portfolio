export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  github: string;
  live?: string;
  status: "Completed" | "In Progress" | "In Progress / Active";
  featured: boolean;
  hasLiveDemo: boolean;
  architectureHighlights: string[];
  keyFeatures: string[];
  summary?: string;
  problem?: string;
  built?: string[];
  role?: string;
  demoVideo?: string;
  deploymentNote?: string;
  screenshots?: Screenshot[];
}

export interface Screenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const img = (file: string) => `${import.meta.env.BASE_URL}projects/${file}`;

export const projects: Project[] = [
  {
    id: 1,
    title: "BS23 Training Workspace",
    summary:
      "Team workspace for PM-managed training and the trainee learning journey; I led the first production pilot.",
    description:
      "One workspace for PM-managed training and the trainee learning journey: skill assessment, learning roadmap, daily sprints, attendance, reports and gamification. A team monorepo with a Next.js web app and a NestJS API.",
    problem:
      "Give PMs and trainees one workspace for managing training and following the learning journey, from skill assessment and roadmap to daily sprints, attendance and reports.",
    built: [
      "DevOps engineer (E11): created the GitHub org and monorepo with branch rulesets and a workflow that works on macOS and Windows",
      "Sole PR reviewer and migration owner; consolidated 10 module owners' Prisma schemas into one schema and init migration (PR #12)",
      "Added an approval gate in front of migrations to the shared Neon dev database",
      "Team leader from early December; released v1.0.0 (pilot) on Dec 7 from develop to main",
      "Owner of the Policy and Final Assessment modules"
    ],
    role: "DevOps engineer (E11), sole PR reviewer and migration owner, later team leader of an 11-member team; owner of the Policy and Final Assessment modules",
    category: "Full Stack / Team Project",
    technologies: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Turborepo"],
    github: "https://github.com/bs23-training-team/bs23-training-workspace",
    live: "https://bs23-web.vercel.app",
    deploymentNote: "Sign-in required: accounts are created by a PM. Screenshots use demo data, with names replaced.",
    status: "In Progress / Active",
    featured: true,
    hasLiveDemo: true,
    architectureHighlights: [
      "pnpm workspaces + Turborepo monorepo with a Next.js frontend and a NestJS backend",
      "Business rules live in the API, organised per module",
      "PostgreSQL (Neon in the cloud, Docker locally) with Prisma migrations, plus Redis"
    ],
    keyFeatures: [
      "Skill assessment and learning roadmap",
      "Daily sprints and attendance",
      "Reports and gamification"
    ],
    screenshots: [
      {
        src: img("bs23-pm-dashboard.webp"),
        alt: "BS23 PM dashboard with user counts, attendance rate and a sector growth analytics line chart for Frontend, Backend, Full-Stack and SQA",
        width: 1400,
        height: 761
      },
      {
        src: img("bs23-trainee-dashboard.webp"),
        alt: "BS23 trainee dashboard showing courses and learning progress, assessment results and an attendance overview",
        width: 1400,
        height: 763
      },
      {
        src: img("bs23-signin.webp"),
        alt: "BS23 Training Workspace sign-in page with the tagline 'A space to learn. A place to grow.' and a work email and password form",
        width: 800,
        height: 500
      }
    ]
  },
  {
    id: 2,
    title: "Testimonial SaaS",
    summary:
      "Multi-tenant app to collect, moderate and publish customer testimonials.",
    description:
      "A multi-tenant app for collecting customer testimonials, reviewing them before they go public, and publishing approved ones on a public Wall and an embeddable widget. Built incrementally as a student project.",
    problem:
      "Customer testimonials need to be collected with consent, reviewed before going public, and shown on a website without exposing one customer's data to another.",
    built: [
      "Collection form, moderation inbox (approve, publish, unpublish) and a public Wall",
      "Embeddable widget built with vanilla TypeScript and Shadow DOM, served as a versioned file",
      "Built-in MCP endpoint so an AI agent can work on one workspace with the owner's permission",
      "Docker Compose setup, Playwright end-to-end tests and a Vercel deployment with Postgres",
      "Built with a Claude Code agentic workflow, guided by a rewritten PRD, SRS and build-order plan; MVP finished Nov 1"
    ],
    role: "Solo developer (sole contributor to the repository)",
    category: "Full Stack / SaaS",
    technologies: ["React", "TypeScript", "Vite", "Node.js", "Express", "PostgreSQL", "Prisma", "Docker", "Playwright"],
    github: "https://github.com/isfak1537/testimonial-saas",
    live: "https://testimonial-saas-three.vercel.app/",
    status: "Completed",
    featured: true,
    hasLiveDemo: true,
    architectureHighlights: [
      "Modular monolith: Express API that also serves the built React app and the embed files",
      "Per-workspace data isolation, with a widget that is never edited incompatibly once released (v1 stays stable)",
      "Every effective change made through the MCP endpoint is written to an audit log"
    ],
    keyFeatures: [
      "Public collection link with a consent checkbox",
      "Review workflow: pending, approved, published",
      "Public Wall and embeddable widget",
      "Revocable read-only or read-and-write tokens for AI agents"
    ],
    screenshots: [
      {
        src: img("testimonial-landing.webp"),
        alt: "Testimonial SaaS landing page",
        width: 1200,
        height: 750
      },
      {
        src: img("testimonial-collect.webp"),
        alt: "Public testimonial collection form with rating, message and consent checkbox",
        width: 1200,
        height: 750
      },
      {
        src: img("testimonial-inbox.webp"),
        alt: "Dashboard inbox showing a pending demo testimonial awaiting review",
        width: 1200,
        height: 750
      },
      {
        src: img("testimonial-published.webp"),
        alt: "Dashboard inbox showing a published demo testimonial",
        width: 1200,
        height: 750
      }
    ]
  },
  {
    id: 3,
    title: "Toyota AI ERP",
    summary:
      "Inventory and procurement ERP with an AI core, running on synthetic demo data.",
    description:
      "An ERP for inventory and procurement with an AI core: it forecasts demand, suggests what to order, flags unusual stock movements and answers questions about the data. A person approves every purchase. Personal project on generated demo data; not an official Toyota product.",
    problem:
      "Explore AI-assisted inventory replenishment where the numbers come from code and models rather than a language model, and a person approves every purchase.",
    built: [
      "Inventory and stock ledger, plus requisition, purchase order and goods receipt flow",
      "Demand forecasting comparing a moving average with a gradient-boosting model, with the errors reported honestly",
      "Replenishment suggestions and anomaly detection, with an AI audit log",
      "Role-based access: administrator, warehouse manager, procurement officer, viewer"
    ],
    role: "Solo developer (sole contributor to the repository)",
    category: "AI / Enterprise Software",
    technologies: ["React", "Express", "Prisma", "PostgreSQL", "FastAPI", "scikit-learn", "Python", "TypeScript"],
    github: "https://github.com/isfak1537/toyota-ai-erp",
    live: "https://toyota-ai-erp-iun9.vercel.app",
    deploymentNote:
      "Demo accounts are not public. The AI service runs on a free tier, so the first AI request can take about a minute.",
    status: "Completed",
    featured: true,
    hasLiveDemo: true,
    architectureHighlights: [
      "React client, Express and Prisma API, and a FastAPI AI service reading the database through a read-only role",
      "The AI never writes business records: only an authorised person approving a suggestion creates a draft requisition",
      "If the AI service or language model is down, every non-AI feature keeps working"
    ],
    keyFeatures: [
      "Forecast comparison on a 14-day holdout",
      "Suggestions that store every input and the model version",
      "Anomaly rules and a weekly review queue, shown separately",
      "Assistant that answers questions through read-only tools"
    ],
    screenshots: [
      {
        src: img("toyota-dashboard.webp"),
        alt: "Inventory dashboard showing low stock counts, pending AI suggestions and a table comparing static reorder levels with AI reorder points",
        width: 1200,
        height: 750
      },
      {
        src: img("toyota-forecast.webp"),
        alt: "Forecast page comparing a moving-average baseline with a gradient-boosting model",
        width: 1200,
        height: 750
      },
      {
        src: img("toyota-suggestions.webp"),
        alt: "AI replenishment suggestion with its inputs, model version and an explanation labelled as AI-written",
        width: 1200,
        height: 750
      },
      {
        src: img("toyota-mobile.webp"),
        alt: "Inventory dashboard on a phone-sized screen",
        width: 390,
        height: 844
      }
    ]
  },
  {
    id: 4,
    title: "AI Career Anxiety Prediction System",
    description:
      "Undergraduate research decision-support system featuring a leak-safe comparative machine learning pipeline, SHAP explainability, and an interactive dual-engine web application analyzing AI workforce disruption perceptions across 3,156 undergraduate survey responses.",
    category: "Machine Learning / Explainable AI",
    technologies: ["Python", "Scikit-Learn", "SHAP", "FastAPI", "JavaScript", "Vercel"],
    github: "https://github.com/isfak1537/AI-Career-Anxiety-System",
    live: "https://ai-career-anxiety-system-4.vercel.app/",
    status: "Completed",
    featured: true,
    hasLiveDemo: true,
    architectureHighlights: [
      "Strict zero-leakage ColumnTransformer pipeline encapsulating imputation, scaling, and one-hot encoding fitted exclusively on training splits",
      "Dual-engine architecture combining an authoritative FastAPI serverless backend with a lightweight zero-dependency client fallback",
      "SHAP (Shapley Additive exPlanations) attribution framework projecting dummy indicator contributions back to 17 verified research features"
    ],
    keyFeatures: [
      "Interactive probability risk scoring and real-time classification across institutional cohorts",
      "Dynamic SHAP waterfall visualizations demonstrating localized positive and negative feature attributions",
      "Comparative multi-model evaluation including Gradient Boosting and Soft Voting Ensembles",
      "Empirical research validation grounded in secondary survey analysis with ethical and non-clinical guardrails"
    ]
  },
  {
    id: 5,
    title: "Small Business Inventory Lite",
    description:
      "Cross-platform inventory management application with offline-first architecture, Hive local storage, stock management, sales entry, low-stock monitoring, and business metrics.",
    category: "Cross-Platform Application",
    technologies: ["Flutter", "Dart", "Provider", "Hive", "Material 3"],
    github: "https://github.com/isfak1537/small-business-inventory-lite",
    live: "https://small-business-inventory-lite-verce.vercel.app/",
    status: "Completed",
    featured: true,
    hasLiveDemo: true,
    architectureHighlights: [
      "Offline-first local persistence utilizing Hive NoSQL for instant sub-millisecond lookups",
      "Centralized state management with Provider ensuring unidirectional data flow",
      "Automated stock threshold listeners alerting managers on low-stock items in real time"
    ],
    keyFeatures: [
      "Multi-category stock management and SKU tracking",
      "Offline sales record entry and automatic inventory reduction",
      "Executive metrics dashboard with daily, weekly, and monthly summaries",
      "Cross-platform responsive design supporting mobile and desktop screens"
    ]
  },
  {
    id: 6,
    title: "DriveX Transportation",
    description:
      "Ride-calling transportation web application featuring location-oriented workflows, user dashboards, ride-related interfaces, payment flow and responsive frontend experiences.",
    category: "Transportation Platform",
    technologies: ["HTML", "CSS", "JavaScript", "Python", "Flask"],
    github: "https://github.com/isfak1537/drive-x",
    live: "https://drivex-main.vercel.app/",
    status: "Completed",
    featured: true,
    hasLiveDemo: true,
    architectureHighlights: [
      "Client-side location mapping and distance calculation interfaces",
      "RESTful API architecture handling ride dispatching and passenger state transitions",
      "Modular responsive UI designed for mobile viewport optimization"
    ],
    keyFeatures: [
      "Interactive ride request and pickup estimation workflows",
      "Passenger and driver status dashboard with trip histories",
      "Integrated checkout and simulated payment confirmation interface",
      "Dynamic driver availability and fare calculation module"
    ]
  },
  {
    id: 7,
    title: "UTSHOBKORI",
    description:
      "Event management platform connecting users with venues, catering and decoration service providers through a responsive web application.",
    category: "Web Application",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/isfak1537/utshabkori",
    live: "https://utshabkori-main.vercel.app/",
    status: "Completed",
    featured: true,
    hasLiveDemo: true,
    architectureHighlights: [
      "Multi-vendor service categorization layout with dynamic DOM filtering",
      "Lightweight Vanilla JS client architecture with minimal script overhead",
      "Mobile-first responsive grids accommodating varied vendor media galleries"
    ],
    keyFeatures: [
      "Comprehensive vendor search and service package exploration",
      "Direct quote calculation and event booking inquiry forms",
      "Curated service reviews, pricing transparency, and location filters",
      "Fast client-side navigation without external framework dependencies"
    ]
  },
  {
    id: 8,
    title: "Cinematic Harbor Defense Simulation",
    description:
      "C++ systems/game simulation with a deployable WebAssembly/Web build, demonstrating systems programming, memory management, game logic and performance-oriented engineering.",
    category: "Systems / Game Simulation",
    technologies: ["C++", "WebAssembly", "Game Development", "OOP", "Systems Programming"],
    github: "https://github.com/isfak1537/Cinematic-Harbor-Defense-Simulation",
    live: "https://cinematic-harbor-defense-simulation-six.vercel.app/",
    status: "Completed",
    featured: true,
    hasLiveDemo: true,
    architectureHighlights: [
      "Performance-critical game simulation loop programmed natively in C++",
      "WebAssembly compilation allowing high-throughput low-level code in modern browsers",
      "Strict memory lifecycle management avoiding dynamic heap allocations in hot loops"
    ],
    keyFeatures: [
      "Real-time projectile trajectory physics and collision resolution",
      "Wave defense tactical state machine with escalating difficulty",
      "Deployable interactive browser build accessible worldwide on Vercel",
      "Zero-latency input processing with deterministic simulation steps"
    ]
  },
  {
    id: 9,
    title: "Survival Game with Adaptive AI",
    description:
      "2D survival game featuring reinforcement-learning enemies using Q-Learning to adapt to player strategies.",
    category: "AI / Game Development",
    technologies: ["Python", "Pygame", "Q-Learning", "AI"],
    github: "https://github.com/isfak1537",
    status: "Completed",
    featured: true,
    hasLiveDemo: false,
    architectureHighlights: [
      "Tabular Q-Learning reinforcement learning algorithm implemented from scratch",
      "Custom reward functions incentivizing tactical encirclement and player avoidance",
      "Continuous state discretization mapped to real-time 2D spatial coordinates"
    ],
    keyFeatures: [
      "Autonomous enemy agents that learn player attack rhythms dynamically",
      "Adaptive difficulty curve driven by AI policy convergence",
      "Real-time reward telemetry visualization during gameplay loops",
      "Optimized Pygame rendering engine sustaining consistent 60 FPS"
    ]
  }
];