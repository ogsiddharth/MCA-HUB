import styles from "./Logo.module.css";

interface LogoProps {
  showTagline?: boolean;
  inverted?: boolean;
}

export function Logo({ showTagline = false, inverted = false }: LogoProps) {
  return (
    <span className={`${styles.logo} ${inverted ? styles.inverted : ""}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.mark}
        aria-hidden="true"
      >
        <rect
          width="36"
          height="36"
          rx="9"
          fill={inverted ? "#1d5bbf" : "#0f2544"}
        />
        {/* Open book left & right pages */}
        <path
          d="M8.5 11.5C11.8 11.5 15.2 12.2 18 14.1C20.8 12.2 24.2 11.5 27.5 11.5V24.6C24.2 24.6 20.8 25.3 18 27C15.2 25.3 11.8 24.6 8.5 24.6V11.5Z"
          stroke="#ffffff"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Center spine */}
        <path
          d="M18 14.1V27"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Subtle bookmark accent */}
        <path
          d="M22.2 11.9V17.4L23.85 16.2L25.5 17.4V11.6"
          fill="#60a5fa"
        />
      </svg>
      <span className={styles.textWrap}>
        <span className={styles.name}>MCA Notes Hub</span>
        {showTagline && (
          <span className={styles.tagline}>Learn Together. Grow Together.</span>
        )}
      </span>
    </span>
  );
}
