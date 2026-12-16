import type { Track } from "@/lib/lens";

/** Skill groups, finance first. The lens moves matching groups to the front. */
export type SkillGroup = { title: string; tracks: Track[]; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Valuation & risk",
    tracks: ["finance"],
    items: ["DCF valuation", "Valuation multiples", "VaR", "Stress testing", "Portfolio management"],
  },
  {
    title: "Markets & research tools",
    tracks: ["finance"],
    items: ["Bloomberg Terminal", "SEC EDGAR", "YCharts", "Excel (VBA, macros)", "PowerPoint"],
  },
  {
    title: "Data & reporting",
    tracks: ["finance", "engineering"],
    items: ["Power BI", "Alteryx", "Power Query", "SQL", "pandas", "NumPy"],
  },
  {
    title: "Languages",
    tracks: ["engineering"],
    items: ["Python", "Java", "TypeScript", "C", "Swift", "R"],
  },
  {
    title: "Frameworks & tooling",
    tracks: ["engineering"],
    items: ["FastAPI", "React", "Next.js", "Docker", "Git", "Selenium"],
  },
];
