"use client";

import { useMemo, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FileQuestion, RotateCcw } from "lucide-react";
import {
  filterAndSortResources,
  LANGUAGES,
  RESOURCE_TYPES,
} from "@/lib/resources";
import type {
  ResourceWithMeta,
  Semester,
  SortOption,
  Subject,
} from "@/types";
import { SearchBar } from "./SearchBar";
import { FilterPanel } from "./FilterPanel";
import { ResourceCard } from "./ResourceCard";
import styles from "./ResourcesLibraryClient.module.css";

interface ResourcesLibraryClientProps {
  initialResources: ResourceWithMeta[];
  semesters: Semester[];
  subjects: Subject[];
}

export function ResourcesLibraryClient({
  initialResources,
  semesters,
  subjects,
}: ResourcesLibraryClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [semester, setSemester] = useState(
    () => searchParams.get("semester") ?? "all"
  );
  const [subject, setSubject] = useState(
    () => searchParams.get("subject") ?? "all"
  );
  const [language, setLanguage] = useState(
    () => searchParams.get("language") ?? "all"
  );
  const [type, setType] = useState(() => searchParams.get("type") ?? "all");
  const [sort, setSort] = useState<SortOption>(
    () => (searchParams.get("sort") as SortOption) || "recommended"
  );

  // Sync URL query params when filters change so links can be shared directly
  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (semester !== "all") params.set("semester", semester);
    if (subject !== "all") params.set("subject", subject);
    if (language !== "all") params.set("language", language);
    if (type !== "all") params.set("type", type);
    if (sort !== "recommended") params.set("sort", sort);

    const qs = params.toString();
    router.replace(qs ? `/resources?${qs}` : "/resources", { scroll: false });
  }, [query, semester, subject, language, type, sort, router]);

  const filteredSubjects = useMemo(() => {
    if (semester === "all") return subjects;
    return subjects.filter((item) => String(item.semesterId) === semester);
  }, [semester, subjects]);

  const filteredResources = useMemo(
    () =>
      filterAndSortResources(initialResources, {
        query,
        semester,
        subject,
        language,
        type,
        sort,
      }),
    [initialResources, query, semester, subject, language, type, sort]
  );

  const availableMatches = filteredResources.filter((r) => r.available).length;
  const hasActiveFilters =
    query.trim().length > 0 ||
    semester !== "all" ||
    subject !== "all" ||
    language !== "all" ||
    type !== "all" ||
    sort !== "recommended";

  function handleSemesterChange(value: string) {
    setSemester(value);
    if (value !== "all" && subject !== "all") {
      const stillValid = subjects.some(
        (item) => item.slug === subject && String(item.semesterId) === value
      );
      if (!stillValid) setSubject("all");
    }
  }

  function handleReset() {
    setQuery("");
    setSemester("all");
    setSubject("all");
    setLanguage("all");
    setType("all");
    setSort("recommended");
  }

  return (
    <div className={styles.wrapper}>
      <SearchBar value={query} onChange={setQuery} />

      <div className={styles.quickPills} aria-label="Quick language filters">
        <button
          type="button"
          onClick={() => setLanguage("all")}
          className={`${styles.pill} ${language === "all" ? styles.pillActive : ""}`}
        >
          All Languages
        </button>
        {LANGUAGES.map((lang) => (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(language === lang ? "all" : lang)}
            className={`${styles.pill} ${language === lang ? styles.pillActive : ""}`}
          >
            {lang}
          </button>
        ))}
        <span className={styles.pillDivider} aria-hidden="true" />
        {RESOURCE_TYPES.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setType(type === item ? "all" : item)}
            className={`${styles.pill} ${type === item ? styles.pillActive : ""}`}
          >
            {item}
          </button>
        ))}
      </div>

      <FilterPanel
        semesters={semesters}
        subjects={filteredSubjects}
        languages={LANGUAGES}
        resourceTypes={RESOURCE_TYPES}
        selectedSemester={semester}
        selectedSubject={subject}
        selectedLanguage={language}
        selectedType={type}
        selectedSort={sort}
        onSemesterChange={handleSemesterChange}
        onSubjectChange={setSubject}
        onLanguageChange={setLanguage}
        onTypeChange={setType}
        onSortChange={setSort}
        onReset={handleReset}
        hasActiveFilters={hasActiveFilters}
      />

      <div className={styles.resultsBar} aria-live="polite">
        <p className={styles.countText}>
          Showing <strong>{filteredResources.length}</strong>{" "}
          {filteredResources.length === 1 ? "entry" : "entries"} (
          {availableMatches} available to view &amp; download)
        </p>
      </div>

      {filteredResources.length > 0 ? (
        <div className={styles.grid}>
          {filteredResources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon} aria-hidden="true">
            <FileQuestion size={28} />
          </span>
          <h2 className={styles.emptyTitle}>No matching resources found</h2>
          <p className={styles.emptyDesc}>
            Try clearing a filter or searching with another subject name, code
            (like NMC-101), or topic keyword.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="btn btn-primary btn-sm"
            >
              <RotateCcw size={15} aria-hidden="true" />
              Reset All Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
