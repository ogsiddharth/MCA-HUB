import Link from "next/link";
import { semesters } from "@/data/semesters";
import { getActiveSocialLinks, siteConfig } from "@/data/site-config";
import { Logo } from "./Logo";
import { SocialIcon } from "./SocialIcon";
import styles from "./Footer.module.css";

export function Footer() {
  const year = new Date().getFullYear();
  const socialLinks = getActiveSocialLinks();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logoLink}>
              <Logo showTagline inverted />
            </Link>
            <p className={styles.summary}>
              An independent, free educational initiative helping MCA students
              access structured study notes, important definitions, and exam
              revision PDFs in Hinglish and English.
            </p>

            {socialLinks.length > 0 && (
              <div className={styles.socialRow} aria-label="Social links">
                {socialLinks.map((social) => (
                  <a
                    key={social.key}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                    aria-label={
                      social.handle
                        ? `${social.label} (${social.handle})`
                        : social.label
                    }
                  >
                    <SocialIcon name={social.key} />
                    <span>{social.handle ?? social.label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className={styles.heading}>Platform</h3>
            <ul className={styles.list}>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/resources">Resources Library</Link>
              </li>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={styles.heading}>Semesters</h3>
            <ul className={styles.list}>
              {semesters.map((semester) => (
                <li key={semester.id}>
                  <Link href={`/semesters/${semester.slug}`}>
                    {semester.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.heading}>Legal &amp; Filters</h3>
            <ul className={styles.list}>
              <li>
                <Link href="/resources?language=Hinglish">Hinglish Notes</Link>
              </li>
              <li>
                <Link href="/resources?language=English">English Notes</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms of Use</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.disclaimer}>
          <strong>Independent Platform Disclaimer:</strong> {siteConfig.name} is
          an independent, student-focused, completely free educational resource
          platform. It is not officially affiliated with, endorsed by, or
          representing VBSPU or any university.
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {siteConfig.name}. {siteConfig.tagline}
          </p>
          <p>Free for students • No login required</p>
        </div>
      </div>
    </footer>
  );
}
