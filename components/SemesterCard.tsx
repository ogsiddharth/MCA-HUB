import Link from "next/link";
import { ArrowRight, BookOpen, FolderClock } from "lucide-react";
import type { Semester } from "@/types";
import styles from "./SemesterCard.module.css";

interface SemesterCardProps {
  semester: Semester;
  subjectCount: number;
  resourceCount: number;
}

export function SemesterCard({
  semester,
  subjectCount,
  resourceCount,
}: SemesterCardProps) {
  const hasContent = subjectCount > 0;

  return (
    <Link
      href={`/semesters/${semester.slug}`}
      className={`${styles.card} ${!hasContent ? styles.empty : ""}`}
    >
      <div className={styles.top}>
        <span className={styles.iconWrap} aria-hidden="true">
          {hasContent ? <BookOpen size={20} /> : <FolderClock size={20} />}
        </span>
        <span
          className={`${styles.status} ${
            hasContent ? styles.statusActive : styles.statusSoon
          }`}
        >
          {hasContent ? "Available" : "Coming Soon"}
        </span>
      </div>

      <h3 className={styles.title}>{semester.name}</h3>
      <p className={styles.description}>{semester.description}</p>

      <div className={styles.footer}>
        {hasContent ? (
          <span className={styles.meta}>
            {subjectCount} {subjectCount === 1 ? "Subject" : "Subjects"} •{" "}
            {resourceCount} {resourceCount === 1 ? "Category" : "Categories"}
          </span>
        ) : (
          <span className={styles.metaMuted}>Coming Soon</span>
        )}

        <span className={styles.arrow} aria-hidden="true">
          <ArrowRight size={17} />
        </span>
      </div>
    </Link>
  );
}
