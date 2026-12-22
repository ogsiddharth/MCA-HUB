import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FileText,
  GraduationCap,
  Languages,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { semesters } from "@/data/semesters";
import {
  getPlatformStats,
  getPopularResources,
  getResourcesBySemester,
  getSubjectsBySemester,
} from "@/lib/resources";
import { SemesterCard } from "@/components/SemesterCard";
import { ResourceCard } from "@/components/ResourceCard";
import { ShareButton } from "@/components/ShareButton";
import styles from "./Home.module.css";

export default function HomePage() {
  const stats = getPlatformStats();
  const popularResources = getPopularResources(6);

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
              Explore free MCA notes, important definitions, previous year
              papers and exam-oriented study resources.
            </p>
            <div className={styles.heroActions}>
              <Link href="/resources" className="btn btn-primary">
                Explore Resources
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/resources?language=Hinglish" className="btn btn-secondary">
                Hinglish Notes
              </Link>
              <Link href="/resources?language=English" className="btn btn-secondary">
                English Notes
              </Link>
            </div>
            <p className={styles.taglineNote}>
              Learn Together. Grow Together.
            </p>
          </div>

          <div className={styles.heroCard} aria-label="Platform highlights">
            <h2 className={styles.heroCardTitle}>Library Snapshot</h2>
            <p className={styles.heroCardSub}>
              Live counts calculated directly from available PDF files.
            </p>
            <div className={styles.statGrid}>
              <div className={styles.statBox}>
                <span className={styles.statNumber}>
                  {stats.totalAvailableResources}
                </span>
                <span className={styles.statLabel}>Available PDFs</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statNumber}>
                  {stats.totalSubjectsWithResources}
                </span>
                <span className={styles.statLabel}>Subjects Covered</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statNumber}>{stats.hinglishCount}</span>
                <span className={styles.statLabel}>Hinglish PDFs</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statNumber}>{stats.englishCount}</span>
                <span className={styles.statLabel}>English PDFs</span>
              </div>
            </div>
            <div className={styles.heroCardFoot}>
              <span>{stats.totalPages} verified pages available</span>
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
                Jump straight to your semester. New subjects and semesters are
                added automatically as PDFs become available.
              </p>
            </div>
            <Link href="/resources" className="btn btn-secondary btn-sm">
              View All Resources
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.semesterGrid}>
            {semesters.map((semester) => {
              const semResources = getResourcesBySemester(semester.id, {
                includeUnavailable: false,
              });
              const semSubjects = getSubjectsBySemester(semester.id);
              return (
                <SemesterCard
                  key={semester.id}
                  semester={semester}
                  resourceCount={semResources.length}
                  subjectCount={semSubjects.length}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Resources */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Most Helpful</span>
              <h2 className="section-title">Popular Resources</h2>
              <p className="section-subtitle">
                Start with high-priority definitions, diagrams, and quick
                revision PDFs ready to view or download.
              </p>
            </div>
            <Link href="/resources" className="btn btn-primary btn-sm">
              Full Library ({stats.totalAvailableResources})
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.resourceGrid}>
            {popularResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </div>
      </section>

      {/* Why MCA Notes Hub */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Built for Students</span>
              <h2 className="section-title">Why MCA Notes Hub?</h2>
              <p className="section-subtitle">
                Simple, distraction-free study materials designed around how MCA
                students actually revise for exams.
              </p>
            </div>
          </div>

          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <span className={styles.featureIcon} aria-hidden="true">
                <Languages size={21} />
              </span>
              <h3 className={styles.featureTitle}>Hinglish &amp; English</h3>
              <p className={styles.featureDesc}>
                Understand concepts easily with simple Hinglish notes, and
                switch to clean academic English whenever both versions exist.
              </p>
            </div>

            <div className={styles.featureCard}>
              <span className={styles.featureIcon} aria-hidden="true">
                <Layers size={21} />
              </span>
              <h3 className={styles.featureTitle}>Subject-Wise Organization</h3>
              <p className={styles.featureDesc}>
                No scattered messaging-group files. Everything is neatly grouped
                by semester, subject, language, and resource type.
              </p>
            </div>

            <div className={styles.featureCard}>
              <span className={styles.featureIcon} aria-hidden="true">
                <FileText size={21} />
              </span>
              <h3 className={styles.featureTitle}>Fast Viewing &amp; Downloads</h3>
              <p className={styles.featureDesc}>
                Preview original unmodified PDFs directly in your browser or
                download them for offline revision on laptop or mobile.
              </p>
            </div>

            <div className={styles.featureCard}>
              <span className={styles.featureIcon} aria-hidden="true">
                <ShieldCheck size={21} />
              </span>
              <h3 className={styles.featureTitle}>Free &amp; Independent</h3>
              <p className={styles.featureDesc}>
                No accounts, no paywalls, and no hidden subscriptions. Built
                independently to support students with zero friction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Share CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaBox}>
            <div className={styles.ctaContent}>
              <span className={styles.ctaBadge}>
                <Sparkles size={14} aria-hidden="true" />
                Help Your Classmates
              </span>
              <h2 className={styles.ctaTitle}>
                Found these notes helpful? Share with your batch.
              </h2>
              <p className={styles.ctaDesc}>
                Pass MCA Notes Hub along to friends preparing for semester
                exams so everyone can revise together for free.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <ShareButton className="btn btn-accent" />
              <Link href="/about" className={`btn ${styles.ctaSecondary}`}>
                <BookOpen size={16} aria-hidden="true" />
                About Our Mission
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
