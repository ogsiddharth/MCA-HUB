import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  FolderSearch,
  GraduationCap,
  MousePointerClick,
  Download,
} from "lucide-react";
import { driveLinks, getSubjectDriveLink } from "@/data/drive-links";
import { semesters } from "@/data/semesters";
import { siteConfig } from "@/data/site-config";
import {
  getPopularSubjects,
  getResourcesBySemester,
  getSimpleStats,
  getSubjectsBySemester,
} from "@/lib/resources";
import { SemesterCard } from "@/components/SemesterCard";
import { ShareButton } from "@/components/ShareButton";
import { SocialIcon } from "@/components/SocialIcon";
import styles from "./Home.module.css";

export default function HomePage() {
  const stats = getSimpleStats();
  const popularSubjects = getPopularSubjects(6);

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <span className={styles.heroEyebrow}>
              <GraduationCap size={15} aria-hidden="true" />
              Free &amp; Independent MCA Resource Platform
            </span>
            <h1 className={styles.heroTitle}>Your MCA Journey, Made Easier.</h1>
            <p className={styles.heroDesc}>
              Browse organized MCA study notes, important definitions, previous
              year question papers, and revision folders in Hinglish and English
              — hosted directly on Google Drive for free.
            </p>
            <div className={styles.heroActions}>
              <Link href="/resources" className="btn btn-primary">
                Explore Resources
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a
                href={driveLinks.root}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Open Google Drive
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
            <p className={styles.taglineNote}>{siteConfig.tagline}</p>
          </div>

          <div className={styles.heroCard} aria-label="Platform snapshot">
            <h2 className={styles.heroCardTitle}>Quick Overview</h2>
            <p className={styles.heroCardSub}>
              No login. No registration. Open any folder directly on Google Drive.
            </p>
            <div className={styles.statGrid}>
              <div className={styles.statBox}>
                <span className={styles.statNumber}>{stats.totalSubjects}</span>
                <span className={styles.statLabel}>Subjects Listed</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statNumber}>{stats.totalCategories}</span>
                <span className={styles.statLabel}>Resource Categories</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statNumber}>{stats.hinglishCount}</span>
                <span className={styles.statLabel}>Hinglish Categories</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statNumber}>{stats.englishCount}</span>
                <span className={styles.statLabel}>English Categories</span>
              </div>
            </div>
            <div className={styles.heroCardFoot}>
              <span>Direct access via Google Drive</span>
              <Link href="/resources" className={styles.heroCardLink}>
                Browse all →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Semester */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Structured Learning</span>
              <h2 className="section-title">Browse by Semester</h2>
              <p className="section-subtitle">
                Pick your semester to explore subjects and open the matching
                Google Drive folders.
              </p>
            </div>
            <Link href="/resources" className="btn btn-secondary btn-sm">
              View All Categories
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.semesterGrid}>
            {semesters.map((semester) => {
              const semSubjects = getSubjectsBySemester(semester.id);
              const semResources = getResourcesBySemester(semester.id);
              return (
                <SemesterCard
                  key={semester.id}
                  semester={semester}
                  subjectCount={semSubjects.length}
                  resourceCount={semResources.length}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Subjects */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Quick Access</span>
              <h2 className="section-title">Popular Subjects</h2>
              <p className="section-subtitle">
                Open a subject page for Definitions, Short Notes, Complete Notes,
                PYQs, and Revision folders.
              </p>
            </div>
            <Link href="/semesters/semester-1" className="btn btn-primary btn-sm">
              MCA 1st Semester
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.subjectGrid}>
            {popularSubjects.map((subject) => {
              const semester = semesters.find((s) => s.id === subject.semesterId);
              const drive = semester
                ? getSubjectDriveLink(semester.driveKey, subject.driveKey)
                : { url: driveLinks.root, isSpecific: false };

              return (
                <article key={subject.slug} className={styles.subjectCard}>
                  <div className={styles.subjectTop}>
                    {subject.code ? (
                      <span className={styles.codeBadge}>{subject.code}</span>
                    ) : (
                      <span className={styles.codeMuted}>Subject</span>
                    )}
                    {semester && (
                      <span className={styles.semTag}>{semester.shortName}</span>
                    )}
                  </div>
                  <h3 className={styles.subjectTitle}>
                    <Link href={`/subjects/${subject.slug}`}>
                      {subject.name}
                    </Link>
                  </h3>
                  <p className={styles.subjectDesc}>{subject.description}</p>
                  <div className={styles.subjectActions}>
                    <Link
                      href={`/subjects/${subject.slug}`}
                      className="btn btn-secondary btn-sm"
                    >
                      View Categories
                    </Link>
                    <a
                      href={drive.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      Google Drive
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Simple &amp; Fast</span>
              <h2 className="section-title">How It Works</h2>
              <p className="section-subtitle">
                Everything is organized cleanly so you reach the PDF you need in
                seconds.
              </p>
            </div>
          </div>

          <div className={styles.stepsGrid}>
            <div className={styles.stepCard}>
              <span className={styles.stepIcon} aria-hidden="true">
                <FolderSearch size={21} />
              </span>
              <h3 className={styles.stepTitle}>1. Pick Semester &amp; Subject</h3>
              <p className={styles.stepDesc}>
                Choose your semester, select a subject, and filter by Hinglish,
                English, or resource category.
              </p>
            </div>

            <div className={styles.stepCard}>
              <span className={styles.stepIcon} aria-hidden="true">
                <MousePointerClick size={21} />
              </span>
              <h3 className={styles.stepTitle}>2. Open Google Drive</h3>
              <p className={styles.stepDesc}>
                Click View / Download on Google Drive to open the matching study
                folder safely in a new tab.
              </p>
            </div>

            <div className={styles.stepCard}>
              <span className={styles.stepIcon} aria-hidden="true">
                <Download size={21} />
              </span>
              <h3 className={styles.stepTitle}>3. Read or Download Free</h3>
              <p className={styles.stepDesc}>
                Select any PDF inside Drive to preview online or download for
                offline exam revision — zero sign-in required.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About & Social CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaBox}>
            <div className={styles.ctaContent}>
              <span className={styles.ctaBadge}>
                <BookOpen size={14} aria-hidden="true" />
                About {siteConfig.name}
              </span>
              <h2 className={styles.ctaTitle}>
                Built independently to help MCA students learn together.
              </h2>
              <p className={styles.ctaDesc}>
                Free educational notes, definitions, and PYQ folders organized in
                one calm place. Follow updates on Instagram or share this site
                with your batchmates.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <a
                href={siteConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                <SocialIcon name="instagram" size={16} />
                Instagram ({siteConfig.instagramHandle})
              </a>
              <ShareButton
                label="Share Website"
                className={`btn ${styles.ctaSecondary}`}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
