import Link from "next/link";
import type { Metadata } from "next";
import { Mail, MessageSquarePlus, Clock } from "lucide-react";
import styles from "./Contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact details and future feedback channel information for MCA Notes Hub.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact</span>
          </nav>
          <h1 className="page-hero-title">Contact</h1>
          <p className="page-hero-desc">
            Feedback, error reports, and note contribution channels for MCA
            Notes Hub.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.card}>
              <span className={styles.iconWrap} aria-hidden="true">
                <Mail size={22} />
              </span>
              <h2 className={styles.title}>Contact Details Coming Soon</h2>
              <p className={styles.text}>
                Official contact details (email and community links) will be
                published here shortly. Right now, this platform is hosted as a
                simple, static resource library with no accounts or tracking.
              </p>
              <div className={styles.placeholderPill}>
                <Clock size={15} aria-hidden="true" />
                Email placeholder — to be added later
              </div>
            </div>

            <div className={styles.card}>
              <span className={styles.iconWrap} aria-hidden="true">
                <MessageSquarePlus size={22} />
              </span>
              <h2 className={styles.title}>Future Contributions</h2>
              <p className={styles.text}>
                The architecture is ready to grow with additional semesters,
                subjects, PYQs, and student-submitted notes in both Hinglish and
                English. Once contact details are live, you will be able to
                share notes or suggest corrections directly.
              </p>
              <Link href="/resources" className="btn btn-secondary btn-sm">
                Back to Resource Library
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
