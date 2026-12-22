import Link from "next/link";
import type { Metadata } from "next";
import { ExternalLink, FolderOpen } from "lucide-react";
import { getActiveSocialLinks, siteConfig } from "@/data/site-config";
import { SocialIcon } from "@/components/SocialIcon";
import styles from "./Contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with MCA Notes Hub on Instagram (@siiddharth.15) or visit the GitHub repository.",
};

export default function ContactPage() {
  const socialLinks = getActiveSocialLinks();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact</span>
          </nav>
          <h1 className="page-hero-title">Contact &amp; Connect</h1>
          <p className="page-hero-desc">
            Follow {siteConfig.name} for updates, or reach out regarding
            corrections and new study material suggestions.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.card}>
              <span className={styles.iconWrap} aria-hidden="true">
                <SocialIcon name="instagram" size={22} />
              </span>
              <h2 className={styles.title}>Official Links</h2>
              <p className={styles.text}>
                Telegram will appear here once available. Connect using the
                active links below:
              </p>

              <div className={styles.socialList}>
                {socialLinks.map((social) => (
                  <a
                    key={social.key}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      social.key === "instagram"
                        ? "btn btn-primary btn-sm"
                        : "btn btn-secondary btn-sm"
                    }
                  >
                    <SocialIcon name={social.key} size={16} />
                    <span>
                      {social.label}
                      {social.handle ? ` (${social.handle})` : ""}
                    </span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className={styles.card}>
              <span className={styles.iconWrap} aria-hidden="true">
                <FolderOpen size={22} />
              </span>
              <h2 className={styles.title}>Direct Google Drive Access</h2>
              <p className={styles.text}>
                All study resources live in the main Google Drive folder. No
                account, approval, or form submission is needed.
              </p>
              <a
                href={siteConfig.mainDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                Open Google Drive Folder
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
