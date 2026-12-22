import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import styles from "./NotFound.module.css";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <div className={styles.box}>
          <span className={styles.code}>404</span>
          <h1 className={styles.title}>Page not found</h1>
          <p className={styles.text}>
            The page or study resource you are looking for does not exist or may
            have moved.
          </p>
          <div className={styles.actions}>
            <Link href="/" className="btn btn-primary">
              <ArrowLeft size={16} aria-hidden="true" />
              Go Home
            </Link>
            <Link href="/resources" className="btn btn-secondary">
              <Search size={16} aria-hidden="true" />
              Browse Resources
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
