import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, Globe, HeartHandshake, ShieldAlert } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { getSimpleStats } from "@/lib/resources";
import styles from "./About.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about MCA Notes Hub — an independent, free educational initiative organizing MCA study resources on Google Drive.",
};

export default function AboutPage() {
  const stats = getSimpleStats();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About</span>
          </nav>
          <h1 className="page-hero-title">About {siteConfig.name}</h1>
          <p className="page-hero-desc">
            {siteConfig.tagline} Making free MCA study resources easy to find
            and download from Google Drive.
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
                  {siteConfig.name} is an independent, completely free
                  educational initiative focused on making quality study
                  materials accessible to MCA students.
                </p>
                <p className={styles.paragraph}>
                  All notes, important definitions, PYQs, and revision PDFs are
                  stored cleanly in Google Drive so students can open, read, or
                  download what they need without logins, forms, or paywalls.
                </p>
              </div>

              <div className={styles.valuesGrid}>
                <div className={styles.valueCard}>
                  <span className={styles.iconWrap} aria-hidden="true">
                    <BookOpen size={20} />
                  </span>
                  <h3 className={styles.valueTitle}>Organized Simply</h3>
                  <p className={styles.valueText}>
                    Browse by semester, subject, category, and language instead
                    of searching through messy chat groups.
                  </p>
                </div>

                <div className={styles.valueCard}>
                  <span className={styles.iconWrap} aria-hidden="true">
                    <Globe size={20} />
                  </span>
                  <h3 className={styles.valueTitle}>Hinglish &amp; English</h3>
                  <p className={styles.valueText}>
                    Simple Hinglish for quick understanding and clear academic
                    English for university exam preparation.
                  </p>
                </div>

                <div className={styles.valueCard}>
                  <span className={styles.iconWrap} aria-hidden="true">
                    <HeartHandshake size={20} />
                  </span>
                  <h3 className={styles.valueTitle}>Always Free</h3>
                  <p className={styles.valueText}>
                    No student login, no registration, no subscriptions, and no
                    tracking. Direct Google Drive access for everyone.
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
                    {siteConfig.name} is maintained independently and is{" "}
                    <strong>not</strong> an official website of VBSPU or any
                    university. Students should always verify official syllabus
                    updates and exam notices from their respective university.
                  </p>
                </div>
              </div>
            </div>

            <aside className={styles.sidebar}>
              <div className={styles.sideCard}>
                <h2 className={styles.sideHeading}>Directory Summary</h2>
                <ul className={styles.statList}>
                  <li>
                    <span>Subjects Listed</span>
                    <strong>{stats.totalSubjects}</strong>
                  </li>
                  <li>
                    <span>Resource Categories</span>
                    <strong>{stats.totalCategories}</strong>
                  </li>
                  <li>
                    <span>Hinglish Categories</span>
                    <strong>{stats.hinglishCount}</strong>
                  </li>
                  <li>
                    <span>English Categories</span>
                    <strong>{stats.englishCount}</strong>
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
