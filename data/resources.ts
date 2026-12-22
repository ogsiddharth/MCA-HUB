import type { Resource } from "@/types";

/**
 * Central catalog of educational resource categories shown across MCA Notes Hub.
 *
 * All links resolve automatically through `data/drive-links.ts`:
 *   1. `resource.driveUrl` (if provided on this entry)
 *   2. `driveLinks.semesters[sem].subjects[subject]` (if provided)
 *   3. `driveLinks.semesters[sem].folderUrl` (if provided)
 *   4. `driveLinks.root` (main MCA Notes Hub Google Drive folder)
 *
 * Leave `driveUrl` empty until you paste a specific subfolder URL.
 * Do not invent Drive URLs.
 */
export const resources: Resource[] = [
  // --- NMC-101: Fundamentals of Computers and Emerging Technologies ---
  {
    id: "nmc101-definitions-hinglish",
    title: "NMC-101 All Units Definitions & Revision",
    subjectSlug: "fundamentals-of-computers-and-emerging-technologies",
    semesterId: 1,
    language: "Hinglish",
    resourceType: "Revision",
    units: "All Units",
    driveUrl: "",
    description:
      "Quick revision definition notes for NMC-101 written in simple Roman Hinglish.",
    topics: [
      "NMC-101",
      "Fundamentals of Computers",
      "Emerging Technologies",
      "Definitions",
      "Revision",
      "Hinglish",
    ],
  },
  {
    id: "nmc101-definitions-english",
    title: "NMC-101 All Units Definitions & Revision",
    subjectSlug: "fundamentals-of-computers-and-emerging-technologies",
    semesterId: 1,
    language: "English",
    resourceType: "Revision",
    units: "All Units",
    driveUrl: "",
    description:
      "Exam-oriented definition notes for NMC-101 written in simple academic English.",
    topics: [
      "NMC-101",
      "Fundamentals of Computers",
      "Emerging Technologies",
      "Definitions",
      "Revision",
      "English",
    ],
  },
  {
    id: "nmc101-pyq-2025",
    title: "NMC-101 Previous Year Question Papers (2025)",
    subjectSlug: "fundamentals-of-computers-and-emerging-technologies",
    semesterId: 1,
    language: "English",
    resourceType: "PYQ",
    year: 2025,
    driveUrl: "",
    description:
      "2025 previous year question paper folder for NMC-101 exam practice.",
    topics: ["NMC-101", "PYQ", "Previous Year Paper", "2025"],
  },

  // --- NMC-102: Problem Solving Using C ---
  {
    id: "c-definitions-hinglish",
    title: "NMC-102 C Programming Important Definitions",
    subjectSlug: "problem-solving-using-c",
    semesterId: 1,
    language: "Hinglish",
    resourceType: "Definitions",
    driveUrl: "",
    description:
      "Important C programming definitions explained in simple Roman Hinglish.",
    topics: ["NMC-102", "C Programming", "Problem Solving Using C", "Definitions"],
  },
  {
    id: "c-definitions-english",
    title: "C Programming Definitions (Units 1 to 5)",
    subjectSlug: "problem-solving-using-c",
    semesterId: 1,
    language: "English",
    resourceType: "Definitions",
    units: "Units 1–5",
    driveUrl: "",
    description:
      "Units 1 to 5 important definitions for Problem Solving Using C in academic English.",
    topics: [
      "NMC-102",
      "C Programming",
      "Units 1 to 5",
      "Definitions",
      "English",
    ],
  },

  // --- Computer Organization and Architecture (COA) ---
  {
    id: "coa-complete-notes-hinglish",
    title: "COA Complete Notes with Diagrams",
    subjectSlug: "computer-organization-and-architecture",
    semesterId: 1,
    language: "Hinglish",
    resourceType: "Complete Notes",
    driveUrl: "",
    description:
      "Complete Computer Organization and Architecture notes in Hinglish with supporting diagrams.",
    topics: ["COA", "Computer Organization", "Architecture", "Diagrams", "Complete Notes"],
  },

  // --- Discrete Mathematics ---
  {
    id: "dm-short-notes-hinglish",
    title: "Discrete Mathematics Section A Theory Notes",
    subjectSlug: "discrete-mathematics",
    semesterId: 1,
    language: "Hinglish",
    resourceType: "Short Notes",
    units: "Section A",
    driveUrl: "",
    description:
      "Section A theory notes for Discrete Mathematics written in simple Hinglish.",
    topics: ["DM", "Discrete Mathematics", "Section A", "Short Notes"],
  },

  // --- Cyber Security ---
  {
    id: "cyber-security-definitions-hinglish",
    title: "Cyber Security All Units Definitions",
    subjectSlug: "cyber-security",
    semesterId: 1,
    language: "Hinglish",
    resourceType: "Definitions",
    units: "All Units",
    driveUrl: "",
    description:
      "All-unit important Cyber Security definitions in simple Hinglish.",
    topics: ["Cyber Security", "All Units", "Definitions"],
  },

  // --- PMC ---
  {
    id: "pmc-definitions-hinglish",
    title: "PMC Important Topics & Definitions",
    subjectSlug: "pmc",
    semesterId: 1,
    language: "Hinglish",
    resourceType: "Definitions",
    driveUrl: "",
    description:
      "Important PMC topics and definitions explained in simple Hinglish.",
    topics: ["PMC", "Important Topics", "Definitions"],
  },
];
