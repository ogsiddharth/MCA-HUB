import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ExternalLink, FolderClock } from "lucide-react";
import { getSemesterDriveLink, getSubjectDriveLink } from "@/data/drive-links";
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

  const semesterSubjects = getSubjectsBySemester(semester.id);
  const semesterResources = getResourcesBySemester(semester.id);
  const semDrive = getSemesterDriveLink(semester.driveKey);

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
          {semesterSubjects.length > 0 ? (
            <>
              <div className={styles.summaryBar}>
                <p className={styles.summaryText}>
                  <strong>{semesterSubjects.length}</strong>{" "}
                  {semesterSubjects.length === 1 ? "subject" : "subjects"} •{" "}
                  <strong>{semesterResources.length}</strong> resource{" "}
                  {semesterResources.length === 1 ? "category" : "categories"}
                </p>
                <a
                  href={semDrive.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Open on Google Drive
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>

              <div className={styles.subjectSection}>
                <h2 className={styles.subheading}>Subjects</h2>
                <div className={styles.subjectGrid}>
                  {semesterSubjects.map((subject) => {
                    const count = semesterResources.filter(
                      (item) => item.subjectSlug === subject.slug
                    ).length;
                    const drive = getSubjectDriveLink(
                      semester.driveKey,
                      subject.driveKey
                    );
                    return (
                      <div key={subject.slug} className={styles.subjectCard}>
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
                            {count} {count === 1 ? "category" : "categories"}
                          </span>
                        </div>
                        <h3 className={styles.subjectTitle}>
                          <Link href={`/subjects/${subject.slug}`}>
                            {subject.name}
                          </Link>
                        </h3>
                        <p className={styles.subjectDesc}>
                          {subject.description}
                        </p>
                        <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.95rem", flexWrap: "wrap" }}>
                          <Link
                            href={`/subjects/${subject.slug}`}
                            className="btn btn-secondary btn-sm"
                          >
                            View Categories
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                          <a
                            href={drive.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary btn-sm"
                          >
                            Drive
                            <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className={styles.resourcesSection}>
                <h2 className={styles.subheading}>
                  All {semester.shortName} Categories
                </h2>
                <div className={styles.resourceGrid}>
                  {semesterResources.map((resource) => (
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
              <h2 className={styles.emptyTitle}>Coming Soon</h2>
              <p className={styles.emptyDesc}>
                Subjects and resource folders for {semester.name} will be added
                here as soon as they are organized on Google Drive.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", justifyContent: "center" }}>
                <Link href="/semesters/semester-1" className="btn btn-primary btn-sm">
                  <ArrowLeft size={15} aria-hidden="true" />
                  Browse MCA 1st Semester
                </Link>
                <a
                  href={semDrive.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  Open Main Drive Folder
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
