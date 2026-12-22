import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, Globe, HeartHandshake, ShieldAlert } from "lucide-react";
import { getPlatformStats } from "@/lib/resources";
import styles from "./About.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about MCA Notes Hub — an independent, completely free educational initiative created to help MCA students.",
};

export default function AboutPage() {
  const stats = getPlatformStats();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About</span>
          </nav>
          <h1 className="page-hero-title">About MCA Notes Hub</h1>
          <p className="page-hero-desc">
            Learn Together. Grow Together. Making exam-focused MCA study
            resources simple, structured, and freely accessible.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.layout}>
            <div className={styles.mainContent}>
              <div className={styles.card}>
                <h2 className={styles.heading}>Our Mission</h2>
                <p className={styles.paragraph}>
                  MCA Notes Hub is an independent, free educational initiative
                  focused on making quality study resources accessible to MCA
                  students.
                </p>
                <p className={styles.paragraph}>
                  Finding reliable, readable notes shouldn&apos;t require
                  scrolling through dozens of chat messages or paying for
                  locked documents. This platform gathers notes, important
                  definitions, revision PDFs, and previous year question papers
                  in one calm, organized place — with clear support for both{" "}
                  <strong>Hinglish</strong> explanations and{" "}
                  <strong>English</strong> exam-ready material.
                </p>
              </div>

              <div className={styles.valuesGrid}>
                <div className={styles.valueCard}>
                  <span className={styles.iconWrap} aria-hidden="true">
                    <BookOpen size={20} />
                  </span>
                  <h3 className={styles.valueTitle}>Honest &amp; Verified</h3>
                  <p className={styles.valueText}>
                    We only count and enable downloads for real PDF files
                    available in the library. Missing papers are clearly marked
                    instead of showing fake or broken links.
                  </p>
                </div>

                <div className={styles.valueCard}>
                  <span className={styles.iconWrap} aria-hidden="true">
                    <Globe size={20} />
                  </span>
                  <h3 className={styles.valueTitle}>Bilingual Approach</h3>
                  <p className={styles.valueText}>
                    Hinglish helps build conceptual understanding quickly, while
                    English versions support clear academic writing during
                    university exams.
                  </p>
                </div>

                <div className={styles.valueCard}>
                  <span className={styles.iconWrap} aria-hidden="true">
                    <HeartHandshake size={20} />
                  </span>
                  <h3 className={styles.valueTitle}>Completely Free</h3>
                  <p className={styles.valueText}>
                    No accounts, no paywalls, and no paid subscriptions. Every
                    available resource can be previewed and downloaded freely.
                  </p>
                </div>
              </div>

              <div className={styles.disclaimerBox}>
                <span className={styles.disclaimerIcon} aria-hidden="true">
                  <ShieldAlert size={20} />
                </span>
                <div>
                  <h3 className={styles.disclaimerTitle}>
                    Independent Platform Disclaimer
                  </h3>
                  <p className={styles.disclaimerText}>
                    MCA Notes Hub is maintained independently and is{" "}
                    <strong>not</strong> an official website of VBSPU or any
                    university. It is not affiliated with, sponsored by, or
                    endorsed by any university administration. Students should
                    always cross-check official syllabus updates and exam
                    notices from their respective university portal.
                  </p>
                </div>
              </div>
            </div>

            <aside className={styles.sidebar}>
              <div className={styles.sideCard}>
                <h2 className={styles.sideHeading}>Current Library</h2>
                <ul className={styles.statList}>
                  <li>
                    <span>Available PDFs</span>
                    <strong>{stats.totalAvailableResources}</strong>
                  </li>
                  <li>
                    <span>Subjects Covered</span>
                    <strong>{stats.totalSubjectsWithResources}</strong>
                  </li>
                  <li>
                    <span>Hinglish PDFs</span>
                    <strong>{stats.hinglishCount}</strong>
                  </li>
                  <li>
                    <span>English PDFs</span>
                    <strong>{stats.englishCount}</strong>
                  </li>
                  <li>
                    <span>Total Verified Pages</span>
                    <strong>{stats.totalPages}</strong>
                  </li>
                </ul>
                <Link
                  href="/resources"
                  className={`btn btn-primary btn-sm ${styles.sideCta}`}
                >
                  Explore Resources
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
