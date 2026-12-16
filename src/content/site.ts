import portraitImage from "@/assets/portrait.png";
import type { Lens, Track } from "@/lib/lens";

/**
 * Profile, hero, about and contact copy.
 * Everything a visitor reads on the home page lives in src/content/*.ts.
 */

export const site = {
  name: "Andrew Cincotta",
  initials: "AC",
  /** Public URL, used for metadata, the sitemap and social cards. Set SITE_URL at build time. */
  url: process.env.SITE_URL ?? "http://localhost:3000",
  description:
    "Andrew Cincotta studies Computer Science and Finance at Northeastern University (May 2027) and works in Global Markets Operations at Nomura. Experience, projects, coursework and contact.",
  school: "Northeastern University",
  classOf: "2027",
  degreeShort: "Computer Science + Finance",
  availability: "Graduating May 2027 · Open to full-time roles from summer 2027",
} as const;

/**
 * Photo beside the name in the hero. To change it, replace src/assets/portrait.png
 * (any size and aspect ratio; it is cropped to a square around the center).
 */
export const portrait = {
  src: portraitImage,
  alt: "Portrait of Andrew Cincotta",
} as const;

export const contact = {
  email: "cincotta.a@northeastern.edu",
  linkedin: "https://www.linkedin.com/in/andrewcincotta/",
  github: "https://github.com/andrewcincotta",
} as const;

/** Hero copy changes with the lens. */
export const hero: Record<Lens, { tagline: string; intro: string; openTo: string }> = {
  all: {
    tagline: "Finance-minded. Engineering-fluent.",
    intro:
      "I study Computer Science and Finance at Northeastern and work in Global Markets Operations at Nomura, where I build the dashboards and data workflows behind credit-risk and cost reporting.",
    openTo: "Finance · Risk · Quant · Software",
  },
  finance: {
    tagline: "Finance, with the tools to scale it.",
    intro:
      "At Nomura I'm building a loan exposure dashboard for credit-limit management and maintaining the cost reporting suite I automated as a co-op. I'm looking for roles in investment banking, corporate and commercial banking, and credit and risk.",
    openTo: "IB · Corporate finance · Commercial banking · Credit & risk",
  },
  engineering: {
    tagline: "Engineering, with a head for markets.",
    intro:
      "I've built Python and Alteryx data workflows at Nomura, and I build software on my own time, from a macOS 27 port of a tiling window manager to self-hosted FastAPI apps. I'm looking for roles in software engineering, quant development and DevOps.",
    openTo: "Software · Quant development · DevOps",
  },
};

/** The "Now" panel beside the hero. */
export const now = {
  company: "Nomura Securities International",
  role: "Global Markets Operations Analyst",
  detail: "Part-time · since Jan 2026",
  building: "Loan exposure dashboard",
  studying: "CS + Finance · Northeastern '27",
  seeking: "Full-time · summer 2027",
} as const;

export const about: string[] = [
  "I'm a fifth-year Computer Science and Finance student at Northeastern's Khoury College of Computer Sciences, graduating in May 2027. Since August 2025 I've worked in Global Markets Operations at Nomura: first as a co-op with the SABRE Group in New York, and now part-time.",
  "The common thread is turning messy financial data into numbers people can act on: reconciling [[14,000+]] records a month between HR metrics and P&L statements, replacing manual CSV reporting with automated Power BI, and now a loan exposure dashboard for credit-limit decisions.",
  "Outside work I build software for myself, from a macOS 27 port of my tiling window manager to self-hosted FastAPI apps for location and medication data. It keeps my engineering sharp.",
];

export const lookingFor =
  "Full-time roles starting summer 2027 in investment banking, corporate finance, commercial banking, credit and risk, quant, and software engineering or DevOps.";

/** Items in the skills ticker under the hero. Re-ordered by the lens. */
export const ticker: { label: string; tracks: Track[] }[] = [
  { label: "DCF", tracks: ["finance"] },
  { label: "Credit risk", tracks: ["finance"] },
  { label: "VaR", tracks: ["finance"] },
  { label: "Fixed income", tracks: ["finance"] },
  { label: "Bloomberg", tracks: ["finance"] },
  { label: "Excel VBA", tracks: ["finance"] },
  { label: "Power BI", tracks: ["finance", "engineering"] },
  { label: "Alteryx", tracks: ["finance", "engineering"] },
  { label: "SQL", tracks: ["finance", "engineering"] },
  { label: "Python", tracks: ["engineering", "finance"] },
  { label: "TypeScript", tracks: ["engineering"] },
  { label: "React", tracks: ["engineering"] },
  { label: "FastAPI", tracks: ["engineering"] },
  { label: "Docker", tracks: ["engineering"] },
  { label: "Swift", tracks: ["engineering"] },
  { label: "C", tracks: ["engineering"] },
];
