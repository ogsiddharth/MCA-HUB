import type { Resource } from "@/types";

/**
 * Single source of truth for all PDF study resources.
 *
 * HOW TO ADD A NEW PDF:
 * 1. Copy the PDF file into /public/resources/
 * 2. Add a new object to this array with the exact `fileName`.
 * 3. Set `available: true` only when the PDF file exists inside /public/resources/.
 * 4. All counts, filters, subject pages, semester pages, and PDF viewer routes update automatically.
 *
 * Tip: Run `npm run check-resources` to verify that every fileName matches /public/resources/.
 */
export const resources: Resource[] = [
  // --- Fundamentals of Computers and Emerging Technologies (NMC-101) ---
  {
    id: "nmc-101-all-units-definition-notes-hinglish",
    title: "NMC-101 All Units Definition Notes",
    subjectSlug: "fundamentals-of-computers-and-emerging-technologies",
    semesterId: 1,
    language: "Hinglish",
    resourceType: "Revision",
    fileName: "NMC101_All_Units_Definition_Notes.pdf",
    pairId: "nmc-101-definition-notes",
    available: true,
    pageCount: 5,
    fileSizeBytes: 84048,
    units: "All Units",
    description:
      "All-unit quick revision definition notes for NMC-101 written in simple Hinglish.",
    topics: [
      "NMC-101",
      "Fundamentals of Computers",
      "Emerging Technologies",
      "All Units",
      "Definitions",
      "Quick Revision",
    ],
    popular: true,
  },
  {
    id: "nmc-101-all-units-definition-notes-english",
    title: "NMC-101 All Units Definition Notes",
    subjectSlug: "fundamentals-of-computers-and-emerging-technologies",
    semesterId: 1,
    language: "English",
    resourceType: "Revision",
    fileName: "NMC101_All_Units_Definition_Notes_English.pdf",
    pairId: "nmc-101-definition-notes",
    available: true,
    pageCount: 6,
    fileSizeBytes: 42366,
    units: "All Units",
    description:
      "All-unit quick revision definition notes for NMC-101 in clear academic English for university exams.",
    topics: [
      "NMC-101",
      "Fundamentals of Computers",
      "Emerging Technologies",
      "All Units",
      "Definitions",
      "Quick Revision",
    ],
    popular: true,
  },

  // --- Problem Solving Using C (NMC-102) ---
  {
    id: "nmc-102-c-programming-important-definitions-hinglish",
    title: "NMC-102 C Programming Important Definitions",
    subjectSlug: "problem-solving-using-c",
    semesterId: 1,
    language: "Hinglish",
    resourceType: "Definitions",
    fileName: "NMC102_C_Programming_Important_Definitions_Hinglish.pdf",
    pairId: "c-programming-definitions",
    available: true,
    pageCount: 4,
    fileSizeBytes: 84096,
    description:
      "Important C programming definitions explained in simple Roman Hinglish for fast concept clarity.",
    topics: [
      "NMC-102",
      "C Programming",
      "Problem Solving Using C",
      "Definitions",
      "Roman Hinglish",
    ],
    popular: true,
  },
  {
    id: "c-programming-units-1-to-5-definitions-english",
    title: "C Programming Definitions (Units 1 to 5)",
    subjectSlug: "problem-solving-using-c",
    semesterId: 1,
    language: "English",
    resourceType: "Definitions",
    fileName: "MCA_C_Units_1_to_5_Definitions_English.pdf",
    pairId: "c-programming-definitions",
    available: true,
    pageCount: 6,
    fileSizeBytes: 40343,
    units: "Units 1–5",
    description:
      "Units 1 to 5 important definitions for Problem Solving Using C in simple academic English.",
    topics: [
      "NMC-102",
      "C Programming",
      "Problem Solving Using C",
      "Units 1 to 5",
      "Definitions",
    ],
    popular: true,
  },

  // --- Computer Organization and Architecture ---
  {
    id: "coa-complete-notes-with-diagrams-hinglish",
    title: "COA Complete Notes with Diagrams",
    subjectSlug: "computer-organization-and-architecture",
    semesterId: 1,
    language: "Hinglish",
    resourceType: "Notes",
    fileName: "COA_Hinglish_Complete_Notes_with_Diagrams.pdf",
    available: true,
    pageCount: 34,
    fileSizeBytes: 1515475,
    description:
      "Complete Computer Organization and Architecture notes in Hinglish with supporting diagrams.",
    topics: [
      "COA",
      "Computer Organization",
      "Computer Architecture",
      "Diagrams",
      "Complete Notes",
    ],
    popular: true,
  },

  // --- Discrete Mathematics ---
  {
    id: "dm-section-a-theory-hinglish",
    title: "Discrete Mathematics Section A Theory Notes",
    subjectSlug: "discrete-mathematics",
    semesterId: 1,
    language: "Hinglish",
    resourceType: "Notes",
    fileName: "DM_Section_A_Theory_Hinglish.pdf",
    available: true,
    pageCount: 5,
    fileSizeBytes: 57265,
    units: "Section A",
    description:
      "Section A theory notes for Discrete Mathematics written in easy-to-understand Hinglish.",
    topics: ["DM", "Discrete Mathematics", "Section A", "Theory Notes"],
  },

  // --- Cyber Security ---
  {
    id: "cyber-security-all-units-definitions-hinglish",
    title: "Cyber Security All Units Definitions",
    subjectSlug: "cyber-security",
    semesterId: 1,
    language: "Hinglish",
    resourceType: "Definitions",
    fileName: "Cyber_Security_All_Units_Hinglish_Definitions.pdf",
    available: true,
    pageCount: 4,
    fileSizeBytes: 37875,
    units: "All Units",
    description:
      "All-unit Cyber Security definitions in simple Hinglish for quick exam revision.",
    topics: ["Cyber Security", "All Units", "Definitions"],
    popular: true,
  },

  // --- PMC ---
  {
    id: "pmc-important-topics-definitions-hinglish",
    title: "PMC Important Topics & Definitions",
    subjectSlug: "pmc",
    semesterId: 1,
    language: "Hinglish",
    resourceType: "Definitions",
    fileName: "PMC_Important_Topics_Hinglish_Definitions.pdf",
    available: true,
    pageCount: 9,
    fileSizeBytes: 90517,
    description:
      "Important PMC topics and definitions explained in simple Hinglish for focused exam study.",
    topics: ["PMC", "Important Topics", "Definitions"],
  },

  // --- NMC-101 Previous Year Question Papers (2025) ---
  // Currently marked unavailable because these two PDF files are not yet inside /public/resources/.
  // They stay grouped inside the NMC-101 subject and are excluded from live download links & counts
  // until the actual files are placed in /public/resources/ and `available` is set to true.
  {
    id: "nmc-101-2025-pyq-original",
    title: "NMC-101 Previous Year Question Paper (2025)",
    subjectSlug: "fundamentals-of-computers-and-emerging-technologies",
    semesterId: 1,
    language: "English",
    resourceType: "PYQ",
    fileName: "fundamental2025.pdf",
    pairId: "nmc-101-2025-pyq",
    available: false,
    year: 2025,
    description:
      "Original 2025 NMC-101 question paper. File will be enabled for viewing and download once uploaded.",
    topics: ["NMC-101", "PYQ", "Previous Year Paper", "2025", "Question Paper"],
  },
  {
    id: "nmc-101-2025-pyq-english-typed",
    title: "NMC-101 2025 PYQ (Typed English Version)",
    subjectSlug: "fundamentals-of-computers-and-emerging-technologies",
    semesterId: 1,
    language: "English",
    resourceType: "PYQ",
    fileName: "NMC101_2025_PYQ_English_Typed.pdf",
    pairId: "nmc-101-2025-pyq",
    available: false,
    year: 2025,
    description:
      "Typed English version of the 2025 NMC-101 question paper. File will be enabled once uploaded.",
    topics: ["NMC-101", "PYQ", "Previous Year Paper", "2025", "Typed English"],
  },
];
