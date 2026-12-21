export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  technologies: string[];
  features: string[];
  github: string;
  demo?: string;
  badge?: string;
  accent: string;
  metrics: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  type: string;
  status: "ACTIVE" | "COMPLETED";
  description: string;
  achievements: string[];
  technologies: string[];
  accent: string;
}

export interface SkillNode {
  name: string;
  level: number;
  category: "Frontend" | "Backend & AI" | "Data & Cloud" | "Languages & Tools";
  experience: string;
  tagline: string;
  color: string;
}

export const PROFILE = {
  name: "Indrajit Naskar",
  handle: "@indrajit447",
  shortName: "INDRAJIT",
  status: "AVAILABLE · FULL-STACK SWE",
  role: "Full-Stack Developer & AI Systems Builder",
  subRole: "MERN · Next.js · Three.js · SEO Architect",
  company: "Zycon Infotech Private Limited",
  location: "Kolkata, India",
  email: "naskarindrajit447@gmail.com",
  phone: "+91 8777591795",
  cvUrl: "https://limewire.com/d/bZ9MA#wPyvm9YbPR",
  avatars: {
    hero: "/images/avatar-hero.png",
    boss: "/images/avatar-boss.jpg",
    bossSmile: "/images/avatar-boss-smile.jpg",
  },
  socials: [
    {
      label: "GitHub",
      handle: "@indrajit447",
      url: "https://github.com/indrajit447",
    },
    {
      label: "LinkedIn",
      handle: "indrajit-naskar",
      url: "https://www.linkedin.com/in/indrajit-naskar/",
    },
    {
      label: "Instagram",
      handle: "@icyyy7_",
      url: "https://www.instagram.com/icyyy7_/",
    },
    {
      label: "Email",
      handle: "naskarindrajit447@gmail.com",
      url: "mailto:naskarindrajit447@gmail.com",
    },
  ],
  stats: [
    { value: "28+", label: "Public Repos", accent: "#bef264" },
    { value: "20+", label: "Shipped Builds", accent: "#a855f7" },
    { value: "10+", label: "Languages & Frameworks", accent: "#22d3ee" },
    { value: "95%", label: "JS / TS Mastery", accent: "#ff2a5f" },
  ],
  bioLead:
    "B.Tech CSE '24 engineer from Calcutta Institute of Engineering & Management, building high-velocity full-stack web apps, AI-driven products, and spatial interfaces that make users stop scrolling.",
  gitLog: [
    {
      hash: "9f3a1c",
      date: "RIGHT NOW",
      message: "feat: shipping EMOTIQ-2.0 — AI mood-driven recommendations + Super Admin Console",
      color: "#bef264",
    },
    {
      hash: "4d8e2b",
      date: "THIS SPRINT",
      message: "perf: leveling up Next.js App Router, Three.js WebGL & TypeScript systems",
      color: "#a855f7",
    },
    {
      hash: "7c1b09",
      date: "2024–2025",
      message: "work: full-stack engineering @ Zycon Infotech & My Job Grow (React, Node, Socket.IO)",
      color: "#22d3ee",
    },
    {
      hash: "0a0001",
      date: "2021",
      message: "init: wrote first C++ & JS lines — locked in ever since",
      color: "#ff2a5f",
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "emotiq-2",
    title: "EMOTIQ-2.0",
    tagline: "AI Emotion-Driven Recommendation Engine",
    description:
      "AI-powered mood-driven platform delivering personalized movie, book, and wellness picks based on real-time emotional state, paired with a dedicated Super Admin Console.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Multi-AI APIs", "Cloudflare Workers"],
    features: [
      "Real-time mood detection & personalized AI curation",
      "Multi-provider AI orchestration pipeline",
      "Dedicated Super Admin analytics & moderation console",
      "Deployed on edge Workers for low-latency responses",
    ],
    github: "https://github.com/indrajit447/EMOTIQ-2.0",
    demo: "https://emotiq-2-0.naskarindrajit557.workers.dev/",
    badge: "FLAGSHIP AI",
    accent: "#bef264",
    metrics: "Multi-AI + Admin Console",
  },
  {
    id: "fullstack-chat",
    title: "Real-Time Chat Matrix",
    tagline: "Socket.IO Instant Messaging & Presence",
    description:
      "Full-stack real-time messaging suite featuring instant socket rooms, online/offline presence indicators, media/file sharing, and persistent message history.",
    technologies: ["React", "Node.js", "Socket.IO", "Express.js", "MongoDB", "JWT"],
    features: [
      "Sub-50ms bidirectional messaging via Socket.IO",
      "Group channels & live online presence indicators",
      "File sharing & persistent encrypted chat history",
      "Responsive mobile-first dark UI",
    ],
    github: "https://github.com/indrajit447/fullstack-chat-app",
    badge: "REALTIME",
    accent: "#22d3ee",
    metrics: "WebSockets + Auth",
  },
  {
    id: "docs-mini",
    title: "Docs Mini Physics Lab",
    tagline: "Framer Motion Draggable Spatial Canvas",
    description:
      "Interactive floating notes playground engineered with spring physics, bounded drag constraints, and snappy Gen-Z micro-interactions.",
    technologies: ["React", "Framer Motion", "Tailwind CSS", "Physics UI"],
    features: [
      "Fluid spring-physics card dragging & collision bounds",
      "Zero-jank GPU-accelerated transforms",
      "Live note creation & priority color tags",
    ],
    github: "https://github.com/indrajit447/docs-mini-pp",
    demo: "https://docs-mini-pp.vercel.app",
    badge: "MOTION UI",
    accent: "#a855f7",
    metrics: "60fps Physics",
  },
  {
    id: "blogging-app",
    title: "Full-Stack Blogging Platform",
    tagline: "Modern Publishing & Editorial Engine",
    description:
      "End-to-end publishing platform built for creators with rich article authoring, clean typography, and dynamic content feeds.",
    technologies: ["JavaScript", "React", "Node.js", "MongoDB", "Vercel"],
    features: [
      "Rich post creation, editing & feed discovery",
      "Clean SEO-friendly reading experience",
      "Production deployment on Vercel",
    ],
    github: "https://github.com/indrajit447/BloggingApp",
    demo: "https://blogging-app-umber.vercel.app",
    badge: "PRODUCTION",
    accent: "#ff2a5f",
    metrics: "Live on Vercel",
  },
  {
    id: "realtime-tracker",
    title: "Realtime Geo-Tracker",
    tagline: "Live GPS Telemetry & Map Streaming",
    description:
      "Real-time location tracking utility streaming live coordinate updates over WebSockets onto an interactive map canvas.",
    technologies: ["JavaScript", "Node.js", "Socket.IO", "Geolocation API"],
    features: [
      "Live coordinate broadcasting & multi-device pins",
      "Low-overhead WebSocket telemetry loop",
    ],
    github: "https://github.com/indrajit447/Realtime_tracker",
    badge: "TELEMETRY",
    accent: "#f59e0b",
    metrics: "Live Socket Stream",
  },
  {
    id: "rn-scanner",
    title: "React Native Scanner",
    tagline: "Cross-Platform Mobile QR & Barcode Utility",
    description:
      "Fast mobile scanner built with React Native for instant camera-based code recognition and action dispatch.",
    technologies: ["React Native", "JavaScript", "Mobile Camera API"],
    features: [
      "Instant QR & barcode detection pipeline",
      "Native mobile ergonomics & clean feedback",
    ],
    github: "https://github.com/indrajit447/reactnative_scanner",
    badge: "MOBILE",
    accent: "#10b981",
    metrics: "iOS & Android",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Zycon Infotech Private Limited",
    role: "Software & Full-Stack Developer",
    duration: "Current",
    location: "Kolkata / Hybrid",
    type: "Full-Time",
    status: "ACTIVE",
    description:
      "Building scalable production web platforms, high-converting user experiences, and SEO-optimized full-stack architectures.",
    achievements: [
      "Architecting full-stack web features with React, Next.js, Node.js, and modern databases",
      "Optimizing Core Web Vitals, technical SEO, and bundle delivery pipelines",
      "Collaborating across product and engineering sprints to ship reliable releases",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "SEO", "MongoDB"],
    accent: "#bef264",
  },
  {
    company: "My Job Grow",
    role: "Full Stack Developer",
    duration: "Sep 2024 – Present",
    location: "Remote",
    type: "Internship",
    status: "ACTIVE",
    description:
      "Developing comprehensive MERN & real-time web solutions with responsive interfaces and scalable REST APIs.",
    achievements: [
      "Developed responsive user interfaces using React and Tailwind CSS",
      "Built robust backend APIs using Node.js and MongoDB",
      "Implemented real-time features with Socket.IO for enhanced user engagement",
      "Led Git-based collaboration workflows for efficient team coordination",
    ],
    technologies: ["React", "Node.js", "MongoDB", "Socket.IO", "Tailwind CSS", "Git"],
    accent: "#22d3ee",
  },
  {
    company: "MotionCut",
    role: "Web Developer",
    duration: "Aug 2024 – Oct 2024",
    location: "Remote",
    type: "Internship",
    status: "COMPLETED",
    description:
      "Focused on high-performance web applications with measurable speed gains and UI polish.",
    achievements: [
      "Improved application load time by 20% through asset and rendering optimization",
      "Resolved 50+ bugs across UI states and API integrations",
      "Delivered responsive interfaces with React and modern CSS frameworks",
    ],
    technologies: ["React", "JavaScript", "CSS3", "HTML5", "Bootstrap"],
    accent: "#a855f7",
  },
];

export const EDUCATION = [
  {
    institution: "Maulana Abul Kalam Azad University of Technology (MAKAUT)",
    campus: "Calcutta Institute of Engineering and Management (CIEM)",
    degree: "B.Tech in Computer Science & Engineering",
    duration: "2020 – 2024",
    badge: "B.Tech CSE",
    highlights: [
      "Best Project Award for AI Recommendation System",
      "Specialized in Web Architecture, Algorithms & Databases",
      "Technical Lead & Active Builder across college tech events",
    ],
    accent: "#a855f7",
  },
  {
    institution: "Bakhrahat High School",
    campus: "Bakhrahat, West Bengal",
    degree: "Higher Secondary Education (Science)",
    duration: "2019 – 2020",
    badge: "Science Stream",
    highlights: [
      "Mathematics & Computer Science focus",
      "Science Olympiad & Programming Club participant",
    ],
    accent: "#22d3ee",
  },
];

export const CERTIFICATIONS = [
  {
    title: "AWS Cloud Fundamentals",
    issuer: "Amazon Web Services",
    date: "2023",
    credentialId: "AWS-CF-2023-001",
    skills: ["Cloud Computing", "AWS Core Services", "Security", "Infrastructure"],
    accent: "#f59e0b",
  },
  {
    title: "Cybersecurity Virtual Experience",
    issuer: "JPMorgan Chase & Co.",
    date: "Jan 2023",
    credentialId: "JPMC-CS-2023-447",
    skills: ["Threat Analysis", "Risk Assessment", "Security Frameworks"],
    accent: "#22d3ee",
  },
];

export const SKILLS: SkillNode[] = [
  { name: "Next.js", level: 90, category: "Frontend", experience: "1+ yrs", tagline: "App Router, SSR & Edge", color: "#ffffff" },
  { name: "React / RN", level: 92, category: "Frontend", experience: "1.5+ yrs", tagline: "Web & Mobile UI", color: "#22d3ee" },
  { name: "Three.js / R3F", level: 82, category: "Frontend", experience: "Spatial 3D", tagline: "WebGL Shaders & Scenes", color: "#a855f7" },
  { name: "Tailwind + Motion", level: 92, category: "Frontend", experience: "1.5+ yrs", tagline: "Gen-Z Micro-interactions", color: "#bef264" },
  { name: "Node.js", level: 88, category: "Backend & AI", experience: "1+ yrs", tagline: "Event-driven APIs", color: "#10b981" },
  { name: "Express + Socket.IO", level: 86, category: "Backend & AI", experience: "1+ yrs", tagline: "Realtime WebSockets", color: "#22d3ee" },
  { name: "AI APIs & Agents", level: 85, category: "Backend & AI", experience: "EMOTIQ-2.0", tagline: "LLM Orchestration", color: "#bef264" },
  { name: "PHP", level: 78, category: "Backend & AI", experience: "Production", tagline: "Server-side Web", color: "#818cf8" },
  { name: "MongoDB", level: 84, category: "Data & Cloud", experience: "1+ yrs", tagline: "NoSQL Aggregation", color: "#10b981" },
  { name: "MySQL / Postgres", level: 80, category: "Data & Cloud", experience: "1+ yrs", tagline: "Relational Schemas", color: "#38bdf8" },
  { name: "Docker & Redis", level: 76, category: "Data & Cloud", experience: "DevOps", tagline: "Containers & Caching", color: "#f43f5e" },
  { name: "AWS & Cloudflare", level: 80, category: "Data & Cloud", experience: "Certified", tagline: "Workers & Cloud Infra", color: "#f59e0b" },
  { name: "TypeScript", level: 88, category: "Languages & Tools", experience: "Strict TS", tagline: "End-to-End Type Safety", color: "#3b82f6" },
  { name: "JavaScript (ES6+)", level: 95, category: "Languages & Tools", experience: "2+ yrs", tagline: "Async & Functional JS", color: "#eab308" },
  { name: "C / C++", level: 85, category: "Languages & Tools", experience: "3+ yrs", tagline: "DSA & Systems", color: "#ff2a5f" },
  { name: "Python", level: 80, category: "Languages & Tools", experience: "1+ yrs", tagline: "ML & Automation", color: "#a855f7" },
];
