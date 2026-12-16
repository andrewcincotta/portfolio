/**
 * The "lens" re-orders and highlights the home page for a visitor's focus.
 * Each lens is its own statically generated route: / (all), /finance, /engineering.
 * Links like /?lens=finance redirect to /finance (see next.config.ts).
 */

export const LENSES = ["all", "finance", "engineering"] as const;
export type Lens = (typeof LENSES)[number];

/** A track is what a piece of content is relevant to. */
export type Track = "finance" | "engineering";

export const LENS_LABEL: Record<Lens, string> = {
  all: "All",
  finance: "Finance",
  engineering: "Engineering",
};

export function isLens(value: string): value is Lens {
  return (LENSES as readonly string[]).includes(value);
}

export function lensHref(lens: Lens): string {
  return lens === "all" ? "/" : `/${lens}`;
}

export type SectionId =
  | "about"
  | "experience"
  | "projects"
  | "education"
  | "skills"
  | "leadership"
  | "certifications"
  | "contact";

/** Section order per lens. "All" is finance-forward. */
export const SECTION_ORDER: Record<Lens, SectionId[]> = {
  all: ["about", "experience", "projects", "education", "skills", "leadership", "certifications", "contact"],
  finance: ["about", "experience", "skills", "education", "leadership", "certifications", "projects", "contact"],
  engineering: ["about", "projects", "experience", "skills", "education", "leadership", "certifications", "contact"],
};

export const SECTION_TITLE: Record<SectionId, string> = {
  about: "About",
  experience: "Experience",
  projects: "Projects",
  education: "Education & Coursework",
  skills: "Skills",
  leadership: "Clubs & Leadership",
  certifications: "Certifications & Honors",
  contact: "Contact",
};

/** Short labels for the navigation bar. Sections without one are left out of the nav. */
export const SECTION_NAV_LABEL: Partial<Record<SectionId, string>> = {
  about: "About",
  experience: "Experience",
  projects: "Projects",
  education: "Education",
  skills: "Skills",
  leadership: "Clubs",
  contact: "Contact",
};

/**
 * How a piece of content relates to the active lens:
 * - "neutral": the All lens, nothing is emphasized
 * - "match": relevant to the lens
 * - "other": not relevant to the lens (still shown, but quieter)
 */
export type Relevance = "neutral" | "match" | "other";

export function relevance(tracks: readonly Track[], lens: Lens): Relevance {
  if (lens === "all") return "neutral";
  return tracks.includes(lens) ? "match" : "other";
}

/** Stable sort: items relevant to the lens first, original order otherwise. */
export function sortForLens<T extends { tracks: readonly Track[] }>(items: readonly T[], lens: Lens): T[] {
  if (lens === "all") return [...items];
  return items
    .map((item, index) => ({ item, index, score: item.tracks.includes(lens) ? 0 : 1 }))
    .sort((a, b) => a.score - b.score || a.index - b.index)
    .map(({ item }) => item);
}
