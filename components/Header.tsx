"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "./BrandLogo";

export default function Header() {
  const [stripVisible, setStripVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const stripRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  const updateHeaderHeight = useCallback(() => {
    const stripH =
      stripVisible && stripRef.current && stripRef.current.offsetHeight
        ? stripRef.current.offsetHeight
        : 0;
    const navH =
      navRef.current && navRef.current.offsetHeight
        ? navRef.current.offsetHeight
        : 56;
    document.documentElement.style.setProperty(
      "--header-total-height",
      `${stripH + navH}px`
    );
  }, [stripVisible]);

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
      {/* ANNOUNCEMENT STRIP */}
      {stripVisible && (
        <div className="top-strip-cream" id="strip-main" ref={stripRef}>
          <span>
            Your digital product and brand partner · Strategy, Graphic &amp; UI/UX Design, Web &amp; Custom Software
          </span>
          <button
            type="button"
            className="strip-close"
            onClick={() => setStripVisible(false)}
            title="Dismiss"
            aria-label="Dismiss announcement"
          >
            ×
          </button>
        </div>
      )}

      {/* STICKY NAVIGATION */}
      <header className="nav-locked-c" id="top" ref={navRef}>
        <Link href="/" className="nav-brand-link" aria-label="A+ Digital Solutions Home">
          <BrandLogo mode="light" variant="lockup" className="h-[32px] w-auto" />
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
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? "×" : "☰"}
          </button>
        </div>
      </header>

      {/* SELF-CONTAINED MOBILE DRAWER */}
      <div className={`mobile-drawer ${mobileMenuOpen ? "open" : ""}`} id="mobile-drawer">
        <Link href="/services" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
          Services <span>→</span>
        </Link>
        <Link href="/#case-studies" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
          Case Studies <span>→</span>
        </Link>
        <Link href="/about" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
          About <span>→</span>
        </Link>
        <Link href="/insights" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
          Insights <span>→</span>
        </Link>
        <Link href="/careers" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
          Careers <span>→</span>
        </Link>
        <Link href="/contact" className="mobile-drawer-cta" onClick={() => setMobileMenuOpen(false)}>
          Let’s Talk ↗
        </Link>
      </div>
    </>
  );
}
