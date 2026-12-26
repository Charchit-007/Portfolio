export const links = {
  email: "charchitsuthar123@gmail.com",
  gitlab: "https://gitlab.com/Charchit-007",
  github: "https://github.com/Charchit-007",
  leetcode: "https://leetcode.com/u/charchitsuthar123/",
  linkedin: "https://linkedin.com/in/charchitsuthar",
  scalix: "https://scalix.in/",
  resume: "/CharchitSuthar_Resume.pdf",
};

export const socialLinks = [
  { label: "GitLab", href: links.gitlab },
  { label: "GitHub", href: links.github },
  { label: "LeetCode", href: links.leetcode },
  { label: "LinkedIn", href: links.linkedin },
] as const;

export const extProps = { target: "_blank", rel: "noopener noreferrer" } as const;

export type ProjectCategory = "All" | "Backend" | "AI" | "Full-Stack";

export type Project = {
  name: string;
  kind: string;
  category: Exclude<ProjectCategory, "All">;
  problem: string;
  flow: string[];
  decisions: string[];
  stack: string[];
  live?: string;
};

export type JobPoint = string | { text: string; link?: { label: string; href: string }; after?: string };

export type Job = {
  role: string;
  org: string;
  when: string;
  points: JobPoint[];
};

export const projects: Project[] = [
  {
    name: "Deskmail",
    kind: "Webmail inside the ERP · built at Scalix",
    category: "Backend",
    problem: "Email conversations need to sit next to the business records they are about.",
    flow: ["Mail server", "Async IMAP sync", "MariaDB", "Webmail client"],
    decisions: [
      "Composite and FULLTEXT indexes brought 5–12 s queries down to 1.0–11.1 ms (1.0–1.6 ms Inbox/Sent, 1.0–4.1 ms unread filters, 11.1 ms JSON_TABLE message fetches).",
      "Redis serves the unread count, refreshed every 10 seconds.",
      "Framework event hooks and route overrides send ERPNext email actions into Deskmail.",
      "Threads deep-link to core DocTypes, with archive, spam and label folders.",
    ],
    stack: ["Frappe", "Python", "MariaDB", "Redis", "IMAP"],
  },
  {
    name: "Copilot",
    kind: "On-screen AI assistant for iVendNext · built at Scalix",
    category: "AI",
    problem: "Finding the right screen or answering a complex data question in an ERP takes know-how.",
    flow: ["Question + screen context", "Retrieval over live schemas", "Answer or navigation"],
    decisions: [
      "A RAG pipeline built over live relational schemas.",
      "Runtime context is injected so the assistant knows where the user is.",
      "Goes beyond chat: it automates in-app navigation and complex queries.",
    ],
    stack: ["RAG", "Relational schemas", "iVendNext"],
  },
  {
    name: "TripGenie",
    kind: "Agentic travel planner",
    category: "AI",
    problem: "Planning a trip means juggling weather, currency and costs by hand.",
    flow: ["React + Vite", "Express + MongoDB API", "FastAPI AI service", "LangGraph agent & tools"],
    decisions: [
      "A ReAct agent chooses when to call weather, calculator and currency tools.",
      "The AI service is separated from the core application API.",
      "JWT authentication, role-based admin access and automated e-ticket email delivery.",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "Express", "MongoDB", "React"],
  },
  {
    name: "Streamix",
    kind: "Microservices movie streaming platform",
    category: "Full-Stack",
    problem: "Browsing, watchlists and playback progress, split into services that can evolve separately.",
    flow: ["React", "API Gateway", "Catalog and Interaction services", "Spring Boot"],
    decisions: [
      "Spring Cloud API Gateway provides a single routing entry point.",
      "Netflix Eureka handles service discovery.",
      "A real-time “continue watching” tracker alongside watchlists and category filters.",
    ],
    stack: ["Java", "Spring Boot", "Spring Cloud", "Eureka", "React"],
  },
  {
    name: "scalix.in",
    kind: "Company website & frontend · built at Scalix",
    category: "Full-Stack",
    problem: "A responsive production website that showcases the company and routes inbound leads straight into the CRM.",
    flow: ["Next.js + TypeScript", "Website webhooks", "Frappe CRM", "Automated assignment"],
    decisions: [
      "Built the frontend end to end with Next.js and TypeScript.",
      "Connected website webhooks to Frappe CRM for automated lead intake, owner assignment and email triggers.",
      "Deployed and operated with Docker, CI/CD pipelines, Frappe Cloud and Cloudflare.",
    ],
    stack: ["Next.js", "TypeScript", "Docker", "CI/CD", "Frappe Cloud", "Cloudflare"],
    live: links.scalix,
  },
];

export const jobs: Job[] = [
  {
    role: "Full-Stack Developer",
    org: "Scalix",
    when: "April 2026 - Present · Mumbai",
    points: [
      "Built Deskmail and Copilot, detailed in Projects above.",
      "Architected multi-stage procurement and sales pipelines for a pharma client, with validation, audit trails and transactional integrity.",
      "Connected website webhooks and the WhatsApp API to Frappe CRM, automating lead intake and assignment for hundreds of inbound leads.",
      {
        text: "Built the company website ",
        link: { label: "scalix.in", href: links.scalix },
        after: " in Next.js and TypeScript (frontend engineering), and deployed services with Docker, CI/CD, Frappe Cloud and Cloudflare.",
      },
    ],
  },
  {
    role: "Full-Stack Developer Intern",
    org: "YellowCube",
    when: "April - July 2025 · Navi-Mumbai",
    points: [
      "Built BharatApp, a parking platform on React, Express and Supabase/PostgreSQL.",
      "Kept concurrent bookings consistent with real-time data sync.",
      "Shipped an owner dashboard for bookings, revenue and user trends.",
    ],
  },
];

export const skills: [string, string][] = [
  ["Languages", "Python, TypeScript, JavaScript, Java, SQL"],
  ["Backend", "FastAPI, Spring Boot, Node.js, Frappe, REST APIs, Webhooks"],
  ["Databases", "PostgreSQL, MariaDB, MongoDB, Redis, Supabase"],
  ["Frontend", "React, Next.js, Tailwind CSS"],
  ["Infrastructure", "Docker, CI/CD, Linux, Cloudflare, Frappe Cloud, Playwright, Git"],
  ["AI", "RAG, LangChain, LangGraph, Tool calling, Google ADK"],
];
