import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/data/site-config";
import styles from "../LegalPage.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "MCA Notes Hub is a simple static website with no logins, no database, and no personal tracking.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Privacy Policy</span>
          </nav>
          <h1 className="page-hero-title">Privacy Policy</h1>
          <p className="page-hero-desc">
            {siteConfig.name} is a completely free, static educational directory.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <article className={styles.article}>
            <div className={styles.block}>
              <h2>Zero Personal Data Collection</h2>
              <ul>
                <li>No student login or registration.</li>
                <li>No database storing visitor details.</li>
                <li>No analytics tracking, advertising cookies, or notifications.</li>
                <li>No IP addresses, emails, or phone numbers collected.</li>
              </ul>
            </div>

            <div className={styles.block}>
              <h2>External Google Drive Links</h2>
              <p>
                Clicking View / Download opens Google Drive in a new tab so you
                can read or download study PDFs directly. When you visit Google
                Drive, Google&apos;s own privacy policy applies.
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
