export type Service = { path: string; title: string; description: string };
export type Project = {
  category: "fun" | "client" | "engineering";
  title: string;
  subtitle: string;
  description: string;
  stack: string;
  href: string;
  action: string;
  status: string;
  links?: { label: string; href: string }[];
};

export const services: Service[] = [
  {
    path: "./services/wordpress-twig",
    title: "Custom WordPress & Twig",
    description:
      "Bespoke themes, modular Twig templates, custom post types, and plugins built for SEO, editorial workflows, and fast page loads.",
  },
  {
    path: "./services/fullstack-apps",
    title: "React, Next.js & Node.js",
    description:
      "End-to-end web applications and RESTful APIs engineered with component-based UIs, clean state management, and reliable CI/CD delivery.",
  },
  {
    path: "./services/performance",
    title: "Database & Speed Audits",
    description:
      "MySQL and Oracle SQL query tuning, Redis caching layers, and technical refactoring to eliminate bottlenecks on live platforms.",
  },
];

export const projects: Project[] = [
  { category: "fun", title: "HTMX Node Video Downloader", subtitle: "htmx-node-video-downloader-production.up.railway.app", description: "Web app built with HTMX and Node.js to download videos from YouTube, Instagram, and Facebook, packaged as a Docker container.", stack: "Node.js • HTMX • Docker", href: "https://htmx-node-video-downloader-production.up.railway.app/", action: "Live app", status: "LIVE", links: [
    { label: "Live app", href: "https://htmx-node-video-downloader-production.up.railway.app/" },
    { label: "GitHub", href: "https://github.com/mi-tec/htmx-node-video-downloader" },
    { label: "Docker", href: "https://github.com/mi-tec/htmx-node-video-downloader/pkgs/container/htmx-node-video-downloader" },
  ] },
  {
    category: "client",
    title: "Epic Sri Lanka Holidays",
    subtitle: "epicsrilankaholidays.com",
    description:
      "Custom travel and itinerary platform built for high organic search visibility, responsive mobile browsing, and fast booking inquiries.",
    stack: "WordPress • Custom Theme",
    href: "https://epicsrilankaholidays.com",
    action: "Inspect site",
    status: "LIVE",
  },
  {
    category: "client",
    title: "Boutique Collection by Amaya",
    subtitle: "boutiquecollectionbyamaya.com",
    description:
      "Luxury hospitality web showcase with bespoke WordPress post types, cross-browser polish, and streamlined property discovery.",
    stack: "WordPress • Hospitality",
    href: "https://boutiquecollectionbyamaya.com",
    action: "Inspect site",
    status: "LIVE",
  },
  {
    category: "client",
    title: "Energy Alliance",
    subtitle: "energyalliance.org",
    description:
      "Content-driven organization platform built with reusable template architecture for rapid editorial publishing and global reach.",
    stack: "WordPress • Templates",
    href: "https://energyalliance.org",
    action: "Inspect site",
    status: "LIVE",
  },
  {
    category: "client",
    title: "What We Owe The Future",
    subtitle: "whatweowethefuture.com",
    description:
      "Editorial publication and campaign site engineered for crisp typography, high traffic resilience, and clean content management.",
    stack: "WordPress • Twig",
    href: "https://whatweowethefuture.com",
    action: "Inspect site",
    status: "LIVE",
  },
  {
    category: "client",
    title: "The Chicago School — Giving",
    subtitle: "giving.thechicagoschool.edu",
    description:
      "Higher education philanthropy portal featuring custom backend integrations, accessible UI patterns, and reliable donor flows.",
    stack: "WordPress • Plugins",
    href: "https://giving.thechicagoschool.edu",
    action: "Inspect site",
    status: "LIVE",
  },
  {
    category: "engineering",
    title: "Loan Origination System",
    subtitle: "XGEN Group • Enterprise Fintech",
    description:
      "Engineered Node.js backend services, optimized Oracle SQL stored procedures, and added Redis caching to boost responsiveness with React.js UIs.",
    stack: "Node.js • React • Redis",
    href: "#contact",
    action: "Request details",
    status: "FINTECH",
  },
  {
    category: "engineering",
    title: "Salon Booking System",
    subtitle: "Dual-Stack Web Application",
    description:
      "Appointment scheduling platform implemented across two architectures: Go with HTMX for hypermedia speed, and Next.js for React workflows.",
    stack: "Go • HTMX • Next.js",
    href: "https://github.com/mi-tec",
    action: "View GitHub",
    status: "FULL-STACK",
  },
  {
    category: "engineering",
    title: "Helper Git (Rust TUI)",
    subtitle: "github.com/mi-tec",
    description:
      "Terminal-based Git interface inspired by LazyGit, built in Rust with a focus on keyboard-driven developer ergonomics.",
    stack: "Rust • CLI",
    href: "https://github.com/mi-tec",
    action: "View GitHub",
    status: "RUST CLI",
  },
];

export const experience = [
  {
    role: "Senior Software Engineer — XGEN Group",
    dates: "Aug 2023 – Aug 2025",
    description:
      "Built Node.js services, React.js interfaces, Oracle SQL procedures, and Redis caching for a large-scale fintech Loan Origination System.",
  },
  {
    role: "Software Engineer — DxDy SmallAxe",
    dates: "Jan 2022 – Jan 2023",
    description:
      "Delivered end-to-end WordPress solutions using Twig modular templates, custom post types, and cross-browser responsive builds.",
  },
  {
    role: "Senior Web Developer — EmarketingEYE",
    dates: "May 2016 – Jan 2022",
    description:
      "Delivered ~20 custom, SEO-optimized WordPress client websites, built custom APIs and plugins, and mentored junior developers.",
  },
];

export const technologyGroups = [
  { title: "[languages]", items: ["JavaScript (ES6+)", "SQL", "Rust", "Go", "HTML5 / CSS3"] },
  { title: "[frameworks_and_cms]", items: ["WordPress", "Twig", "Node.js", "React.js", "Next.js", "HTMX"] },
  { title: "[databases_and_ops]", items: ["MySQL", "Oracle SQL", "Redis", "REST APIs", "CI/CD"] },
];
