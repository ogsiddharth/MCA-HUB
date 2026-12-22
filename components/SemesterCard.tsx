import Link from "next/link";
import { ArrowRight, BookOpen, FolderClock } from "lucide-react";
import type { Semester } from "@/types";
import styles from "./SemesterCard.module.css";

interface SemesterCardProps {
  semester: Semester;
  resourceCount: number;
  subjectCount: number;
}

export function SemesterCard({
  semester,
  resourceCount,
  subjectCount,
}: SemesterCardProps) {
  const hasResources = resourceCount > 0;

  return (
    <Link
      href={`/semesters/${semester.slug}`}
      className={`${styles.card} ${!hasResources ? styles.empty : ""}`}
    >
      <div className={styles.top}>
        <span className={styles.iconWrap} aria-hidden="true">
          {hasResources ? <BookOpen size={20} /> : <FolderClock size={20} />}
        </span>
        <span
          className={`${styles.status} ${
            hasResources ? styles.statusActive : styles.statusSoon
          }`}
        >
          {hasResources ? "Available" : "Coming Soon"}
        </span>
      </div>

      <h3 className={styles.title}>{semester.name}</h3>
      <p className={styles.description}>{semester.description}</p>

      <div className={styles.footer}>
        {hasResources ? (
          <span className={styles.meta}>
            {resourceCount} {resourceCount === 1 ? "PDF" : "PDFs"} •{" "}
            {subjectCount} {subjectCount === 1 ? "Subject" : "Subjects"}
          </span>
        ) : (
          <span className={styles.metaMuted}>Resources coming soon</span>
        )}

        <span className={styles.arrow} aria-hidden="true">
          <ArrowRight size={17} />
        </span>
      </div>
    </Link>
  );
}
