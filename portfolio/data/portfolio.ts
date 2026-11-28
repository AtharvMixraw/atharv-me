export type Project = {
  title: string;
  domain: string;
  description: string;
  technologies: string[];
  link?: string; // GitHub link
  liveLink?: string; // Optional live demo link
};

export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  duration: string;
  points: string[];
};

export type Blog = {
  title: string;
  readTime: string;
  month: string;
  link: string;
  summary: string;
};

export const profile = {
  name: "Atharv Mishra",
  tagline: "Software Development Engineer I at AppsForBharat, building reliable backend systems with Go, infrastructure, APIs, and observability.",
  phone: "+91-8115212599",
  email: "atharvmishra339@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/atharv-mishra-077b0a253/",
    github: "https://github.com/AtharvMixraw",
    leetcode: "https://leetcode.com/u/AtharvMishra/",
    medium: "https://medium.com/@antilogatharv",
  },
  education:
    "B.Tech in Computer Science and Engineering (GPA: 8.06/10), Indian Institute of Information Technology, Kottayam (2022-2026)",
};

export const skills = {
  languages: ["Go", "Python", "JavaScript", "TypeScript", "C/C++", "SQL"],
  webAndDatabases: ["Node.js", "React", "Express", "MongoDB", "PostgreSQL", "Redis"],
  networking: ["HTTP/HTTPS", "REST", "WebSockets", "TCP/IP", "gRPC", "DNS"],
  cloudInfra: ["AWS", "Docker", "Linux", "Git", "Nginx", "CDN"],
  tools: ["Prometheus", "Grafana", "FastAPI", "Flask"],
};

export const projects: Project[] = [
  {
    title: "Devo Intel",
    domain: "Product Review & AI Systems",
    description:
      "Go and Next.js platform that reviews PRDs, PDFs, and screenshots through eight parallel LLM reviewer personas, combining risks and recommendations into a ship-readiness score.",
    technologies: ["Go", "Next.js", "LLMs", "Docker"],
    liveLink: "https://devo-intel.vercel.app",
  },
  {
    title: "Class-Reminder WhatsApp Bot",
    domain: "Automation & Messaging",
    description:
      "Conversational WhatsApp bot for managing class schedules with webhook handling, natural-language parsing, SQLite persistence, and reminders five minutes before class.",
    technologies: ["Go", "Twilio", "SQLite", "Webhooks"],
  },
  {
    title: "HELIOS",
    domain: "Distributed Systems & Scientific Computing",
    description:
      "Containerized batch processing with FastAPI and Docker for parallel event analysis, job orchestration, and fault-tolerant workloads.",
    technologies: ["FastAPI", "Docker", "Multiprocessing", "REST APIs"],
    link: "https://github.com/AtharvMixraw/helios",
  },
  {
    title: "Kickle",
    domain: "Full-Stack Web Application",
    description:
      "Daily football puzzle built with Next.js + PostgreSQL using OAuth, OpenAI-powered validation, and automated leaderboard/email workflows.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "OpenAI API"],
    link: "https://github.com/AtharvMixraw/kickle",
    liveLink: "https://playkickle.vercel.app/",
  },
  {
    title: "Mnemosyne",
    domain: "Interview Experience Platform",
    description:
      "A platform for sharing and searching interview experiences with clean UX and performant backend. Helps job seekers prepare by learning from real interview insights.",
    technologies: ["Next.js", "React", "Backend", "Search", "UX"],
    link: "https://github.com/AtharvMixraw/Mnemosyne",
    liveLink: "https://mnemosyne-mu.vercel.app/",
  },
  {
    title: "TheiaMetrics",
    domain: "Open-Source Media Analysis",
    description:
      "C++ project that automates compression testing across multiple bitrates. Calculates PSNR and SSIM metrics, generates pixel-level error heatmaps, and provides side-by-side video comparison with synchronized playback.",
    technologies: ["C++", "Video Processing", "PSNR/SSIM", "Automation"],
    link: "https://github.com/AtharvMixraw/TheiaMetrics",
  },
  {
    title: "football_terminal",
    domain: "Terminal Utility Tool",
    description:
      "Terminal tool displaying football club logos and information using ASCII art. Shows random or specific club logos with nicknames and league information when you open your terminal.",
    technologies: ["Nim", "Chafa", "ASCII Art", "CLI"],
    link: "https://github.com/AtharvMixraw/football_terminal",
  },
  {
    title: "ai-tutor",
    domain: "AI Learning Application",
    description:
      "Cross-platform AI application with local LLM integration. Provides an intelligent tutoring experience with offline-capable language model support.",
    technologies: ["Python", "LLM", "Cross-Platform", "AI"],
    link: "https://github.com/AtharvMixraw/ai-tutor",
  },
  {
    title: "NotYet",
    domain: "Personal / Social Statement",
    description:
      "Own your job rejections instead of hiding them — because rejection means you tried. A simple, honest space to log and share the no's on the way to yes.",
    technologies: ["Web", "Netlify"],
    link: "https://github.com/AtharvMixraw/NotYet",
    liveLink: "https://notyet-placed.netlify.app/",
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "AppsForBharat",
    role: "Software Development Engineer I",
    location: "Bengaluru, India",
    duration: "Jul 2026 – Present",
    points: [
      "Owned a new CMS for client-side content requests, replacing a legacy approach with a cleaner architecture.",
      "Designed Casbin-based authentication and granular role-based access control across user hierarchies.",
      "Added OpenTelemetry instrumentation across microservices and exported traces to New Relic.",
      "Improved caching strategies across repositories to reduce P99 latency and database load on read-heavy paths.",
      "Improved Genie AI reliability through LLM thinking-budget and timeout tuning, and introduced multi-stage Docker builds.",
    ],
  },
  {
    company: "AppsForBharat",
    role: "Software Engineering Intern",
    location: "Bengaluru, India",
    duration: "Jan 2026 – Jul 2026",
    points: [
      "Built inventory-management CRUD APIs to automate subscription lifecycle and asset provisioning.",
      "Wrote unit and integration tests across Go microservices, reaching more than 80% code coverage.",
      "Added an integration-test stage to Jenkins CI/CD so regressions stop the build earlier.",
    ],
  },
  {
    company: "TIFIN Fintech India",
    role: "AI Research Intern",
    location: "Bengaluru, India",
    duration: "Nov 2024 – Feb 2025",
    points: [
      "Built conversational chatbot interface for B2B financial analytics workflows.",
      "Integrated 5+ banking APIs for secure, real-time account aggregation.",
    ],
  },
  {
    company: "DhiMoney (Finzen)",
    role: "Software Development Intern",
    location: "Remote, India",
    duration: "Sep 2024 – Nov 2024",
    points: [
      "Built reusable Flutter components improving UX for 1K+ users.",
      "Optimized Django APIs, reducing response time by 30%.",
      "Streamlined account aggregation data sync flows.",
    ],
  },
];

export type Achievement = {
  id: string;
  label: string;
  title: string;
  description: string;
  meta?: string;
  link?: string;
};

export type Highlight = {
  label: string;
  title: string;
  description: string;
};

export const highlights: Highlight[] = [
  {
    label: "FIELD WORK · UJJAIN",
    title: "Live-streaming operations and device monitoring",
    description:
      "Visited Ujjain for a Srimandir app live-streaming field audit, speaking with operators and hub managers to understand real ground conditions. Built a lightweight Windows monitoring agent for CPU, memory, and network usage, connected to Prometheus with a Grafana dashboard.",
  },
  {
    label: "ENGINEERING INTERESTS",
    title: "Backend systems that work in the real world",
    description:
      "Interested in Go, concurrency, APIs, databases, caching, distributed systems, observability, and using AI where it solves a concrete workflow problem.",
  },
];

export const achievements: Achievement[] = [
  {
    id: "01",
    label: "IEEE CONFERENCE AWARD",
    title: "Best Research Paper — ICICNIS 2024",
    description:
      "Awarded Best Research Paper at IEEE ICICNIS 2024 for the paper \"Fruit Weight Prediction and Cost Estimation using YOLOv9 Deep Learning\" — applying state-of-the-art computer vision to real-world agricultural automation.",
    meta: "IEEE · ICICNIS 2024",
    link: "https://www.researchgate.net/profile/Atharv-Mishra-4",
  },
  {
    id: "02",
    label: "HACKATHON",
    title: "Top 10 — Paranox Hackathon (1000+ teams)",
    description:
      "Finished in the top 10 out of 1000+ teams at Paranox Hackathon. Built a blockchain-based exam management system designed to eliminate paper leaks through tamper-proof distribution and decentralized verification.",
    meta: "Paranox · Top 10 / 1000+",
  },
  {
    id: "03",
    label: "OPEN SOURCE",
    title: "Contributor — CERN Indico",
    description:
      "Contributed to Indico, CERN's open-source event management platform used by research institutions and scientific communities worldwide. Part of a global community maintaining critical scientific infrastructure.",
    meta: "CERN · Indico",
  },
];

export const blogs: Blog[] = [
  {
    title: "Newton's Law Fits in 20 Lines of Go",
    readTime: "6 min read",
    month: "May 2026",
    summary:
      "Gravity simulation from scratch in Go using Ebiten with no physics libraries.",
    link: "https://medium.com/@antilogatharv/newtons-law-fits-in-20-lines-of-go-976857ec6b50",
  },
  {
    title: "How Batching Saved Our Production Codebase",
    readTime: "3 min read",
    month: "March 2026",
    summary:
      "Fixing N+1 queries in production Go services with bulk fetching patterns.",
    link: "https://medium.com/@antilogatharv/how-batching-saved-our-production-codebase-54577f08e58f",
  },
  {
    title: "Is AI Making You Doubt Yourself?",
    readTime: "3 min read",
    month: "February 2026",
    summary:
      "A practical reflection on developer confidence and healthy AI usage habits.",
    link: "https://medium.com/@antilogatharv/is-ai-making-you-doubt-yourself-how-to-reclaim-your-inner-expert-5ecd75ce6589",
  },
];
