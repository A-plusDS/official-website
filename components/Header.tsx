"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "./BrandLogo";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  const updateHeaderHeight = useCallback(() => {
    const navH =
      navRef.current && navRef.current.offsetHeight
        ? navRef.current.offsetHeight
        : 56;
    document.documentElement.style.setProperty(
      "--header-total-height",
      `${navH}px`
    );
  }, []);

  useEffect(() => {
    updateHeaderHeight();
    window.addEventListener("resize", updateHeaderHeight, { passive: true });
    return () => {
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, [updateHeaderHeight]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const isContactPage = pathname === "/contact";

  return (
    <>
      {/* STICKY NAVIGATION */}
      <header className="nav-locked-c" id="top" ref={navRef}>
        <Link href="/" className="nav-brand-link" aria-label="A+ Digital Solutions Home">
          <BrandLogo mode="light" variant="lockup" />
        </Link>

        <ul className="nav-links-dark">
          <li>
            <Link
              href="/services"
              className={pathname === "/services" ? "nav-active" : ""}
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              href="/#case-studies"
              className={pathname === "/case-studies" ? "nav-active" : ""}
            >
              Case Studies
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className={pathname === "/about" ? "nav-active" : ""}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/insights"
              className={pathname?.startsWith("/insights") ? "nav-active" : ""}
            >
              Insights
            </Link>
          </li>
          <li>
            <Link
              href="/careers"
              className={pathname === "/careers" ? "nav-active" : ""}
            >
              Careers
            </Link>
          </li>
        </ul>

        <div className="nav-right-actions">
          {!isContactPage && (
            <Link href="/contact" className="header-cta-desktop">
              Let&apos;s Talk ↗
            </Link>
          )}
          <button
            type="button"
            className={`mobile-menu-btn ${mobileMenuOpen ? "is-open" : ""}`}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-drawer"
          >
            <span className="hamburger-box" aria-hidden="true">
              <span className="hamburger-line line-top" />
              <span className="hamburger-line line-mid" />
              <span className="hamburger-line line-bot" />
            </span>
          </button>
        </div>
      </header>

      {/* BACKDROP OVERLAY */}
      <div
        className={`mobile-drawer-backdrop ${mobileMenuOpen ? "open" : ""}`}
        aria-hidden="true"
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* SELF-CONTAINED ANIMATED MOBILE DRAWER */}
      <nav
        className={`mobile-drawer ${mobileMenuOpen ? "open" : ""}`}
        id="mobile-drawer"
        aria-label="Mobile navigation"
        aria-hidden={!mobileMenuOpen}
      >
        <div className="mobile-drawer-inner">
          <div className="mobile-drawer-content">
            <Link
              href="/services"
              className={`mobile-nav-link ${pathname === "/services" ? "is-current" : ""}`}
              style={{ transitionDelay: mobileMenuOpen ? "70ms" : "0ms" }}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>Services</span>
              <span className="mobile-nav-arrow" aria-hidden="true">→</span>
            </Link>
            <Link
              href="/#case-studies"
              className={`mobile-nav-link ${pathname === "/case-studies" ? "is-current" : ""}`}
              style={{ transitionDelay: mobileMenuOpen ? "115ms" : "0ms" }}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>Case Studies</span>
              <span className="mobile-nav-arrow" aria-hidden="true">→</span>
            </Link>
            <Link
              href="/about"
              className={`mobile-nav-link ${pathname === "/about" ? "is-current" : ""}`}
              style={{ transitionDelay: mobileMenuOpen ? "160ms" : "0ms" }}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>About</span>
              <span className="mobile-nav-arrow" aria-hidden="true">→</span>
            </Link>
            <Link
              href="/insights"
              className={`mobile-nav-link ${pathname?.startsWith("/insights") ? "is-current" : ""}`}
              style={{ transitionDelay: mobileMenuOpen ? "205ms" : "0ms" }}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>Insights</span>
              <span className="mobile-nav-arrow" aria-hidden="true">→</span>
            </Link>
            <Link
              href="/careers"
              className={`mobile-nav-link ${pathname === "/careers" ? "is-current" : ""}`}
              style={{ transitionDelay: mobileMenuOpen ? "250ms" : "0ms" }}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>Careers</span>
              <span className="mobile-nav-arrow" aria-hidden="true">→</span>
            </Link>
            <Link
              href="/contact"
              className="mobile-drawer-cta"
              style={{ transitionDelay: mobileMenuOpen ? "295ms" : "0ms" }}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>Let’s Talk</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
