"use client";

import React, { useState } from "react";
import Link from "next/link";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  const [servicesOpen, setServicesOpen] = useState(true);
  const [studioOpen, setStudioOpen] = useState(false);

  const toggleGroup = (which: "services" | "studio") => {
    if (typeof window !== "undefined" && window.innerWidth > 640) return;
    if (which === "services") setServicesOpen((prev) => !prev);
    if (which === "studio") setStudioOpen((prev) => !prev);
  };

  const scrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="container-wide">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link href="/" className="nav-brand-link" aria-label="A+ Digital Solutions">
              <BrandLogo mode="light" variant="lockup" className="h-[28px] w-auto" />
            </Link>
            <p className="footer-brand-desc">
              A creative digital partner shaping strategy, brand identity, product design, and custom software for ambitious teams.
            </p>
            <div className="footer-contact-stack">
              <a
                href="mailto:Aplusdigitalsolutions.tech@gmail.com"
                className="footer-email-pill"
              >
                <span>Aplusdigitalsolutions.tech@gmail.com</span>
                <span>↗</span>
              </a>
              <div className="footer-socials" aria-label="Social Media Channels">
                <a
                  href="#instagram-url"
                  className="social-slot-pill"
                  title="Instagram URL slot ready"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </a>
                <a
                  href="#linkedin-url"
                  className="social-slot-pill"
                  title="LinkedIn URL slot ready"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a
                  href="#x-url"
                  className="social-slot-pill"
                  title="X URL slot ready"
                >
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                  </svg>
                  <span>X</span>
                </a>
              </div>
            </div>
          </div>

          <div className={`footer-group ${servicesOpen ? "open" : ""}`}>
            <button
              type="button"
              className="footer-col-title"
              onClick={() => toggleGroup("services")}
            >
              <span>Services</span>
              <span className="footer-col-plus">{servicesOpen ? "−" : "+"}</span>
            </button>
            <ul className="footer-links-list">
              <li>
                <Link href="/services#branding">Brand, Strategy &amp; Graphic Design</Link>
              </li>
              <li>
                <Link href="/services#design">UI/UX &amp; Product Design</Link>
              </li>
              <li>
                <Link href="/services#web">Web Engineering</Link>
              </li>
              <li>
                <Link href="/services#wordpress">WordPress Studio</Link>
              </li>
              <li>
                <Link href="/services#software">Web Apps, Mobile &amp; SaaS</Link>
              </li>
              <li>
                <Link href="/services#qa">Consulting &amp; QA Support</Link>
              </li>
            </ul>
          </div>

          <div className={`footer-group ${studioOpen ? "open" : ""}`}>
            <button
              type="button"
              className="footer-col-title"
              onClick={() => toggleGroup("studio")}
            >
              <span>Studio</span>
              <span className="footer-col-plus">{studioOpen ? "−" : "+"}</span>
            </button>
            <ul className="footer-links-list">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/case-studies">Case Studies</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/insights">Insights</Link>
              </li>
              <li>
                <Link href="/careers">Careers</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 A+ Digital Solutions. Strategy · Brand Craft · Technology.</span>
          <button type="button" onClick={scrollToTop} className="footer-top-link">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
