// ============================================================
// PORTFOLIO DATA — Your single source of truth.
// Edit this file to update any content on the site.
// Components automatically reflect your changes.
//
// Reference: profile-data/PROFILE_REFERENCE.md for career history
// ============================================================

export const personal = {
  name: "Kuldeep Kumar",
  initials: "KK",
  role: "Full Stack Developer",
  tagline: "I build full-stack systems that ship reliably and scale without drama.",
  location: "Mohali, Punjab, India",
  email: "kuldeepcodez@gmail.com",
  website: "cv.kuldeepcodez.com",
  availableForWork: false,
  // View counter key for countapi.mileshilliard.com
  counterKey: "kuldeepcodez-portfolio",
  bio: [
    "I'm a software developer at enAct eServices, where I've spent the last four years building and shipping full-stack systems independently — from RESTful APIs and cloud infrastructure to frontend applications in React.",
    "My work lives across the backend-to-deployment spectrum. I've built payment integrations with Stripe, real-time communication systems with Twilio, IoT backends, and multi-tenant SaaS platforms — often as the sole developer responsible for both conception and delivery.",
    "I take quality seriously. Security, performance, and clean architecture aren't checkboxes for me — they're the baseline. I write code I'm comfortable defending in a code review a year later.",
  ],
  stats: [
    { label: "Years in industry", value: "4" },
    { label: "Projects shipped", value: "15+" },
    { label: "Systems in production", value: "10+" },
  ],
  socials: [
    { label: "GitHub", url: "https://github.com/kuldeepcodez" },
    { label: "LinkedIn", url: "https://linkedin.com/in/kuldeepcodez" },
  ],
  // custom editorial headings to make sections fully dynamic
  aboutHeading: {
    line1: "Builder by habit,",
    line2: "engineer by",
    italic: "principle."
  },
  contactHeading: {
    line1: "Let's build",
    line2: "something",
    italic: "good."
  }
};

// ============================================================
// PROJECTS — Add, remove, or reorder projects here.
// ============================================================

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  year: string;
  challenge: string;
  solution: string;
  outcome: string;
  tech: string[];
  links: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    id: "snf-inout",
    title: "SNF Inout",
    subtitle: "Real-time fruit container in/out movement tracking system",
    role: "Full-Stack Developer & DevOps (Solo)",
    year: "2024–Present",
    challenge:
      "Design and build a secure, real-time tracking system to monitor fruit container movements (in and out) for facility operations at S&F Produce Group, ensuring accurate inventory flow and traceability.",
    solution:
      "Architected the backend with Laravel, leveraging its robust authentication and request handling. Built the user interface in React.js for high responsiveness. Set up, deployed, and managed the complete application infrastructure and DevOps pipelines on AWS.",
    outcome:
      "System fully completed, deployed to production, and currently maintained under active post-launch support.",
    tech: ["Laravel", "React.js", "MySQL", "AWS", "Linux", "CI/CD"],
    links: [{ label: "Test Site", url: "https://io-test.sklfc.com/" }],
  },
  {
    id: "snf-warehouse",
    title: "SNF Warehouse",
    subtitle: "Inventory and warehouse management platform",
    role: "Full-Stack Developer & DevOps (Solo)",
    year: "2024–Present",
    challenge:
      "Develop a reliable warehouse inventory management application for S&F Produce Group to track material flow, stock levels, and storage locations with strong data integrity.",
    solution:
      "Constructed a database-backed inventory log on Laravel APIs, paired with a React.js interface for quick staff operations. Managed the deployment architecture on AWS and established continuous delivery pipelines.",
    outcome:
      "Platform delivered successfully and currently operating smoothly under support.",
    tech: ["Laravel", "React.js", "MySQL", "AWS", "Linux", "CI/CD"],
    links: [{ label: "Test Site", url: "https://wh-test.sklfc.com/" }],
  },
  {
    id: "m4m",
    title: "Music for Music (M4M)",
    subtitle: "Music streaming platform with social features",
    role: "Full-Stack Developer",
    year: "2024–Present",
    challenge:
      "Support and extend a growing music streaming platform — handling bug fixes across a complex codebase, shipping new features under tight timelines, and maintaining platform stability as the user base grows.",
    solution:
      "Diagnosed and resolved production bugs systematically, tracing issues through the full stack rather than patching surface symptoms. Delivered new features with minimal regression by writing against the existing architecture's grain rather than introducing new patterns unnecessarily.",
    outcome:
      "Platform remains stable in production. Bug backlog reduced significantly. New features shipped on schedule across the 2024–2026 period.",
    tech: ["Node.js", "Angular", "MySQL", "AWS"],
    links: [{ label: "Staging Site", url: "https://stage.music4good.org/" }],
  },
  {
    id: "twilio-app",
    title: "Twilio Call & SMS Platform",
    subtitle: "Real-time communication integration system",
    role: "Backend Developer (Solo)",
    year: "2023–2024",
    challenge:
      "Build a full communication platform integrating Twilio's voice calling and SMS APIs — handling call routing, message queuing, delivery status tracking, and webhook event processing reliably at scale.",
    solution:
      "Designed a Node.js event-driven backend that handles Twilio webhooks idempotently. Built robust retry logic and status reconciliation to handle the edge cases Twilio's async model creates.",
    outcome:
      "All project milestones completed. System handles live call and SMS traffic in production.",
    tech: ["Node.js", "Twilio", "MySQL"],
    links: [],
  },
  {
    id: "btg-global",
    title: "BTG Global",
    subtitle: "Enterprise dental staffing platform — connecting dental professionals with dental offices",
    role: "Backend Developer",
    year: "2022–Present",
    challenge:
      "Maintain and continuously enhance a live enterprise dental staffing platform used by dental offices and professionals for temporary and permanent placements — balancing new feature delivery against zero-disruption stability over 3+ years.",
    solution:
      "Developed and delivered new features, enhancements, and production fixes across the platform. Designed and optimised backend functionality, database queries, and application workflows to improve performance. Investigated and resolved production issues with minimal user disruption. Collaborated with stakeholders throughout the full development lifecycle.",
    outcome:
      "Production system maintained for 3+ years with consistent feature delivery and zero major production incidents attributable to my changes.",
    tech: ["PHP", "Laravel", "MySQL", "AWS", "Linux"],
    links: [{ label: "Live Site", url: "https://btgglobal.ca" }],
  },
  {
    id: "spendpal",
    title: "SpendPal",
    subtitle: "Personal finance tracking application",
    role: "Full-Stack Developer (Solo)",
    year: "2022–2023",
    challenge:
      "Deliver a complete personal finance tracking application independently — covering backend API, database design, authentication, and frontend — as one of the first independent projects in my career.",
    solution:
      "Built end-to-end using PHP/Laravel for the backend and a clean frontend interface. Established my own development workflow for independent ownership: requirements → schema → API → frontend → QA → deployment.",
    outcome:
      "Application delivered independently. Demonstrated I could own the full lifecycle of a product without requiring constant oversight.",
    tech: ["PHP", "Laravel", "MySQL", "JavaScript", "HTML", "CSS"],
    links: [],
  },
  {
    id: "tpc",
    title: "TPC",
    subtitle: "Platform support, bug fixes & new features",
    role: "Full-Stack Developer",
    year: "2024–Present",
    challenge:
      "Provide ongoing engineering support for TPC — triaging bugs, fixing production issues, and shipping new features without disrupting an active user base.",
    solution:
      "Established a structured approach to each bug report: reproduce first, understand root cause, fix at the source rather than at the symptom. New features scoped carefully to avoid scope creep and regression.",
    outcome:
      "Consistent delivery of bug fixes and feature additions. Platform remains stable in production through 2026.",
    tech: ["PHP", "Laravel", "Node.js", "MySQL", "Angular"],
    links: [{ label: "Live Site", url: "https://www.tpcreconcars.com.my/" }],
  },
  {
    id: "task-runner",
    title: "Task Runner",
    subtitle: "On-demand handyman services marketplace — Germany client",
    role: "Individual Developer (enAct eServices)",
    year: "2023–2024",
    challenge:
      "Build a platform that connects users with local handymen for on-demand tasks and services — similar to a handyman marketplace — for a Germany-based client with an existing developer team.",
    solution:
      "Worked as the individual developer representing enAct, directly embedded with the Germany client team. Handled daily meetings with the client and their in-house developers, managed technical communication, and delivered features aligned with their roadmap. Maintained clear documentation and ensured smooth cross-team coordination across time zones.",
    outcome:
      "Features delivered on schedule with consistent client satisfaction. Established strong working relationship with the Germany team through reliable communication and quality delivery.",
    tech: ["Node.js", "React.js", "MySQL"],
    links: [{ label: "Live Site", url: "https://taskrunner.de/" }],
  },
];

// ============================================================
// EXPERIENCE — Add, remove, or reorder roles here.
// ============================================================

export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  type: "Full-time" | "Contract" | "Freelance" | "Internship";
  description: string;
};

export const experiences: Experience[] = [
  {
    id: "enact",
    company: "enAct eServices Pvt Ltd",
    role: "Software Developer",
    period: "Sep 2022 — Present",
    type: "Full-time",
    description:
      "Four years of independent, full-stack delivery across 15+ projects in a professional services environment. Started as a PHP developer and progressively expanded into Node.js, Sequelize, JWT, Firebase, React, AWS infrastructure, Docker, and CI/CD — largely through necessity and curiosity. Most projects were owned solo, which built strong habits around system design, debugging, and client communication. Currently supporting multiple live platforms in production.",
  },
  {
    id: "omninos",
    company: "Omninos Solutions",
    role: "Intern",
    period: "Jan 2022 — Jun 2022",
    type: "Internship",
    description:
      "First professional role out of college. Worked as an intern building foundational skills in PHP-based web development — understanding how production codebases work, how to read existing code, and how to implement features safely under supervision.",
  },
];

// ============================================================
// SKILLS — Add or remove items within each group.
// Groups are displayed as tag clouds — no bars, no percentages.
// ============================================================

export const skills: Record<string, string[]> = {
  Backend: [
    "PHP",
    "Laravel",
    "Node.js",
    "Sequelize",
    "REST APIs",
    "JWT",
    "Firebase",
    "OpenAI API",
    "Twilio",
    "Stripe",
    "WebSockets",
  ],
  Frontend: [
    "React.js",
    "JavaScript",
    "HTML / CSS",
    "Bubble.io",
  ],
  "Cloud & DevOps": [
    "AWS",
    "Linux",
    "Docker",
    "Apache",
    "CI/CD",
  ],
  Databases: [
    "MySQL",
    "PostgreSQL",
    "Redis",
  ],
  Tools: [
    "Git",
    "VS Code",
    "Postman",
    "Cursor",
    "Antigravity",
    "Claude",
  ],
};

// ============================================================
// WRITING — Technical articles and notes.
// Add your articles here. Leave empty array if none yet.
// ============================================================

export type Article = {
  id: string;
  title: string;
  date: string;
  readTime: string;
  description: string;
  link?: string;
};

export const articles: Article[] = [];

// ============================================================
// EDUCATION — Shown at the bottom of the Experience section.
// ============================================================

export const education = [
  {
    id: "btech",
    institution: "Malout Institute of Management and Information Technology",
    degree: "Bachelor of Technology — Computer Science and Engineering",
    period: "2018 – 2022",
  },
];

// ============================================================
// CERTIFICATIONS — Listed in Skills or About section.
// ============================================================

export const certifications = [
  "Frontend Fundamentals",
  "Learning SQL Programming",
  "Learning Python",
];
