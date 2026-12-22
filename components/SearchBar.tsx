"use client";

import { Search, X } from "lucide-react";
import styles from "./SearchBar.module.css";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = "Search subjects, titles, codes (e.g. NMC-101), or topics...",
}: SearchBarProps) {
  return (
    <div className={styles.wrapper} role="search">
      <Search className={styles.icon} size={18} aria-hidden="true" />
      <label htmlFor="resource-search" className="sr-only">
        Search study resources
      </label>
      <input
        id="resource-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={styles.input}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className={styles.clearBtn}
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
