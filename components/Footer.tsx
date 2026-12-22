import Link from "next/link";
import { semesters } from "@/data/semesters";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

export function Footer() {
  const year = new Date().getFullYear();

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
            <h3 className={styles.heading}>Quick Filters</h3>
            <ul className={styles.list}>
              <li>
                <Link href="/resources?language=Hinglish">Hinglish Notes</Link>
              </li>
              <li>
                <Link href="/resources?language=English">English Notes</Link>
              </li>
              <li>
                <Link href="/resources?type=Definitions">
                  Important Definitions
                </Link>
              </li>
              <li>
                <Link href="/resources?type=PYQ">Previous Year Papers</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.disclaimer}>
          <strong>Independent Platform Disclaimer:</strong> MCA Notes Hub is an
          independent, student-focused, completely free educational resource
          platform. It is not officially affiliated with, endorsed by, or
          representing VBSPU or any university.
        </div>

        <div className={styles.bottom}>
          <p>© {year} MCA Notes Hub. Learn Together. Grow Together.</p>
          <p>Free for students • No login required</p>
        </div>
      </div>
    </footer>
  );
}
