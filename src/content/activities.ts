import type { Track } from "@/lib/lens";

/**
 * Clubs and leadership. Names come from the resume.
 * TODO: fill in `role`, `period` and `description` for each; empty fields are simply not shown.
 */
export type Activity = {
  name: string;
  role?: string;
  period?: string;
  description?: string;
  tracks: Track[];
};

export const activities: Activity[] = [
  { name: "Finance & Investment Club", tracks: ["finance"] },
  { name: "Bull & Bear Research", tracks: ["finance"] },
  { name: "NU Systemic Alpha", tracks: ["finance", "engineering"] },
  {
    name: "Teaching Assistant, CS 2500",
    description: "Fundamentals of Computer Science 1",
    tracks: ["engineering"],
  },
  { name: "Competitive Programming", tracks: ["engineering"] },
];

/** Certifications and honors. */
export type Credential = {
  name: string;
  issuer: string;
  kind: "Certification" | "Honor";
  /** TODO: add the date earned, e.g. "2025". */
  date?: string;
  tracks: Track[];
};

export const credentials: Credential[] = [
  { name: "Bloomberg Market Concepts (BMC)", issuer: "Bloomberg", kind: "Certification", tracks: ["finance"] },
  { name: "Dean's List", issuer: "Northeastern University", kind: "Honor", tracks: ["finance", "engineering"] },
];
