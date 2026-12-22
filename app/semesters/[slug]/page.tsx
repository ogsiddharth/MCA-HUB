import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, FolderClock } from "lucide-react";
import { semesters } from "@/data/semesters";
import {
  getResourcesBySemester,
  getSemesterBySlug,
  getSubjectsBySemester,
} from "@/lib/resources";
import { ResourceCard } from "@/components/ResourceCard";
import styles from "./SemesterPage.module.css";

interface SemesterPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return semesters.map((semester) => ({ slug: semester.slug }));
}

export async function generateMetadata({
  params,
}: SemesterPageProps): Promise<Metadata> {
  const { slug } = await params;
  const semester = getSemesterBySlug(slug);

  if (!semester) {
    return { title: "Semester Not Found" };
  }

  return {
    title: semester.name,
    description: semester.description,
  };
}

export default async function SemesterPage({ params }: SemesterPageProps) {
  const { slug } = await params;
  const semester = getSemesterBySlug(slug);

  if (!semester) {
    notFound();
  }

  const allSemesterResources = getResourcesBySemester(semester.id, {
    includeUnavailable: true,
  });
  const availableResources = allSemesterResources.filter((r) => r.available);
  const semesterSubjects = getSubjectsBySemester(semester.id);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/resources">Resources</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{semester.name}</span>
          </nav>

          <h1 className="page-hero-title">{semester.name}</h1>
          <p className="page-hero-desc">{semester.description}</p>

          <div className={styles.semTabs} aria-label="Switch semester">
            {semesters.map((item) => (
              <Link
                key={item.id}
                href={`/semesters/${item.slug}`}
                className={`${styles.semTab} ${
                  item.id === semester.id ? styles.semTabActive : ""
                }`}
              >
                {item.shortName}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {allSemesterResources.length > 0 ? (
            <>
              <div className={styles.summaryBar}>
                <p className={styles.summaryText}>
                  <strong>{availableResources.length}</strong> available{" "}
                  {availableResources.length === 1 ? "PDF" : "PDFs"} across{" "}
                  <strong>{semesterSubjects.length}</strong>{" "}
                  {semesterSubjects.length === 1 ? "subject" : "subjects"}
                </p>
                <Link
                  href={`/resources?semester=${semester.id}`}
                  className="btn btn-secondary btn-sm"
                >
                  Filter in Library
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>

              {semesterSubjects.length > 0 && (
                <div className={styles.subjectSection}>
                  <h2 className={styles.subheading}>Subjects</h2>
                  <div className={styles.subjectGrid}>
                    {semesterSubjects.map((subject) => {
                      const count = availableResources.filter(
                        (item) => item.subjectSlug === subject.slug
                      ).length;
                      return (
                        <Link
                          key={subject.slug}
                          href={`/subjects/${subject.slug}`}
                          className={styles.subjectCard}
                        >
                          <div className={styles.subjectTop}>
                            {subject.code ? (
                              <span className={styles.codeBadge}>
                                {subject.code}
                              </span>
                            ) : (
                              <span className={styles.codePlaceholder}>
                                Subject
                              </span>
                            )}
                            <span className={styles.subjectCount}>
                              {count} {count === 1 ? "PDF" : "PDFs"}
                            </span>
                          </div>
                          <h3 className={styles.subjectTitle}>{subject.name}</h3>
                          <p className={styles.subjectDesc}>
                            {subject.description}
                          </p>
                          <span className={styles.subjectLinkText}>
                            Open subject page <ArrowRight size={14} aria-hidden="true" />
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className={styles.resourcesSection}>
                <h2 className={styles.subheading}>All {semester.shortName} Resources</h2>
                <div className={styles.resourceGrid}>
                  {allSemesterResources.map((resource) => (
                    <ResourceCard key={resource.id} resource={resource} />
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className={styles.emptyBox}>
              <span className={styles.emptyIcon} aria-hidden="true">
                <FolderClock size={30} />
              </span>
              <h2 className={styles.emptyTitle}>Resources coming soon</h2>
              <p className={styles.emptyDesc}>
                Study notes, definitions, and previous year question papers for{" "}
                {semester.name} have not been uploaded yet. We only publish real,
                verified files — check back as new semesters are added.
              </p>
              <Link href="/resources" className="btn btn-primary btn-sm">
                <ArrowLeft size={15} aria-hidden="true" />
                Browse Available Resources
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
