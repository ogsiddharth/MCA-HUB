"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search } from "lucide-react";
import { Logo } from "./Logo";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  // Automatically closes the mobile drawer whenever the route changes
  const menuOpen = openForPath === pathname;

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  function closeMenu() {
    setOpenForPath(null);
  }

  function toggleMenu() {
    setOpenForPath((current) => (current === pathname ? null : pathname));
  }

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="MCA Notes Hub home">
          <Logo />
        </Link>

        <nav className={styles.desktopNav} aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${
                isActive(link.href) ? styles.active : ""
              }`}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link
            href="/resources"
            className={`btn btn-secondary btn-sm ${styles.searchShortcut}`}
            aria-label="Search resources"
          >
            <Search size={15} aria-hidden="true" />
            <span>Search Notes</span>
          </Link>

          <button
            type="button"
            className={styles.menuButton}
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className={styles.mobileNav}
          aria-label="Mobile navigation"
        >
          <div className={`container ${styles.mobileNavInner}`}>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.mobileLink} ${
                  isActive(link.href) ? styles.mobileActive : ""
                }`}
                onClick={closeMenu}
                aria-current={isActive(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/resources"
              className={`btn btn-primary ${styles.mobileCta}`}
              onClick={closeMenu}
            >
              <Search size={16} aria-hidden="true" />
              Browse Resource Library
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
