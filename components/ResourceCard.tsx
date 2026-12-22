import Link from "next/link";
import { Clock, ExternalLink, FolderOpen } from "lucide-react";
import type { ResourceWithMeta } from "@/types";
import { LanguageBadge } from "./LanguageBadge";
import styles from "./ResourceCard.module.css";

interface ResourceCardProps {
  resource: ResourceWithMeta;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <article
      className={`${styles.card} ${
        resource.comingSoon ? styles.unavailableCard : ""
      }`}
    >
      <div className={styles.badges}>
        <LanguageBadge language={resource.language} />
        <span className={styles.typeBadge}>{resource.resourceType}</span>
        {resource.units && (
          <span className={styles.unitBadge}>{resource.units}</span>
        )}
        {resource.year && (
          <span className={styles.unitBadge}>{resource.year}</span>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.metaTop}>
          <Link
            href={`/subjects/${resource.subject.slug}`}
            className={styles.subjectLink}
          >
            {resource.subject.code
              ? `${resource.subject.code} • ${resource.subject.shortName}`
              : resource.subject.shortName}
          </Link>
          <span className={styles.dotSep} aria-hidden="true">
            •
          </span>
          <Link
            href={`/semesters/${resource.semester.slug}`}
            className={styles.semLink}
          >
            {resource.semester.shortName}
          </Link>
        </div>

        <h3 className={styles.title}>
          <Link
            href={`/subjects/${resource.subject.slug}`}
            className={styles.titleLink}
          >
            {resource.title}
          </Link>
        </h3>

        <p className={styles.description}>{resource.description}</p>
      </div>

      <div className={styles.details}>
        {resource.comingSoon ? (
          <span className={styles.unavailableNotice}>
            <Clock size={14} aria-hidden="true" />
            Coming Soon
          </span>
        ) : (
          <span className={styles.detailItem}>
            <FolderOpen size={14} aria-hidden="true" />
            {resource.hasDedicatedDriveLink
              ? "Opens dedicated Drive folder"
              : "Opens main Google Drive folder"}
          </span>
        )}
      </div>

      <div className={styles.actions}>
        {resource.comingSoon ? (
          <button type="button" className="btn btn-sm btn-disabled" disabled>
            Coming Soon
          </button>
        ) : (
          <a
            href={resource.resolvedDriveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <span>View / Download on Google Drive</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
