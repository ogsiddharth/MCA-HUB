import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, FolderOpen } from "lucide-react";
import { subjects } from "@/data/subjects";
import {
  getResourcesBySubject,
  getSemesterById,
  getSubjectBySlug,
  groupSubjectResources,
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
  const allSubjectResources = getResourcesBySubject(subject.slug, {
    includeUnavailable: true,
  });
  const availableResources = allSubjectResources.filter((r) => r.available);
  const hinglishCount = availableResources.filter(
    (r) => r.language === "Hinglish"
  ).length;
  const englishCount = availableResources.filter(
    (r) => r.language === "English"
  ).length;
  const groups = groupSubjectResources(allSubjectResources);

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
            <span className={styles.statChip}>
              <strong>{availableResources.length}</strong> available{" "}
              {availableResources.length === 1 ? "PDF" : "PDFs"}
            </span>
            <span className={styles.statChip}>
              <strong>{hinglishCount}</strong> Hinglish
            </span>
            <span className={styles.statChip}>
              <strong>{englishCount}</strong> English
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {groups.length > 0 ? (
            <div className={styles.groups}>
              {groups.map((group) => (
                <div key={group.label} className={styles.groupBlock}>
                  <h2 className={styles.groupTitle}>{group.label}</h2>
                  <div className={styles.grid}>
                    {group.items.map((resource) => (
                      <ResourceCard key={resource.id} resource={resource} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyBox}>
              <FolderOpen size={28} aria-hidden="true" />
              <p>No resources have been added for this subject yet.</p>
            </div>
          )}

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
