import type { Track } from "@/lib/lens";

export const education = {
  school: "Northeastern University",
  location: "Boston, MA",
  college: "Khoury College of Computer Sciences",
  degree: "Bachelor of Science in Computer Science and Finance",
  graduation: "Expected May 2027",
  honors: ["Dean's List"],
  /** Hidden on purpose. Set to a string such as "3.44 / 4.00" to show it in the Education section. */
  gpa: undefined as string | undefined,
};

export type Course = { name: string; code?: string };
export type CourseGroup = { title: string; tracks: Track[]; courses: Course[] };

/**
 * Coursework, grouped. Groups are re-ordered by the lens.
 * TODO: add course codes for the finance courses if you want them shown.
 */
export const courseGroups: CourseGroup[] = [
  {
    title: "Finance & Accounting",
    tracks: ["finance"],
    courses: [{ name: "Fixed Income Securities" }, { name: "Corporate Finance" }, { name: "Financial Accounting" }],
  },
  {
    title: "Data & Statistics",
    tracks: ["finance", "engineering"],
    courses: [{ name: "Foundations of Data Science", code: "DS 3000" }, { name: "Business Statistics" }],
  },
  {
    title: "Computer Science",
    tracks: ["engineering"],
    courses: [
      { name: "Fundamentals of Computer Science 2", code: "CS 2510" },
      { name: "Discrete Structures", code: "CS 1800" },
      { name: "Object-Oriented Design", code: "CS 3500" },
      { name: "Algorithms & Data", code: "CS 3000" },
      { name: "Cybersecurity Foundations", code: "CY 2550" },
    ],
  },
];
