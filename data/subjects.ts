import type { Subject } from "@/types";

/**
 * Central subject directory.
 * Only subjects tied to actual files in /public/resources/ are listed here.
 * To add a new subject, append a Subject object and reference its `slug` from data/resources.ts.
 *
 * Note: Subject codes are included only where confirmed (NMC-101, NMC-102).
 */
export const subjects: Subject[] = [
  {
    slug: "fundamentals-of-computers-and-emerging-technologies",
    name: "Fundamentals of Computers and Emerging Technologies",
    shortName: "Fundamentals of Computers",
    code: "NMC-101",
    semesterId: 1,
    description:
      "Unit-wise definition notes, quick revision sheets, and previous year question papers for NMC-101.",
  },
  {
    slug: "problem-solving-using-c",
    name: "Problem Solving Using C",
    shortName: "C Programming",
    code: "NMC-102",
    semesterId: 1,
    description:
      "Important C programming definitions and exam-oriented concepts across Hinglish and English versions.",
  },
  {
    slug: "computer-organization-and-architecture",
    name: "Computer Organization and Architecture",
    shortName: "COA",
    semesterId: 1,
    description:
      "Detailed Hinglish notes supported by diagrams covering Computer Organization and Architecture topics.",
  },
  {
    slug: "discrete-mathematics",
    name: "Discrete Mathematics",
    shortName: "Discrete Maths",
    semesterId: 1,
    description:
      "Theory notes prepared in simple Hinglish for quick exam preparation in Discrete Mathematics.",
  },
  {
    slug: "cyber-security",
    name: "Cyber Security",
    shortName: "Cyber Security",
    semesterId: 1,
    description:
      "All-unit important definitions in simple Hinglish for Cyber Security revision.",
  },
  {
    slug: "pmc",
    name: "PMC",
    shortName: "PMC",
    semesterId: 1,
    description:
      "Important topics and definitions prepared in simple Hinglish for PMC exam revision.",
  },
];
