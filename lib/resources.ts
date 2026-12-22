import { resources } from "@/data/resources";
import { semesters } from "@/data/semesters";
import { subjects } from "@/data/subjects";
import type {
  Language,
  PlatformStats,
  Resource,
  ResourceType,
  ResourceWithMeta,
  Semester,
  SortOption,
  Subject,
} from "@/types";

export const RESOURCE_TYPES: ResourceType[] = [
  "Definitions",
  "Notes",
  "PYQ",
  "Revision",
];

export const LANGUAGES: Language[] = ["Hinglish", "English"];

export function getResourceFilePath(fileName: string): string {
  return `/resources/${encodeURIComponent(fileName)}`;
}

export function getSemesterById(id: number): Semester | undefined {
  return semesters.find((semester) => semester.id === id);
}

export function getSemesterBySlug(slug: string): Semester | undefined {
  return semesters.find((semester) => semester.slug === slug);
}

export function getSubjectBySlug(slug: string): Subject | undefined {
  return subjects.find((subject) => subject.slug === slug);
}

/**
 * Finds the opposite-language version of a resource sharing the same pairId.
 * Only returns a resource with a different language.
 */
export function getPairedResource(resource: Resource): Resource | undefined {
  if (!resource.pairId) return undefined;
  return resources.find(
    (item) =>
      item.pairId === resource.pairId &&
      item.id !== resource.id &&
      item.language !== resource.language
  );
}

/**
 * Enriches a raw Resource with its Subject, Semester, public PDF path, and paired language version.
 */
export function hydrateResource(resource: Resource): ResourceWithMeta {
  const subject = getSubjectBySlug(resource.subjectSlug);
  const semester = getSemesterById(resource.semesterId);

  if (!subject) {
    throw new Error(
      `Resource "${resource.id}" references unknown subjectSlug "${resource.subjectSlug}".`
    );
  }
  if (!semester) {
    throw new Error(
      `Resource "${resource.id}" references unknown semesterId "${resource.semesterId}".`
    );
  }

  return {
    ...resource,
    subject,
    semester,
    filePath: getResourceFilePath(resource.fileName),
    pairedResource: getPairedResource(resource),
  };
}

export function getAllResources(options?: {
  includeUnavailable?: boolean;
}): ResourceWithMeta[] {
  const includeUnavailable = options?.includeUnavailable ?? true;
  return resources
    .filter((item) => (includeUnavailable ? true : item.available))
    .map(hydrateResource);
}

export function getAvailableResources(): ResourceWithMeta[] {
  return getAllResources({ includeUnavailable: false });
}

export function getResourceById(id: string): ResourceWithMeta | undefined {
  const found = resources.find((item) => item.id === id);
  return found ? hydrateResource(found) : undefined;
}

export function getResourcesBySemester(
  semesterId: number,
  options?: { includeUnavailable?: boolean }
): ResourceWithMeta[] {
  return getAllResources(options).filter(
    (item) => item.semesterId === semesterId
  );
}

export function getResourcesBySubject(
  subjectSlug: string,
  options?: { includeUnavailable?: boolean }
): ResourceWithMeta[] {
  return getAllResources(options).filter(
    (item) => item.subjectSlug === subjectSlug
  );
}

export function getSubjectsBySemester(semesterId: number): Subject[] {
  return subjects.filter((subject) => subject.semesterId === semesterId);
}

/**
 * Returns popular resources marked in data/resources.ts.
 * Only available PDFs are featured on the Home Page.
 */
export function getPopularResources(limit = 6): ResourceWithMeta[] {
  return getAvailableResources()
    .filter((item) => item.popular)
    .slice(0, limit);
}

/**
 * Automatically calculates real statistics solely from physically available PDFs.
 */
export function getPlatformStats(): PlatformStats {
  const available = getAvailableResources();
  const subjectSlugs = new Set(available.map((item) => item.subjectSlug));
  const semesterIds = new Set(available.map((item) => item.semesterId));

  return {
    totalAvailableResources: available.length,
    totalSubjectsWithResources: subjectSlugs.size,
    activeSemesters: semesterIds.size,
    hinglishCount: available.filter((item) => item.language === "Hinglish")
      .length,
    englishCount: available.filter((item) => item.language === "English")
      .length,
    totalPages: available.reduce((sum, item) => sum + (item.pageCount ?? 0), 0),
  };
}

export interface ResourceFilterCriteria {
  query?: string;
  semester?: string; // "all" or semesterId as string
  subject?: string; // "all" or subjectSlug
  language?: string; // "all" or Language
  type?: string; // "all" or ResourceType
  sort?: SortOption;
}

/**
 * Filters and sorts resources dynamically.
 * Search matches title, description, subject name/code, unit labels, and topic keywords.
 */
export function filterAndSortResources(
  list: ResourceWithMeta[],
  criteria: ResourceFilterCriteria
): ResourceWithMeta[] {
  const normalizedQuery = (criteria.query ?? "").trim().toLowerCase();

  const filtered = list.filter((item) => {
    if (
      criteria.semester &&
      criteria.semester !== "all" &&
      String(item.semesterId) !== criteria.semester
    ) {
      return false;
    }

    if (
      criteria.subject &&
      criteria.subject !== "all" &&
      item.subjectSlug !== criteria.subject
    ) {
      return false;
    }

    if (
      criteria.language &&
      criteria.language !== "all" &&
      item.language !== criteria.language
    ) {
      return false;
    }

    if (
      criteria.type &&
      criteria.type !== "all" &&
      item.resourceType !== criteria.type
    ) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const searchable = [
        item.title,
        item.description,
        item.subject.name,
        item.subject.shortName,
        item.subject.code ?? "",
        item.semester.name,
        item.language,
        item.resourceType,
        item.units ?? "",
        item.year ? String(item.year) : "",
        ...item.topics,
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(normalizedQuery);
    }

    return true;
  });

  const sortBy = criteria.sort ?? "recommended";

  return [...filtered].sort((a, b) => {
    // Always keep available PDFs above unavailable placeholders
    if (a.available !== b.available) {
      return a.available ? -1 : 1;
    }

    switch (sortBy) {
      case "title-asc":
        return a.title.localeCompare(b.title);
      case "title-desc":
        return b.title.localeCompare(a.title);
      case "pages-desc":
        return (b.pageCount ?? 0) - (a.pageCount ?? 0);
      case "subject-asc":
        return a.subject.name.localeCompare(b.subject.name);
      case "recommended":
      default: {
        const popDiff = Number(Boolean(b.popular)) - Number(Boolean(a.popular));
        if (popDiff !== 0) return popDiff;
        const subjectDiff = a.subject.name.localeCompare(b.subject.name);
        if (subjectDiff !== 0) return subjectDiff;
        return a.language.localeCompare(b.language);
      }
    }
  });
}

export function formatFileSize(bytes?: number): string | null {
  if (!bytes || bytes <= 0) return null;
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

/**
 * Groups resources belonging to a subject by unit/category label for clean display.
 */
export function groupSubjectResources(list: ResourceWithMeta[]): {
  label: string;
  items: ResourceWithMeta[];
}[] {
  const buckets = new Map<string, ResourceWithMeta[]>();

  for (const item of list) {
    let label = "Study Material";
    if (item.resourceType === "PYQ") {
      label = item.year
        ? `Previous Year Question Papers (${item.year})`
        : "Previous Year Question Papers";
    } else if (item.units) {
      label = `${item.units} — ${item.resourceType}`;
    } else {
      label = `Important ${item.resourceType}`;
    }

    const existing = buckets.get(label) ?? [];
    existing.push(item);
    buckets.set(label, existing);
  }

  return Array.from(buckets.entries()).map(([label, items]) => ({
    label,
    items,
  }));
}
