export type Language = "Hinglish" | "English";

export type ResourceType =
  | "Definitions"
  | "Short Notes"
  | "Complete Notes"
  | "PYQ"
  | "Revision";

export type SortOption =
  | "recommended"
  | "subject-asc"
  | "title-asc"
  | "title-desc";

export interface Semester {
  id: number;
  slug: string;
  /** Key matching `driveLinks.semesters` in data/drive-links.ts */
  driveKey: string;
  name: string;
  shortName: string;
  description: string;
}

export interface Subject {
  slug: string;
  /** Key matching `driveLinks.semesters[driveKey].subjects` in data/drive-links.ts */
  driveKey: string;
  name: string;
  shortName: string;
  code?: string;
  semesterId: number;
  description: string;
  popular?: boolean;
}

export interface Resource {
  id: string;
  title: string;
  subjectSlug: string;
  semesterId: number;
  language: Language;
  resourceType: ResourceType;
  /** Optional unit label (e.g. "All Units", "Units 1–5", "Section A") */
  units?: string;
  /** Optional exam year for PYQs */
  year?: number;
  /** Optional dedicated Google Drive folder/file URL; empty falls back to subject/root Drive URL */
  driveUrl?: string;
  /** Short description shown on cards */
  description: string;
  /** Searchable keywords */
  topics: string[];
  /** True when this category is still planned / not yet uploaded on Drive */
  comingSoon?: boolean;
}

export interface ResourceWithMeta extends Resource {
  subject: Subject;
  semester: Semester;
  /** Resolved Google Drive URL (specific folder -> subject folder -> semester folder -> root) */
  resolvedDriveUrl: string;
  /** True when pointing to a dedicated subfolder/file URL rather than the root fallback */
  hasDedicatedDriveLink: boolean;
}
