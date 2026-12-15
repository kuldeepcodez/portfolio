// ============================================================
// PORTFOLIO DATA — Your single source of truth.
// Edit this file to update any content on the site.
// Components automatically reflect your changes.
//
// Reference: profile-data/PROFILE_REFERENCE.md for career history
// ============================================================

export const personal = {
  name: "Kuldeep Kumar",
  role: "Full-stack developer",
  // Shown in the hero. Update once a year.
  experience: "4 years",
  location: "Mohali, Punjab, India",
  email: "kuldeepcodez@gmail.com",
  // Adds "Available for new work" to the hero when true.
  availableForWork: false,
  // View counter key for countapi.mileshilliard.com
  counterKey: "kuldeepcodez-portfolio",
  summary:
    "I build and run web systems: warehouse stock, dental staffing, payments, calls and SMS. Mostly in Laravel, Node.js and React.",
  bio: [
    "I'm a software developer at enAct eServices in Mohali. I joined in 2022 writing PHP. Now I often take a project the whole way: database, API, interface, server and the support afterwards.",
    "Much of that work connects to other systems, such as Stripe for payments and Twilio for calls and SMS. When I look after code someone else wrote, I reproduce the bug and find its cause before I change anything.",
  ],
  socials: [
    { label: "GitHub", url: "https://github.com/kuldeepcodez" },
    { label: "LinkedIn", url: "https://linkedin.com/in/kuldeepcodez" },
  ],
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
  outcome: string;
  challenge: string;
  solution: string;
  tech: string[];
  links: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    id: "snf-inout",
    title: "SNF Inout",
    subtitle: "Tracks fruit containers in and out of S&F Produce Group's facility.",
    role: "Sole developer, including DevOps",
    year: "2024 to now",
    outcome: "In production, and I still support it.",
    challenge:
      "The facility needed a live, accurate record of which containers had arrived and which had left.",
    solution:
      "I built the Laravel backend and the React interface, then set up the AWS servers and the deployment pipeline.",
    tech: ["Laravel", "React", "MySQL", "AWS", "Linux", "CI/CD"],
    links: [],
  },
  {
    id: "snf-warehouse",
    title: "SNF Warehouse",
    subtitle: "Stock levels, material flow and storage locations for S&F Produce Group.",
    role: "Sole developer, including DevOps",
    year: "2024 to now",
    outcome: "Delivered and running, with ongoing support from me.",
    challenge:
      "Staff needed to update stock quickly without the numbers drifting from what was on the floor.",
    solution:
      "I built an inventory log on Laravel APIs with a React interface for warehouse staff, and deployed it on AWS with continuous delivery.",
    tech: ["Laravel", "React", "MySQL", "AWS", "Linux", "CI/CD"],
    links: [],
  },
  {
    id: "btg-global",
    title: "BTG Global",
    subtitle: "Matches dental professionals with offices for temporary and permanent work.",
    role: "Backend developer",
    year: "2022 to now",
    outcome:
      "More than three years of feature work on a live system, with no major production incident traced to my changes.",
    challenge:
      "Dental offices rely on the platform every day, so new features can't interrupt it.",
    solution:
      "I build features, tune database queries and fix production issues, working with the client's team from planning to release.",
    tech: ["PHP", "Laravel", "MySQL", "AWS", "Linux"],
    links: [{ label: "Visit btgglobal.ca", url: "https://btgglobal.ca" }],
  },
  {
    id: "twilio-app",
    title: "Twilio calls and SMS",
    subtitle: "A communication platform for routing calls and sending messages.",
    role: "Sole backend developer",
    year: "2023 to 2024",
    outcome: "Every milestone completed. It handles live calls and SMS.",
    challenge:
      "Twilio reports call and message status through webhooks that can arrive late, twice or out of order.",
    solution:
      "I wrote a Node.js backend that can safely process the same event twice, retries failures and reconciles delivery status.",
    tech: ["Node.js", "Twilio", "MySQL"],
    links: [],
  },
  {
    id: "task-runner",
    title: "Task Runner",
    subtitle: "A marketplace in Germany for booking local handymen.",
    role: "Developer, working with the client's team",
    year: "2023 to 2024",
    outcome: "Features delivered on schedule, with good feedback from the client.",
    challenge:
      "The client already had developers in Germany and needed someone who could join them and deliver from India.",
    solution:
      "I joined their daily meetings, agreed the technical details directly with their developers and built features from their roadmap.",
    tech: ["Node.js", "React", "MySQL"],
    links: [{ label: "Visit taskrunner.de", url: "https://taskrunner.de/" }],
  },
  {
    id: "m4m",
    title: "Music for Music (M4M)",
    subtitle: "A music streaming platform with social features.",
    role: "Full-stack developer",
    year: "2024 to now",
    outcome: "Stable in production, with fewer open bugs and new features still shipping.",
    challenge: "A large existing codebase needed bug fixes and new features at the same time.",
    solution:
      "I trace each bug through the full stack to its source, and build new features in the patterns the code already uses.",
    tech: ["Node.js", "Angular", "MySQL", "AWS"],
    links: [],
  },
  {
    id: "tpc",
    title: "TPC",
    subtitle: "Support, bug fixes and new features for a live platform.",
    role: "Full-stack developer",
    year: "2024 to now",
    outcome: "Regular fixes and features, and a stable platform through 2026.",
    challenge: "People use the platform while it's being changed.",
    solution:
      "I reproduce each reported bug, find the cause and fix it there. New features are kept small enough to release safely.",
    tech: ["PHP", "Laravel", "Node.js", "MySQL", "Angular"],
    links: [{ label: "Visit tpcreconcars.com.my", url: "https://www.tpcreconcars.com.my/" }],
  },
  {
    id: "spendpal",
    title: "SpendPal",
    subtitle: "A personal finance tracker.",
    role: "Sole developer",
    year: "2022 to 2023",
    outcome: "One of the first products I took from database design to deployment on my own.",
    challenge: "One developer had to cover the API, database, login and interface.",
    solution:
      "I worked in order: requirements, schema, API, frontend, testing, deployment.",
    tech: ["PHP", "Laravel", "MySQL", "JavaScript"],
    links: [],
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
    company: "enAct eServices",
    role: "Software developer",
    period: "Sep 2022 to now",
    type: "Full-time",
    description:
      "I started as a PHP developer and now work across Laravel, Node.js, React, Angular and AWS. I've delivered more than 15 projects, many of them as the only developer, and I support several platforms that are live today.",
  },
  {
    id: "omninos",
    company: "Omninos Solutions",
    role: "Intern",
    period: "Jan to Jun 2022",
    type: "Internship",
    description:
      "My first job in software. I learned to read a production PHP codebase and add features to it safely.",
  },
];

// ============================================================
// SKILLS — Add or remove items within each group.
// Each group is shown as one row.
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
    "React",
    "Angular",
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
    degree: "B.Tech, Computer Science and Engineering",
    period: "2018 to 2022",
  },
];

// ============================================================
// CERTIFICATIONS — Listed beside Education.
// ============================================================

export const certifications = [
  "Frontend Fundamentals",
  "Learning SQL Programming",
  "Learning Python",
];
