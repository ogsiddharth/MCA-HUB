import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Clock, ExternalLink } from "lucide-react";
import { getSubjectDriveLink } from "@/data/drive-links";
import { subjects } from "@/data/subjects";
import {
  getResourcesBySubject,
  getSemesterById,
  getSubjectBySlug,
  RESOURCE_TYPES,
} from "@/lib/resources";
import { ResourceCard } from "@/components/ResourceCard";
import styles from "./SubjectPage.module.css";

interface SubjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return subjects.map((subject) => ({ slug: subject.slug }));
}

export async function generateMetadata({
  params,
}: SubjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const subject = getSubjectBySlug(slug);

  if (!subject) {
    return { title: "Subject Not Found" };
  }

  const label = subject.code ? `${subject.code} — ${subject.name}` : subject.name;
  return {
    title: label,
    description: subject.description,
  };
}

export default async function SubjectPage({ params }: SubjectPageProps) {
  const { slug } = await params;
  const subject = getSubjectBySlug(slug);

  if (!subject) {
    notFound();
  }

  const semester = getSemesterById(subject.semesterId);
  const subjectResources = getResourcesBySubject(subject.slug);
  const drive = semester
    ? getSubjectDriveLink(semester.driveKey, subject.driveKey)
    : getSubjectDriveLink("semester1", subject.driveKey);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            {semester && (
              <>
                <Link href={`/semesters/${semester.slug}`}>
                  {semester.name}
                </Link>
                <span aria-hidden="true">/</span>
              </>
            )}
            <span aria-current="page">{subject.shortName}</span>
          </nav>

          <div className={styles.heroMeta}>
            {subject.code && (
              <span className={styles.codeBadge}>{subject.code}</span>
            )}
            {semester && <span className={styles.semPill}>{semester.name}</span>}
          </div>

          <h1 className="page-hero-title">{subject.name}</h1>
          <p className="page-hero-desc">{subject.description}</p>

          <div className={styles.statsRow}>
            <a
              href={drive.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              View / Download on Google Drive
              <ExternalLink size={15} aria-hidden="true" />
            </a>
            <span className={styles.statChip}>
              {drive.isSpecific
                ? "Direct subject folder linked"
                : "Opens main Google Drive folder"}
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.groups}>
            {RESOURCE_TYPES.map((categoryType) => {
              const items = subjectResources.filter(
                (item) => item.resourceType === categoryType
              );

              return (
                <div key={categoryType} className={styles.groupBlock}>
                  <h2 className={styles.groupTitle}>{categoryType}</h2>
                  {items.length > 0 ? (
                    <div className={styles.grid}>
                      {items.map((resource) => (
                        <ResourceCard key={resource.id} resource={resource} />
                      ))}
                    </div>
                  ) : (
                    <div className={styles.emptyBox}>
                      <Clock size={22} aria-hidden="true" />
                      <p>
                        <strong>Coming Soon</strong> — {categoryType} folder for{" "}
                        {subject.shortName} has not been linked yet.
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className={styles.backRow}>
            {semester && (
              <Link
                href={`/semesters/${semester.slug}`}
                className="btn btn-secondary btn-sm"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                Back to {semester.name}
              </Link>
            )}
            <Link href="/resources" className="btn btn-ghost btn-sm">
              Browse Full Library
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
