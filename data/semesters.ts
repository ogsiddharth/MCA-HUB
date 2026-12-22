import type { Semester } from "@/types";

/**
 * Central list of MCA semesters.
 * To add a new semester, append an entry here and add its matching key in `data/drive-links.ts`.
 */
export const semesters: Semester[] = [
  {
    id: 1,
    slug: "semester-1",
    driveKey: "semester1",
    name: "MCA 1st Semester",
    shortName: "Semester 1",
    description:
      "Core foundation subjects including NMC-101, Problem Solving Using C, COA, Discrete Mathematics, Cyber Security, and PMC.",
  },
  {
    id: 2,
    slug: "semester-2",
    driveKey: "semester2",
    name: "MCA 2nd Semester",
    shortName: "Semester 2",
    description:
      "Second-semester subjects and Google Drive folders will be organized here as they become available.",
  },
  {
    id: 3,
    slug: "semester-3",
    driveKey: "semester3",
    name: "MCA 3rd Semester",
    shortName: "Semester 3",
    description:
      "Third-semester study notes and PYQ folders will be added here as they become available.",
  },
  {
    id: 4,
    slug: "semester-4",
    driveKey: "semester4",
    name: "MCA 4th Semester",
    shortName: "Semester 4",
    description:
      "Fourth-semester study guides and revision folders will be published here.",
  },
];
