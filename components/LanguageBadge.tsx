import type { Language } from "@/types";
import styles from "./LanguageBadge.module.css";

interface LanguageBadgeProps {
  language: Language;
  size?: "sm" | "md";
}

export function LanguageBadge({ language, size = "sm" }: LanguageBadgeProps) {
  const variantClass =
    language === "Hinglish" ? styles.hinglish : styles.english;
  const sizeClass = size === "md" ? styles.md : styles.sm;

  return (
    <span className={`${styles.badge} ${variantClass} ${sizeClass}`}>
      <span className={styles.dot} aria-hidden="true" />
      {language}
    </span>
  );
}
