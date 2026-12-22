import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/data/site-config";
import styles from "../LegalPage.module.css";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Usage terms and independent educational disclaimer for MCA Notes Hub.",
};

export default function TermsOfUsePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Terms of Use</span>
          </nav>
          <h1 className="page-hero-title">Terms of Use</h1>
          <p className="page-hero-desc">
            Simple guidelines for using {siteConfig.name}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <article className={styles.article}>
            <div className={styles.block}>
              <h2>Independent Educational Platform</h2>
              <p>
                {siteConfig.name} is an independent, free educational resource
                directory. It is <strong>not</strong> an official website of
                VBSPU or any university.
              </p>
            </div>

            <div className={styles.block}>
              <h2>Use of Materials</h2>
              <p>
                Study folders linked from this site are intended for personal
                learning and exam preparation. Always verify official syllabus
                details and notices through your university.
              </p>
            </div>

            <p className={styles.updated}>
              Last updated: December 2026 • {siteConfig.name}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
