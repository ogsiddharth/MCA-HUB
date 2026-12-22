import Link from "next/link";
import {
  ArrowLeftRight,
  Clock,
  Download,
  Eye,
  FileText,
} from "lucide-react";
import { formatFileSize } from "@/lib/resources";
import type { ResourceWithMeta } from "@/types";
import { LanguageBadge } from "./LanguageBadge";
import styles from "./ResourceCard.module.css";

interface ResourceCardProps {
  resource: ResourceWithMeta;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const fileSize = formatFileSize(resource.fileSizeBytes);
  const canSwitchLanguage =
    resource.pairedResource && resource.pairedResource.available;

  return (
    <article
      className={`${styles.card} ${
        !resource.available ? styles.unavailableCard : ""
      }`}
    >
      <div className={styles.badges}>
        <LanguageBadge language={resource.language} />
        <span className={styles.typeBadge}>{resource.resourceType}</span>
        {resource.units && <span className={styles.unitBadge}>{resource.units}</span>}
        {resource.year && <span className={styles.unitBadge}>{resource.year}</span>}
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
          {resource.available ? (
            <Link href={`/resources/${resource.id}`} className={styles.titleLink}>
              {resource.title}
            </Link>
          ) : (
            <span>{resource.title}</span>
          )}
        </h3>

        <p className={styles.description}>{resource.description}</p>
      </div>

      <div className={styles.details}>
        {resource.available ? (
          <>
            {typeof resource.pageCount === "number" && (
              <span className={styles.detailItem}>
                <FileText size={14} aria-hidden="true" />
                {resource.pageCount} {resource.pageCount === 1 ? "page" : "pages"}
              </span>
            )}
            {fileSize && <span className={styles.detailItem}>{fileSize}</span>}
            {canSwitchLanguage && resource.pairedResource && (
              <Link
                href={`/resources/${resource.pairedResource.id}`}
                className={styles.switchLink}
              >
                <ArrowLeftRight size={13} aria-hidden="true" />
                {resource.pairedResource.language} version
              </Link>
            )}
          </>
        ) : (
          <span className={styles.unavailableNotice}>
            <Clock size={14} aria-hidden="true" />
            PDF not uploaded yet
          </span>
        )}
      </div>

      <div className={styles.actions}>
        {resource.available ? (
          <>
            <Link
              href={`/resources/${resource.id}`}
              className="btn btn-primary btn-sm"
            >
              <Eye size={15} aria-hidden="true" />
              View PDF
            </Link>
            <a
              href={resource.filePath}
              download={resource.fileName}
              className="btn btn-secondary btn-sm"
            >
              <Download size={15} aria-hidden="true" />
              Download
            </a>
          </>
        ) : (
          <button type="button" className="btn btn-sm btn-disabled" disabled>
            Unavailable — Coming Soon
          </button>
        )}
      </div>
    </article>
  );
}
