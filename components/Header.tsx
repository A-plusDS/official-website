"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import OtherkindLogo from "./OtherkindLogo";
import OtherkindSmileyMotif from "./OtherkindSmileyMotif";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/careers", label: "Careers" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-fresh px-5 py-3 text-sm font-medium text-pine transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-[#253830] bg-pine text-soft backdrop-blur-md lg:border-border lg:bg-soft/95 lg:text-pine">
        <div className="page-x flex h-18 items-center justify-between gap-6 lg:h-20">
          <Link
            href="/"
            className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fresh"
            aria-label="Otherkind Technologies, home"
          >
            <OtherkindLogo animateDots className="block h-auto w-34 text-soft lg:w-40 lg:text-pine" />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(`${item.href}/`)) ||
                (item.href === "/work" && pathname === "/case-studies");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-status={isActive ? "active" : undefined}
                  className="border-b-2 border-transparent py-1 text-sm font-medium tracking-[0.01em] text-pine transition-colors duration-200 hover:border-fresh data-[status=active]:border-fresh"
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-6 text-sm font-medium tracking-[0.01em] text-primary-foreground transition-colors duration-300 hover:bg-fresh hover:text-pine"
            >
              Let&apos;s Talk
            </Link>
          </nav>

          {/* Mobile Menu Trigger (Circular Outline Button on Mobile Obsidian Pine) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-soft/30 text-soft transition-colors duration-200 hover:border-fresh hover:text-fresh lg:hidden"
          >
            <span className="flex flex-col items-end gap-[4.5px]" aria-hidden="true">
              <span className="block h-[1.5px] w-4 rounded-full bg-current" />
              <span className="block h-[1.5px] w-2.5 rounded-full bg-current" />
            </span>
          </button>
        </div>
      </header>

      {/* Fullscreen Obsidian Pine Mobile Navigation Dialog */}
      <div
        id="mobile-nav-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!mobileMenuOpen}
        className={`on-pine fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-pine text-soft transition-all duration-300 ease-soft lg:hidden ${
          mobileMenuOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      >
        {/* Top Row: Transparent Light Logo + Close Button */}
        <div className="page-x flex h-18 items-center justify-between border-b border-[#253830]">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Otherkind Technologies, home"
            className="inline-block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fresh"
          >
            <OtherkindLogo animateDots className="block h-auto w-34 text-soft" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-soft/30 text-soft transition-colors duration-200 hover:border-fresh hover:text-fresh"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Center Staggered Editorial Navigation */}
        <nav className="page-x relative z-10 flex flex-col gap-3 py-8">
          {[...NAV_LINKS, { href: "/contact", label: "Let's Talk" }].map((item, idx) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  transitionDelay: mobileMenuOpen ? `${60 + idx * 45}ms` : "0ms",
                }}
                className={`font-display text-4xl font-medium leading-tight tracking-tight transition-all duration-300 ease-soft ${
                  mobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                } ${
                  item.href === "/contact"
                    ? "text-fresh"
                    : isActive
                    ? "text-gold"
                    : "text-soft hover:text-fresh"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Email + Decorative Living Smiley */}
        <div className="page-x relative z-10 flex items-end justify-between pb-10 pt-4">
          <a
            href="mailto:otherkindtechnologies@gmail.com"
            tabIndex={mobileMenuOpen ? 0 : -1}
            className="text-sm font-medium text-muted-foreground underline decoration-fresh/50 underline-offset-4 transition-colors hover:text-soft"
          >
            otherkindtechnologies@gmail.com
          </a>

          <div className="pointer-events-none -mb-14 -mr-12 w-48 opacity-85">
            <OtherkindSmileyMotif variant="outline" interactive={false} />
          </div>
        </div>
      </div>
    </>
  );
}
