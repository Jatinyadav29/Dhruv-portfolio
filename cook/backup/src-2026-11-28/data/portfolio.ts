/*
 * ──────────────────────────────────────────────────────────────
 *  Single source of truth for ALL site content.
 *  Components only read from this file — edit content here.
 *  Source: dhruv-portfolio-data.md (collected from LinkedIn, 26 Nov 2026).
 *  Anything not in that file is left empty and marked with a TODO.
 * ──────────────────────────────────────────────────────────────
 */
import {
  siExpress,
  siFigma,
  siFramer,
  siGit,
  siHtml5,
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
  siWebgl,
  type SimpleIcon,
} from "simple-icons";

/* ───────────────────────── Types ───────────────────────── */

export type Tech = {
  name: string;
  /** brand logo from simple-icons */
  icon?: SimpleIcon;
  /** short text shown in the tile when there is no logo */
  glyph?: string;
  /** tile background override (hex) */
  bg?: string;
};

export type Profile = {
  name: string;
  /** shown in the avatar placeholder box */
  initials: string;
  /** full headline, used for meta / about */
  headline: string;
  /** phrases cycled under the name (taken from the headline) */
  roles: string[];
  location: string;
  timeZone: string;
  timeZoneLabel: string;
  email: string;
  linkedin: string;
  /** profile photo path in /public — shows a placeholder box until the file exists */
  photo: string;
  /** banner video path in /public — gradient is shown when empty or missing */
  bannerVideo?: string;
  /** resume PDF path — the Resume chip/command is hidden when empty */
  resume?: string;
  resumeFileName?: string;
  /** green "available" pill next to location — hidden when empty */
  availability?: string;
  /** handwritten note beside the avatar (xl screens) — hidden when empty */
  note?: string;
};

export type SkillGroup = {
  title: string;
  /** rendered as icon tiles */
  tiles?: Tech[];
  /** rendered as dashed pills */
  pills?: string[];
};

export type Education = {
  degree: string;
  school: string;
  period: string;
  detail?: string;
};

export type WorkExperience = {
  role: string;
  org: string;
  /** e.g. "Virtual internship" */
  type?: string;
  period: string;
  duration?: string;
  location?: string;
  points: string[];
  /** name of a related credential, shown as a small note */
  credential?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  /** issue date — hidden when empty */
  date?: string;
  description?: string;
  /** link to the credential — button hidden when empty */
  url?: string;
  /** what the button says, e.g. "View credential" */
  urlLabel?: string;
};

export type ProjectMedia = {
  /** framed image on the home card + video poster (placeholder box if missing) */
  cover: string;
  /** demo clip on the detail page (placeholder box if missing) */
  video?: string;
  /** screenshots on the detail page */
  images: string[];
};

export type Project = {
  slug: string;
  name: string;
  /** small uppercase label above the name — hidden when empty */
  tag?: string;
  /** green status pill — hidden when empty */
  status?: string;
  /** one-liner for the home page card */
  brief: string;
  summary: string;
  points: string[];
  stack: string[];
  live?: string;
  featured?: boolean;
  media: ProjectMedia;
};

export type SectionId = "top" | "stack" | "education" | "projects" | "experience" | "certifications";
export type NavIcon = "home" | "layers" | "cap" | "folder" | "briefcase" | "award";

export type Section = {
  id: SectionId;
  /** heading shown on the page */
  title: string;
  /** label in the nav dock tooltip + command palette */
  navLabel: string;
  icon: NavIcon;
};

export type Contact = {
  heading: string;
  blurb?: string;
  emailButton: string;
  linkedinButton: string;
};

export type Site = {
  /** <title> / OG title — keep in sync with index.html */
  title: string;
  description: string;
  footerPress: string;
  footerHint: string;
};

/* ───────────────────────── Site ───────────────────────── */

export const SITE: Site = {
  title: "Dhruv Mehra — Creative Frontend & 3D Web Developer",
  description:
    "Dhruv Mehra — Creative Frontend & 3D Web Developer from Delhi, India. React, Next.js, Three.js, React Three Fiber, WebGL and GLSL.",
  footerPress: "Press",
  footerHint: "to navigate",
};

/* ───────────────────────── Profile ───────────────────────── */

export const PROFILE: Profile = {
  name: "Dhruv Mehra",
  initials: "DM",
  // Positioning suggested in the MD (all listed projects are frontend / 3D).
  // Original LinkedIn headline: "Backend-Focused MERN Developer | Node.js • Express • MongoDB | ..."
  headline: "Creative Frontend & 3D Web Developer",
  // Phrases cycled under the name — all taken from the MD's skills.
  roles: ["Creative Frontend Developer", "3D Web Developer", "Three.js • React Three Fiber", "MERN Stack"],
  location: "Delhi, India",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  email: "mehradhruv96@gmail.com",
  linkedin: "https://www.linkedin.com/in/dhruvmehra-dev/",
  // TODO: profile photo not collected — get the original file from Dhruv and save it here.
  photo: "/profile.jpg",
  // TODO: no banner video provided — add a file to /public and set the path (e.g. "/banner.mp4").
  bannerVideo: undefined,
  // TODO: resume PDF not provided (optional) — add to /public and set e.g. "/Dhruv-Mehra-Resume.pdf".
  resume: undefined,
  resumeFileName: "Dhruv-Mehra-Resume.pdf",
  // TODO: availability not in the MD (e.g. "Open to internships & SDE roles") — confirm with Dhruv.
  availability: undefined,
  // TODO: optional handwritten note beside the avatar — none provided.
  note: undefined,
};

/** About — paragraphs from the MD, verbatim. */
export const ABOUT: string[] = [
  "I'm a MERN-focused developer with a strong foundation in frontend engineering and a growing specialization in backend development. I enjoy transforming ideas into visually engaging, responsive, and high-performance digital experiences while building scalable and efficient backend systems.",
  "Over the past few months, I've focused on developing end-to-end projects — from polished UI implementations to API-driven applications — gaining hands-on experience in REST API design, backend integration, performance optimization, and user-centric problem solving.",
  "I'm equally passionate about Data Structures & Algorithms, as they help me approach problems logically and write efficient, optimized, and maintainable code for real-world applications.",
];

/* ───────────────────────── Sections / nav ───────────────────────── */

/** Page sections in order. Drives headings, the nav dock and the command palette. */
export const SECTIONS: Section[] = [
  { id: "top", title: "Home", navLabel: "Home", icon: "home" },
  { id: "stack", title: "Skills", navLabel: "Skills", icon: "layers" },
  { id: "education", title: "Education", navLabel: "Education", icon: "cap" },
  { id: "projects", title: "Projects", navLabel: "Projects", icon: "folder" },
  { id: "experience", title: "Work experience", navLabel: "Experience", icon: "briefcase" },
  { id: "certifications", title: "Licenses & certifications", navLabel: "Certifications", icon: "award" },
];

export const sectionTitle = (id: SectionId) => SECTIONS.find((s) => s.id === id)?.title ?? id;

/* ───────────────────────── Skills ───────────────────────── */

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Top skills",
    pills: ["Responsive Web Design", "Web Development", "MERN Stack", "REST APIs", "Systems Design"],
  },
  {
    title: "Backend",
    tiles: [
      { name: "Node.js", icon: siNodedotjs },
      { name: "Express", icon: siExpress },
      { name: "MongoDB", icon: siMongodb, bg: "#2f8a3c" },
      { name: "REST APIs", glyph: "API", bg: "#3b3b3b" },
      { name: "Authentication", glyph: "AUTH", bg: "#3b3b3b" },
    ],
  },
  {
    title: "Frontend",
    tiles: [
      { name: "React 19", icon: siReact, bg: "#0b7ea3" },
      { name: "Next.js (14/16, App Router)", icon: siNextdotjs },
      { name: "TypeScript", icon: siTypescript },
      { name: "Tailwind CSS (v4)", icon: siTailwindcss, bg: "#0e8fb5" },
      { name: "Framer Motion", icon: siFramer },
      { name: "Vite", icon: siVite },
      { name: "HTML5 Canvas & SVG", icon: siHtml5 },
    ],
    pills: ["Front-End Architecture", "UI Design"],
  },
  {
    title: "3D / Creative",
    tiles: [
      { name: "Three.js", icon: siThreedotjs },
      { name: "React Three Fiber", glyph: "R3F", bg: "#3b3b3b" },
      { name: "Drei", glyph: "drei", bg: "#3b3b3b" },
      { name: "WebGL", icon: siWebgl },
      { name: "GLSL shaders", icon: siOpengl },
      { name: "Lenis", glyph: "LNS", bg: "#3b3b3b" },
      { name: "Web Audio API", glyph: "AUD", bg: "#3b3b3b" },
    ],
  },
  {
    title: "Other",
    tiles: [
      { name: "Vercel", icon: siVercel },
      { name: "Netlify", icon: siNetlify },
      { name: "Git LFS", icon: siGit },
      { name: "Figma / Adobe XD", icon: siFigma, bg: "#a259ff" },
    ],
    pills: [
      "Deployment & CI/CD",
      "AI Integration",
      "Dashboards",
      "Requirements Analysis",
      "Software Development",
      "DSA",
    ],
  },
];

/* ───────────────────────── Education ───────────────────────── */

export const EDUCATION: Education[] = [
  {
    degree: "BCA (Computer & Information Sciences)",
    school: "Management Education Research Institute (MERI), New Delhi",
    period: "Sep 2023 — Jun 2026",
  },
];

/* ───────────────────────── Work experience ───────────────────────── */

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    role: "Software Engineering Job Simulation",
    org: "Deloitte",
    type: "Virtual internship",
    period: "Feb 2026",
    duration: "1 mo",
    location: "Australia (Remote)",
    points: [
      "Completed a software engineering job simulation building enterprise-level solutions",
      "Analyzed client infrastructure blueprints to compile structured development proposals",
      "Designed scalable software and dashboard strategies for high-throughput frontend data",
      "Worked on core engineering workflows around performance constraints and requirements mapping",
    ],
    credential: "Deloitte Technology Job Simulation Certificate",
  },
  {
    role: "Web Development Intern",
    org: "Prodigy InfoTech",
    period: "May 2025 — Jun 2025",
    duration: "2 mos",
    location: "New Delhi (Remote)",
    points: [
      "Built responsive UIs and modular components with HTML5, CSS3, JavaScript (ES6+), Tailwind CSS",
      "Tuned frontend performance and layouts for user-centric web platforms",
      "Added client-side validation and integrated REST API data",
      "Awarded an official Letter of Recommendation (LOR) for work ethic, initiative and independently managing frontend deployments",
    ],
  },
];

/* ───────────────────────── Licenses & certifications ───────────────────────── */

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Technology Job Simulation Certificate",
    issuer: "Deloitte",
    // TODO: issue date not in the MD (the simulation itself ran Feb 2026) — confirm.
    date: undefined,
    description: "Software Engineering Job Simulation (virtual internship).",
    // TODO: credential URL not in the MD — add the verification link.
    url: undefined,
    urlLabel: "View credential",
  },
  {
    title: "Letter of Recommendation",
    issuer: "Prodigy InfoTech",
    // TODO: issue date not in the MD (internship ran May – Jun 2025) — confirm.
    date: undefined,
    description:
      "Official LOR for work ethic, initiative and independently managing frontend deployments as a Web Development Intern.",
    // TODO: link to the LOR (PDF or credential page) not in the MD.
    url: undefined,
    urlLabel: "View letter",
  },
];

/* ───────────────────────── Projects ───────────────────────── */

/*
 * Media: placeholder boxes are shown until real files exist at
 *   /public/projects/<slug>/cover.jpg   and   /public/projects/<slug>/preview.mp4
 * Only the "Live" link is shown for each project (no code links, by request).
 */
const media = (slug: string): ProjectMedia => ({
  // TODO: add real cover image + preview video for this project.
  cover: `/projects/${slug}/cover.jpg`,
  video: `/projects/${slug}/preview.mp4`,
  images: [], // TODO: add screenshot paths if wanted, e.g. `/projects/${slug}/1.jpg`
});

export const PROJECTS: Project[] = [
  {
    slug: "aetheria",
    name: "AETHERIA — The Astral Sanctuary",
    tag: undefined, // TODO: optional category label (e.g. "3D · WebGL") — none in the MD
    featured: true,
    brief:
      "Interactive, scroll-driven 3D narrative journey through a 6th-century cliffside sanctuary, rendered in real time in the browser.",
    summary:
      "Interactive, scroll-driven 3D narrative journey through a 6th-century cliffside sanctuary, rendered in real time in the browser.",
    points: [
      "Optimized and compressed a photogrammetry model to stream at 60 FPS",
      "Custom GLSL fBM shaders for a living bioluminescent sky",
      "Lenis smooth scroll + damped camera keyframes, 2,500+ instanced particles, volumetric mist",
      "Editorial minimalist UI with lore modals and a floating chapter navigator",
    ],
    stack: ["Next.js", "React Three Fiber", "Three.js", "GLSL", "Lenis"],
    live: "https://aetheria-astral-sanctuary.vercel.app/",
    media: media("aetheria"),
  },
  {
    slug: "rivr-defi",
    name: "RIVR DeFi — Multi-Section Landing Platform",
    tag: undefined, // TODO: optional category label
    brief:
      "Reverse-engineered a premium DeFi dashboard hero, then scaled it into a full multi-section landing platform, built without UI boilerplate.",
    summary:
      "Reverse-engineered a premium DeFi dashboard hero, then scaled it into a full multi-section landing platform, built without UI boilerplate.",
    points: [
      "Glassmorphic multi-chain ecosystem grid tracking network variables",
      "Multi-tier staking matrix (30–365 day APY) + hand-drawn SVG TVL area chart",
      "Simulated developer API gateway with endpoint descriptors and quickstart blocks",
      "Real-time governance ledger with voting share bars",
      "Hardware-accelerated scroll navigation",
    ],
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Framer Motion", "Lucide React", "Vercel"],
    live: "https://fluid-asset-streams.vercel.app/",
    media: media("rivr-defi"),
  },
  {
    slug: "amphibious-combat-rig",
    name: "Amphibious Combat Rig 3D",
    tag: undefined, // TODO: optional category label
    brief: "Real-time 3D tactical tank simulation with land/water physics, skeletal animation and procedural audio.",
    summary: "Real-time 3D tactical tank simulation with land/water physics, skeletal animation and procedural audio.",
    points: [
      "Dual-terrain physics: chassis micro-vibrations on land vs. heave, pitch and roll on water",
      "Zero-asset audio: diesel rumble synthesized with Web Audio oscillators + Biquad lowpass filter",
      "4 live camouflage finishes + wireframe diagnostics mode",
      "Pastel-glassmorphic HUD (RPM, knots, velocity, compass)",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "Three.js",
      "React Three Fiber",
      "Drei",
      "Web Audio API",
      "Vercel",
    ],
    live: "https://amphibious-combat-rig-3d.vercel.app/",
    media: media("amphibious-combat-rig"),
  },
  {
    slug: "aero-hydro-rig",
    name: "Aero-Hydro Heavy Rig — MK-VIII 3D Telemetry",
    tag: undefined, // TODO: optional category label
    brief: "3D hovercraft telemetry simulation combining interactive graphics with procedural audio.",
    summary: "3D hovercraft telemetry simulation combining interactive graphics with procedural audio.",
    points: [
      "Pointer-raycasted turret aim tracking and 360° radar sweep",
      "Throttle-synced turbine blade rotation",
      "Web Audio synth for engine drones and gun bursts (no audio files)",
      "Glassmorphic marine telemetry dashboard",
    ],
    stack: ["React 19", "Three.js", "React Three Fiber", "Tailwind CSS v4", "TypeScript", "Web Audio API", "Netlify"],
    live: "https://6ad4c7e894d2751d80468f81--deluxe-beijinho-55f7e7.netlify.app/",
    media: media("aero-hydro-rig"),
  },
  {
    slug: "lotus-elise",
    name: "Lotus Elise 3D Telemetry & Workshop Rig",
    tag: undefined, // TODO: optional category label
    brief: "Arcade-style industrial cockpit around a 434.9k-triangle Lotus Elise model, running at 60 FPS in the browser.",
    summary:
      "Arcade-style industrial cockpit around a 434.9k-triangle Lotus Elise model, running at 60 FPS in the browser.",
    points: [
      "Rendered a 434.9k-triangle GLB without reducing geometry",
      "Box3-based camera auto-framing for every screen size",
      "Baked animation clips synced with 0.5x / 1x / 2x time scaling",
      "Procedural exhaust sound via Web Audio API",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Three.js",
      "React Three Fiber",
      "Drei",
      "Web Audio API",
      "Vercel",
    ],
    live: "https://lotus-elise-3d-telemetry.vercel.app/",
    media: media("lotus-elise"),
  },
];

export const getProject = (slug?: string) => PROJECTS.find((p) => p.slug === slug);

/* ───────────────────────── Contact ───────────────────────── */

export const CONTACT: Contact = {
  heading: "let's build something",
  // TODO: contact blurb (what roles Dhruv is looking for) — not in the MD.
  blurb: undefined,
  emailButton: "Gmail",
  linkedinButton: "LinkedIn",
};

/* ───────────────────────── UI copy ───────────────────────── */

export const LABELS = {
  socialsIntro: "Here are my",
  socialsWord: "socials",
  email: "Email",
  emailCopied: "Copied!",
  emailCopiedToast: "Email copied",
  linkedin: "LinkedIn",
  resume: "Resume",
  resumeCommand: "Resume (PDF)",
  viewDetails: "View details →",
  live: "Live",
  liveSite: "Live site",
  backToProjects: "← Back to projects",
  previous: "← Previous",
  next: "Next →",
  overview: "Overview",
  highlights: "Highlights",
  screenshots: "Screenshots",
  techStack: "Tech stack",
  toggleTheme: "Toggle theme",
  copyEmail: "Copy email",
  paletteSearch: "Type a command or search…",
  paletteEmpty: "No results",
  paletteGroups: { navigate: "Navigate", projects: "Projects", actions: "Actions", links: "Links" },
  credentialPrefix: "Credential:",
  mediaPlaceholder: "Placeholder",
} as const;
