"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowLeftRight,
  Clock,
  Download,
  ExternalLink,
  FileText,
} from "lucide-react";
import type { ResourceWithMeta } from "@/types";
import { LanguageBadge } from "./LanguageBadge";
import styles from "./PdfViewer.module.css";

interface PdfViewerProps {
  resource: ResourceWithMeta;
  fileSizeLabel: string | null;
}

export function PdfViewer({ resource, fileSizeLabel }: PdfViewerProps) {
  const canSwitch = resource.pairedResource && resource.pairedResource.available;

  return (
    <div className={styles.wrapper}>
      <div className={styles.topBar}>
        <div className={styles.backRow}>
          <Link href="/resources" className={styles.backLink}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Resources
          </Link>
        </div>

        <div className={styles.header}>
          <div className={styles.titleBlock}>
            <div className={styles.badges}>
              <LanguageBadge language={resource.language} size="md" />
              <span className={styles.metaPill}>{resource.resourceType}</span>
              {resource.units && (
                <span className={styles.metaPillOutline}>{resource.units}</span>
              )}
              {resource.year && (
                <span className={styles.metaPillOutline}>{resource.year}</span>
              )}
            </div>

            <h1 className={styles.title}>{resource.title}</h1>

            <p className={styles.subtitle}>
              <Link href={`/subjects/${resource.subject.slug}`}>
                {resource.subject.code
                  ? `${resource.subject.code} — ${resource.subject.name}`
                  : resource.subject.name}
              </Link>
              <span className={styles.sep}>•</span>
              <Link href={`/semesters/${resource.semester.slug}`}>
                {resource.semester.name}
              </Link>
              {typeof resource.pageCount === "number" && (
                <>
                  <span className={styles.sep}>•</span>
                  <span>{resource.pageCount} pages</span>
                </>
              )}
              {fileSizeLabel && (
                <>
                  <span className={styles.sep}>•</span>
                  <span>{fileSizeLabel}</span>
                </>
              )}
            </p>
          </div>

          {resource.available && (
            <div className={styles.actions}>
              {canSwitch && resource.pairedResource && (
                <Link
                  href={`/resources/${resource.pairedResource.id}`}
                  className="btn btn-secondary btn-sm"
                >
                  <ArrowLeftRight size={15} aria-hidden="true" />
                  Switch to {resource.pairedResource.language}
                </Link>
              )}
              <a
                href={resource.filePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <ExternalLink size={15} aria-hidden="true" />
                Open in Tab
              </a>
              <a
                href={resource.filePath}
                download={resource.fileName}
                className="btn btn-primary btn-sm"
              >
                <Download size={15} aria-hidden="true" />
                Download PDF
              </a>
            </div>
          )}
        </div>
      </div>

      {resource.available ? (
        <>
          <div className={styles.mobileHint}>
            <FileText size={16} aria-hidden="true" />
            <span>
              On mobile browsers, if the preview does not scroll smoothly, tap{" "}
              <strong>Open in Tab</strong> or <strong>Download PDF</strong>.
            </span>
          </div>

          <div className={styles.frameWrap}>
            <iframe
              src={`${resource.filePath}#toolbar=1&navpanes=0`}
              title={resource.title}
              className={styles.iframe}
            />
          </div>
        </>
      ) : (
        <div className={styles.unavailableBox}>
          <span className={styles.unavailableIcon} aria-hidden="true">
            <Clock size={28} />
          </span>
          <h2 className={styles.unavailableTitle}>PDF File Coming Soon</h2>
          <p className={styles.unavailableDesc}>
            This resource is listed in the catalog so you know it is planned,
            but the PDF file (<code>{resource.fileName}</code>) has not been
            uploaded yet. Please check back later.
          </p>
          <Link href="/resources" className="btn btn-primary btn-sm">
            <ArrowLeft size={15} aria-hidden="true" />
            Explore Available PDFs
          </Link>
        </div>
      )}
    </div>
  );
}
