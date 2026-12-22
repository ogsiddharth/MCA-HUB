import { getSubjectDriveLink, resolveDriveLink } from "@/data/drive-links";
import { resources } from "@/data/resources";
import { semesters } from "@/data/semesters";
import { subjects } from "@/data/subjects";
import type {
  Language,
  Resource,
  ResourceType,
  ResourceWithMeta,
  Semester,
  SortOption,
  Subject,
} from "@/types";

export const RESOURCE_TYPES: ResourceType[] = [
  "Definitions",
  "Short Notes",
  "Complete Notes",
  "PYQ",
  "Revision",
];

export const LANGUAGES: Language[] = ["Hinglish", "English"];

export function getSemesterById(id: number): Semester | undefined {
  return semesters.find((semester) => semester.id === id);
}

export function getSemesterBySlug(slug: string): Semester | undefined {
  return semesters.find((semester) => semester.slug === slug);
}

export function getSubjectBySlug(slug: string): Subject | undefined {
  return subjects.find((subject) => subject.slug === slug);
}

export function getSubjectsBySemester(semesterId: number): Subject[] {
  return subjects.filter((subject) => subject.semesterId === semesterId);
}

export function getPopularSubjects(limit = 6): Subject[] {
  const popular = subjects.filter((s) => s.popular);
  return (popular.length > 0 ? popular : subjects).slice(0, limit);
}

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

  // Resolution order: specific resource Drive URL -> subject/semester Drive URL -> main root Drive URL
  const specificLink = resolveDriveLink(resource.driveUrl);
  const resolved = specificLink.isSpecific
    ? specificLink
    : getSubjectDriveLink(semester.driveKey, subject.driveKey);

  return {
    ...resource,
    subject,
    semester,
    resolvedDriveUrl: resolved.url,
    hasDedicatedDriveLink: resolved.isSpecific,
  };
}

export function getAllResources(): ResourceWithMeta[] {
  return resources.map(hydrateResource);
}

export function getResourcesBySemester(semesterId: number): ResourceWithMeta[] {
  return getAllResources().filter((item) => item.semesterId === semesterId);
}

export function getResourcesBySubject(subjectSlug: string): ResourceWithMeta[] {
  return getAllResources().filter((item) => item.subjectSlug === subjectSlug);
}

export interface ResourceFilterCriteria {
  query?: string;
  semester?: string;
  subject?: string;
  language?: string;
  type?: string;
  sort?: SortOption;
}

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
    switch (sortBy) {
      case "title-asc":
        return a.title.localeCompare(b.title);
      case "title-desc":
        return b.title.localeCompare(a.title);
      case "subject-asc":
        return a.subject.name.localeCompare(b.subject.name);
      case "recommended":
      default: {
        const subjectDiff = a.subject.name.localeCompare(b.subject.name);
        if (subjectDiff !== 0) return subjectDiff;
        return a.resourceType.localeCompare(b.resourceType);
      }
    }
  });
}

export function getSimpleStats() {
  const all = getAllResources();
  const activeSemesterIds = new Set(subjects.map((s) => s.semesterId));

  return {
    totalCategories: all.length,
    totalSubjects: subjects.length,
    activeSemesters: activeSemesterIds.size,
    hinglishCount: all.filter((item) => item.language === "Hinglish").length,
    englishCount: all.filter((item) => item.language === "English").length,
  };
}
