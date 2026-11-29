/*
 * Single source of truth for all site content.
 * Components only read from this file. Edit content here.
 * Source: dhruv-portfolio-data.md (collected from LinkedIn, 26 Nov 2026).
 * Search for TODO to see what still needs real content.
 */
import {
  siExpress,
  siFramer,
  siJavascript,
  siMongodb,
  siNetlify,
  siNextdotjs,
  siNodedotjs,
  siOpengl,
  siReact,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siVite,
  type SimpleIcon,
} from "simple-icons";

/* ───────────── Types ───────────── */

export type Tech = {
  name: string;
  icon?: SimpleIcon;
  /** short text used when there is no brand logo */
  glyph?: string;
};

export type Project = {
  slug: string;
  /** short card title */
  title: string;
  /** full project name (tooltip / alt text) */
  name: string;
  category: string;
  description: string;
  /** keys of TECH, shown as overlapping icons */
  stack: string[];
  status: { label: string; tone: "green" | "red" };
  live: string;
  /** cover image in /public; a placeholder box is shown until the file exists */
  cover: string;
  /** muted preview clip played on hover; ignored until the file exists */
  video: string;
  /** placeholder tint until the cover exists */
  tint: string;
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
  points: string[];
};

export type Certification = {
  title: string;
  issuer: string;
  /** SVG in /public/logos; a placeholder circle with the issuer initial is shown when missing */
  logo?: string;
  /** "Mon YYYY" */
  issued: string;
  credentialId?: string;
  url: string;
  skills?: string[];
};

/* ───────────── Site / profile ───────────── */

export const SITE = {
  title: "Dhruv Mehra · Creative Frontend & 3D Web Developer",
  year: 2026,
};

export const PROFILE = {
  name: "Dhruv Mehra",
  initials: "DM",
  photo: "/profile/profile-picture.jpeg",
  banner: "/profile/banner.mp4",
  // TODO: add a resume PDF and set the path, e.g. "/Dhruv-Mehra-Resume.pdf"
  resume: undefined as string | undefined,
  availability: "Open to opportunities",
  note: "Hire me",
  rotatingRoles: ["Creative Frontend Developer", "3D Web Developer", "MERN Developer"],
  staticRole: "Problem Solver",
  tagline: "Building immersive 3D experiences on the web, from shaders to scalable APIs.",
  location: "Delhi, India",
  email: "mehradhruv96@gmail.com",
  linkedin: "https://www.linkedin.com/in/dhruvmehra-dev/",
  building: {
    label: "Currently building",
    title: "AETHERIA",
    detail: "Scroll-driven 3D narrative, Next.js and R3F",
    url: "https://aetheria-astral-sanctuary.vercel.app/",
  },
};

/* ───────────── Tech ───────────── */

export const TECH: Record<string, Tech> = {
  react: { name: "React", icon: siReact },
  next: { name: "Next.js", icon: siNextdotjs },
  ts: { name: "TypeScript", icon: siTypescript },
  js: { name: "JavaScript", icon: siJavascript },
  three: { name: "Three.js", icon: siThreedotjs },
  r3f: { name: "React Three Fiber", glyph: "R3F" },
  tailwind: { name: "Tailwind CSS", icon: siTailwindcss },
  motion: { name: "Framer Motion", icon: siFramer },
  node: { name: "Node.js", icon: siNodedotjs },
  express: { name: "Express", icon: siExpress },
  mongo: { name: "MongoDB", icon: siMongodb },
  vite: { name: "Vite", icon: siVite },
  glsl: { name: "GLSL", icon: siOpengl },
  vercel: { name: "Vercel", icon: siVercel },
  netlify: { name: "Netlify", icon: siNetlify },
};

export const TECH_STACK = [
  "react",
  "next",
  "ts",
  "js",
  "three",
  "r3f",
  "tailwind",
  "motion",
  "node",
  "express",
  "mongo",
  "vite",
  "glsl",
  "vercel",
];

/* ───────────── Projects ───────────── */

const media = (slug: string) => ({
  cover: `/projects/${slug}/cover.jpg`,
  video: `/projects/${slug}/preview.mp4`,
});

const LIVE = { label: "Live", tone: "green" } as const;

export const PROJECTS: Project[] = [
  {
    slug: "aetheria",
    title: "Aetheria",
    name: "AETHERIA, The Astral Sanctuary",
    category: "3D Web Experience",
    description:
      "Interactive, scroll-driven 3D narrative journey through a 6th-century cliffside sanctuary, rendered in real time in the browser.",
    stack: ["next", "r3f", "three", "glsl"],
    status: LIVE,
    live: "https://aetheria-astral-sanctuary.vercel.app/",
    ...media("aetheria"),
    tint: "rgba(45, 110, 120, 0.35)",
  },
  {
    slug: "rivr-defi",
    title: "RIVR DeFi",
    name: "RIVR DeFi, Multi-Section Landing Platform",
    category: "Landing Platform",
    description:
      "Reverse-engineered a premium DeFi dashboard hero, then scaled it into a full multi-section landing platform, built without UI boilerplate.",
    stack: ["react", "ts", "tailwind", "motion"],
    status: LIVE,
    live: "https://fluid-asset-streams.vercel.app/",
    ...media("rivr-defi"),
    tint: "rgba(50, 90, 150, 0.35)",
  },
  {
    slug: "amphibious-combat-rig",
    title: "Amphibious Rig",
    name: "Amphibious Combat Rig 3D",
    category: "3D Simulation",
    description:
      "Real-time 3D tactical tank simulation with land and water physics, skeletal animation and procedural audio.",
    stack: ["react", "r3f", "three", "ts"],
    status: LIVE,
    live: "https://amphibious-combat-rig-3d.vercel.app/",
    ...media("amphibious-combat-rig"),
    tint: "rgba(95, 110, 70, 0.35)",
  },
  {
    slug: "aero-hydro-rig",
    title: "Aero-Hydro Rig",
    name: "Aero-Hydro Heavy Rig, MK-VIII 3D Telemetry",
    category: "3D Telemetry",
    description:
      "3D hovercraft telemetry simulation combining interactive graphics with procedural audio and a marine dashboard.",
    stack: ["react", "r3f", "three", "tailwind"],
    status: LIVE,
    live: "https://6ad4c7e894d2751d80468f81--deluxe-beijinho-55f7e7.netlify.app/",
    ...media("aero-hydro-rig"),
    tint: "rgba(40, 105, 135, 0.35)",
  },
  {
    slug: "lotus-elise",
    title: "Lotus Elise Rig",
    name: "Lotus Elise 3D Telemetry & Workshop Rig",
    category: "3D Workshop",
    description:
      "Arcade-style industrial cockpit around a 434.9k-triangle Lotus Elise model, running at 60 FPS in the browser.",
    stack: ["react", "r3f", "three", "vite"],
    status: LIVE,
    live: "https://lotus-elise-3d-telemetry.vercel.app/",
    ...media("lotus-elise"),
    tint: "rgba(150, 100, 45, 0.32)",
  },
];

/** Cards shown before "Show all projects" is pressed. */
export const PROJECTS_VISIBLE = 4;

/* ───────────── Experience ───────────── */

export const EXPERIENCE: Experience[] = [
  {
    role: "Software Engineering Job Simulation",
    company: "Deloitte · Virtual internship · Remote",
    period: "Feb 2026",
    description:
      "Built enterprise-level solutions in a software engineering simulation, from client blueprints to dashboard strategy.",
    points: [
      "Analyzed client infrastructure blueprints to compile structured development proposals",
      "Designed scalable software and dashboard strategies for high-throughput frontend data",
      "Worked on core engineering workflows around performance constraints and requirements mapping",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Prodigy InfoTech · New Delhi · Remote",
    period: "May 2025 - Jun 2025",
    description:
      "Built responsive UIs and modular components, tuned frontend performance and integrated REST API data.",
    points: [
      "Built responsive UIs and modular components with HTML5, CSS3, JavaScript (ES6+) and Tailwind CSS",
      "Added client-side validation and integrated REST API data",
      "Awarded a Letter of Recommendation for work ethic, initiative and independently managing frontend deployments",
    ],
  },
];

/* ───────────── Certifications ───────────── */

/** Newest first. Logos: MongoDB from simple-icons, IBM from simple-icons v12 (removed in v13), Deloitte not in simple-icons. */
export const CERTIFICATIONS: Certification[] = [
  {
    title: "Building AI-Powered Search with MongoDB Vector Search",
    issuer: "MongoDB",
    logo: "/logos/mongodb.svg",
    issued: "Mar 2026",
    url: "https://www.credly.com/badges/8dc1281e-09ea-4300-81f8-345c0f6093d1",
    skills: ["Generative AI for Web Developers", "AI Application Development"],
  },
  {
    title: "From Relational Model (SQL) to MongoDB's Document Model",
    issuer: "MongoDB",
    logo: "/logos/mongodb.svg",
    issued: "Mar 2026",
    url: "https://www.credly.com/badges/28e2aa38-6245-4e3f-9687-561ef3b3f7f6",
  },
  {
    title: "Deloitte Australia – Technology Job Simulation",
    issuer: "Forage (Deloitte)",
    issued: "Feb 2026",
    credentialId: "hR4etuRRHz9seySzK",
    url: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/udmxiyHeqYQLkTPvf_9PBTqmSxAf6zZTseP_69896fb4c4c1a076720802e2_1770620759420_completion_certificate.pdf",
  },
  {
    title: "Web Development Fundamentals",
    issuer: "IBM",
    logo: "/logos/ibm.svg",
    issued: "Jul 2025",
    url: "https://www.credly.com/badges/71cdaf4d-7994-485c-ba9c-c7728b0f28a2",
  },
];

/* ───────────── Quote ───────────── */

// TODO: replace with a quote Dhruv picks
export const QUOTE = {
  text: "Simplicity is prerequisite for reliability.",
  author: "Edsger W. Dijkstra",
};

/* ───────────── Footer ───────────── */

export const FOOTER = {
  label: "Have a project in mind?",
  cta: "Let's talk",
  blurb: "Building immersive interfaces and 3D worlds for the web, and the APIs behind them, from Delhi.",
  rights: "All rights reserved.",
  signoff: "Designed & built with intention.",
};

/* ───────────── Navigation ───────────── */

export const NAV = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export type NavId = (typeof NAV)[number]["id"];
