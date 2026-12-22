"use client";

import { RotateCcw, SlidersHorizontal } from "lucide-react";
import type {
  Language,
  ResourceType,
  Semester,
  SortOption,
  Subject,
} from "@/types";
import styles from "./FilterPanel.module.css";

interface FilterPanelProps {
  semesters: Semester[];
  subjects: Subject[];
  languages: Language[];
  resourceTypes: ResourceType[];
  selectedSemester: string;
  selectedSubject: string;
  selectedLanguage: string;
  selectedType: string;
  selectedSort: SortOption;
  onSemesterChange: (value: string) => void;
  onSubjectChange: (value: string) => void;
  onLanguageChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onSortChange: (value: SortOption) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

export function FilterPanel({
  semesters,
  subjects,
  languages,
  resourceTypes,
  selectedSemester,
  selectedSubject,
  selectedLanguage,
  selectedType,
  selectedSort,
  onSemesterChange,
  onSubjectChange,
  onLanguageChange,
  onTypeChange,
  onSortChange,
  onReset,
  hasActiveFilters,
}: FilterPanelProps) {
  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.heading}>
          <SlidersHorizontal size={16} aria-hidden="true" />
          Filter &amp; Sort
        </span>
        {hasActiveFilters && (
          <button type="button" onClick={onReset} className={styles.resetBtn}>
            <RotateCcw size={13} aria-hidden="true" />
            Reset
          </button>
        )}
      </div>

      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor="filter-semester" className={styles.label}>
            Semester
          </label>
          <select
            id="filter-semester"
            value={selectedSemester}
            onChange={(event) => onSemesterChange(event.target.value)}
            className={styles.select}
          >
            <option value="all">All Semesters</option>
            {semesters.map((semester) => (
              <option key={semester.id} value={String(semester.id)}>
                {semester.name}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="filter-subject" className={styles.label}>
            Subject
          </label>
          <select
            id="filter-subject"
            value={selectedSubject}
            onChange={(event) => onSubjectChange(event.target.value)}
            className={styles.select}
          >
            <option value="all">All Subjects</option>
            {subjects.map((subject) => (
              <option key={subject.slug} value={subject.slug}>
                {subject.code ? `${subject.code} — ${subject.shortName}` : subject.name}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="filter-language" className={styles.label}>
            Language
          </label>
          <select
            id="filter-language"
            value={selectedLanguage}
            onChange={(event) => onLanguageChange(event.target.value)}
            className={styles.select}
          >
            <option value="all">All Languages</option>
            {languages.map((language) => (
              <option key={language} value={language}>
                {language}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="filter-type" className={styles.label}>
            Resource Type
          </label>
          <select
            id="filter-type"
            value={selectedType}
            onChange={(event) => onTypeChange(event.target.value)}
            className={styles.select}
          >
            <option value="all">All Types</option>
            {resourceTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="filter-sort" className={styles.label}>
            Sort By
          </label>
          <select
            id="filter-sort"
            value={selectedSort}
            onChange={(event) =>
              onSortChange(event.target.value as SortOption)
            }
            className={styles.select}
          >
            <option value="recommended">Recommended</option>
            <option value="subject-asc">Subject (A–Z)</option>
            <option value="title-asc">Title (A–Z)</option>
            <option value="title-desc">Title (Z–A)</option>
            <option value="pages-desc">Most Pages</option>
          </select>
        </div>
      </div>
    </div>
  );
}
