import type { Subject } from "@/types";

/**
 * Central subject catalog.
 * Each `driveKey` maps to `driveLinks.semesters[semester.driveKey].subjects[driveKey]`.
 * Only confirmed subject codes (NMC-101, NMC-102) are displayed.
 */
export const subjects: Subject[] = [
  {
    slug: "fundamentals-of-computers-and-emerging-technologies",
    driveKey: "nmc101",
    name: "Fundamentals of Computers and Emerging Technologies",
    shortName: "Fundamentals of Computers",
    code: "NMC-101",
    semesterId: 1,
    description:
      "Definitions, quick revision notes, and previous year question papers for NMC-101 in Hinglish and English.",
    popular: true,
  },
  {
    slug: "problem-solving-using-c",
    driveKey: "cProgramming",
    name: "Problem Solving Using C",
    shortName: "C Programming",
    code: "NMC-102",
    semesterId: 1,
    description:
      "Important C programming definitions and exam-oriented resources in Hinglish and English.",
    popular: true,
  },
  {
    slug: "computer-organization-and-architecture",
    driveKey: "coa",
    name: "Computer Organization and Architecture",
    shortName: "COA",
    semesterId: 1,
    description:
      "Hinglish notes with diagrams and exam preparation resources for Computer Organization and Architecture.",
    popular: true,
  },
  {
    slug: "discrete-mathematics",
    driveKey: "discreteMaths",
    name: "Discrete Mathematics",
    shortName: "Discrete Maths",
    semesterId: 1,
    description:
      "Theory notes and revision resources prepared in simple Hinglish for Discrete Mathematics.",
    popular: true,
  },
  {
    slug: "cyber-security",
    driveKey: "cyberSecurity",
    name: "Cyber Security",
    shortName: "Cyber Security",
    semesterId: 1,
    description:
      "All-unit important definitions and revision resources for Cyber Security in simple Hinglish.",
    popular: true,
  },
  {
    slug: "pmc",
    driveKey: "pmc",
    name: "PMC",
    shortName: "PMC",
    semesterId: 1,
    description:
      "Important topics and definitions prepared in simple Hinglish for PMC exam preparation.",
    popular: true,
  },
];
