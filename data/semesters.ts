import type { Semester } from "@/types";

/**
 * Central list of MCA semesters.
 * To add a new semester, append an entry here — counts and pages update automatically.
 */
export const semesters: Semester[] = [
  {
    id: 1,
    slug: "semester-1",
    name: "MCA 1st Semester",
    shortName: "Semester 1",
    description:
      "Core foundation subjects including computer fundamentals, C programming, architecture, discrete maths, and more.",
  },
  {
    id: 2,
    slug: "semester-2",
    name: "MCA 2nd Semester",
    shortName: "Semester 2",
    description:
      "Second-semester study notes, definitions, and previous year question papers will be organized here.",
  },
  {
    id: 3,
    slug: "semester-3",
    name: "MCA 3rd Semester",
    shortName: "Semester 3",
    description:
      "Third-semester resources, revision PDFs, and exam preparation material will be added as they become available.",
  },
  {
    id: 4,
    slug: "semester-4",
    name: "MCA 4th Semester",
    shortName: "Semester 4",
    description:
      "Fourth-semester study guides and final-semester reference resources will be published here.",
  },
];
