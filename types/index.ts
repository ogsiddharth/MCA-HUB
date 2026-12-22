export type Language = "Hinglish" | "English";

export type ResourceType = "Definitions" | "Notes" | "PYQ" | "Revision";

export type SortOption = "recommended" | "title-asc" | "title-desc" | "pages-desc" | "subject-asc";

export interface Semester {
  id: number;
  slug: string;
  name: string;
  shortName: string;
  description: string;
}

export interface Subject {
  slug: string;
  name: string;
  shortName: string;
  code?: string;
  semesterId: number;
  description: string;
}

export interface Resource {
  /** Unique URL-friendly identifier used in /resources/[id] */
  id: string;
  /** Human-readable display title */
  title: string;
  /** Links to Subject.slug in data/subjects.ts */
  subjectSlug: string;
  /** Links to Semester.id in data/semesters.ts */
  semesterId: number;
  language: Language;
  resourceType: ResourceType;
  /** Exact filename inside /public/resources/ */
  fileName: string;
  /**
   * Optional shared key linking Hinglish and English versions of the same resource.
   * When two resources share a pairId, the UI shows a quick language switcher.
   */
  pairId?: string;
  /** Set to true only when the physical PDF exists inside /public/resources/ */
  available: boolean;
  /** Real page count verified from the PDF file (omit if unknown) */
  pageCount?: number;
  /** Exact file size in bytes (optional, used to show readable size like "1.4 MB") */
  fileSizeBytes?: number;
  /** Optional unit label (e.g. "Units 1–5", "All Units", "Section A") */
  units?: string;
  /** Optional exam year for PYQs */
  year?: number;
  /** Short helpful description shown on cards and the viewer page */
  description: string;
  /** Topics used by global search */
  topics: string[];
  /** Marks a resource to feature on the Home Page */
  popular?: boolean;
}

export interface ResourceWithMeta extends Resource {
  subject: Subject;
  semester: Semester;
  /** Public URL path to the PDF inside /public/resources/ */
  filePath: string;
  /** Paired resource in the opposite language, if available */
  pairedResource?: Resource;
}

export interface PlatformStats {
  totalAvailableResources: number;
  totalSubjectsWithResources: number;
  activeSemesters: number;
  hinglishCount: number;
  englishCount: number;
  totalPages: number;
}
