"use client";

import React, { useState } from "react";
import Link from "next/link";
import BrandLogo from "./BrandLogo";

interface ServiceStageItem {
  num: string;
  catId: string;
  listTitle: string;
  title: string;
  desc: string;
  ctaLabel: string;
  href: string;
}

const serviceData: ServiceStageItem[] = [
  {
    num: "01",
    catId: "01 / BRAND & STRATEGY",
    listTitle: "Brand, Strategy & Graphic Design",
    title: "Brand, Strategy & Graphic Design",
    desc: "Positioning, naming, export packaging, brand guidelines & collateral.",
    ctaLabel: "Brand Services",
    href: "/services#branding",
  },
  {
    num: "02",
    catId: "02 / WEB & SOFTWARE",
    listTitle: "Web, UI/UX & Custom Software",
    title: "Web, UI/UX & Custom Software",
    desc: "Websites, applications, user experiences & custom digital platforms.",
    ctaLabel: "Web & Software",
    href: "/services#web",
  },
  {
    num: "03",
    catId: "03 / WORDPRESS STUDIO",
    listTitle: "WordPress Studio",
    title: "WordPress Studio",
    desc: "Custom themes, curated plugins, content setup & maintenance.",
    ctaLabel: "WordPress Studio",
    href: "/services#wordpress",
  },
  {
    num: "04",
    catId: "04 / CONSULTING & QA",
    listTitle: "Consulting & QA Support",
    title: "Consulting & QA Support",
    desc: "Product strategy, roadmap, QA testing & post-launch care.",
    ctaLabel: "Consulting & QA",
    href: "/services#qa",
  },
];

export default function HomeServicesStage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = serviceData[activeIdx];

  return (
    <div className="section-two-wrap" id="services">
      <section className="section-two">
        <div className="container-wide">
          {/* Centered Two-Column Composition */}
          <div className="sec2-stage">
            {/* LEFT COLUMN: Eyebrow, Heading, Description & 4 Interactive Tabs */}
            <div className="sec2-left-col">
              <div className="sec2-eyebrow">
                <BrandLogo mode="dark" variant="mark" className="h-3 w-auto" />
                <span>WHAT WE DELIVER</span>
              </div>

              <h2 className="sec2-headline">
                We build digital products and brands people remember.
              </h2>
              <p className="sec2-desc">
                Strategy, brand and graphic craft, UI/UX design, and custom software aligned cleanly under one roof.
              </p>

              {/* Interactive 4-Item List */}
              <div
                className="interactive-list"
                role="tablist"
                aria-label="A+ Digital Solutions Services"
              >
                {serviceData.map((item, idx) => {
                  const isActive = activeIdx === idx;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      className={`int-item ${isActive ? "active" : ""}`}
                      role="tab"
                      aria-selected={isActive}
                      id={`tab-srv-${idx}`}
                      aria-controls={`service-scene-${idx}`}
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => setActiveIdx(idx)}
                    >
                      <div className="int-item-row">
                        <div className="int-item-left">
                          <span className="int-num">{item.num}</span>
                          <span className="int-title">{item.listTitle}</span>
                        </div>
                        <span className="int-arrow" aria-hidden="true">
                          →
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Large Showcase Card */}
            <div className="stage-showcase-wrap">
              <div className="showcase-card">
                {/* Card Header */}
                <div className="showcase-card-header">
                  <span className="showcase-cat-id" id="showcase-cat-id">
                    {current.catId}
                  </span>
                  <div className="showcase-brand-mark" aria-hidden="true">
                    <svg viewBox="0 0 100 84" className="showcase-mark-svg">
                      <path
                        d="M 10 76 L 42 8 L 74 76"
                        fill="none"
                        stroke="#FAF9F5"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <line
                        x1="24"
                        y1="48"
                        x2="92"
                        y2="48"
                        stroke="#FAF9F5"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                      <line
                        x1="78"
                        y1="34"
                        x2="78"
                        y2="62"
                        stroke="#FAF9F5"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>

                {/* Visual Stage Centerpiece (Pre-rendered Cross-Fading Scenes) */}
                <div className="showcase-visual-stage" id="showcase-visual-stage">
                  {/* SCENE 01: BRAND & STRATEGY (NATIVE CRATE AUTHENTIC SPICES) */}
                  <div
                    className={`service-scene ${activeIdx === 0 ? "active" : ""}`}
                    id="service-scene-0"
                    role="tabpanel"
                    aria-labelledby="tab-srv-0"
                  >
                    <div
                      className="scene-brand-stage"
                      aria-label="Brand identity and export packaging for Native Crate"
                    >
                      <div className="scene-nc-seal" aria-hidden="true">
                        <span className="nc-seal-dot" />
                        <span className="nc-seal-text">EXPORT READY · AGRO &amp; SPICE</span>
                      </div>

                      <div className="scene-nc-book">
                        <div className="nc-book-inner">
                          <div className="nc-book-emblem-wrap">
                            <img
                              src="/assets/clients/native_crate/native_crate_logo_clean.png"
                              alt="Native Crate Logo"
                              className="nc-book-logo-img"
                            />
                          </div>
                          <div className="nc-book-rule" aria-hidden="true" />
                          <span className="nc-book-sub">
                            Brand Guidelines &amp; Identity System
                          </span>
                        </div>
                        <div className="nc-book-shadow" aria-hidden="true" />
                      </div>

                      <div className="scene-nc-pouch-sec">
                        <img
                          src="/assets/clients/native_crate/pouch_hibiscus_clean.png"
                          alt="Native Crate Hibiscus Zobo Leaves Kraft Packaging"
                          className="nc-pouch-img-sec"
                        />
                        <div className="nc-pouch-sec-shadow" aria-hidden="true" />
                      </div>

                      <div className="scene-nc-pouch-main">
                        <img
                          src="/assets/clients/native_crate/pouch_chili_clean.png"
                          alt="Native Crate Dried Chili Pepper Export Packaging"
                          className="nc-pouch-img-main"
                        />
                        <div className="nc-pouch-main-shadow" aria-hidden="true" />
                      </div>

                      <div className="scene-nc-card" aria-hidden="true">
                        <div className="nc-card-header-row">
                          <img
                            src="/assets/clients/native_crate/native_crate_logo_transparent.png"
                            alt="Native Crate botanical logo"
                            className="nc-card-logo-img"
                          />
                        </div>
                        <div className="nc-card-footer-row">
                          <span className="nc-card-role">Global Agro &amp; Spices Export</span>
                          <span className="nc-card-origin">Abuja · London</span>
                        </div>
                        <div className="nc-card-shadow" aria-hidden="true" />
                      </div>
                    </div>
                  </div>

                  {/* SCENE 02: WEB, UI/UX & CUSTOM SOFTWARE (EVENTLY AI) */}
                  <div
                    className={`service-scene ${activeIdx === 1 ? "active" : ""}`}
                    id="service-scene-1"
                    role="tabpanel"
                    aria-labelledby="tab-srv-1"
                  >
                    <div
                      className="scene-software-stage"
                      aria-label="Digital product interface for Evently AI"
                    >
                      <div className="scene-software-laptop">
                        <div className="software-lid">
                          <div className="software-bezel">
                            <div className="software-screen">
                              <div className="evently-nav">
                                <div className="evently-brand">
                                  <span className="evently-logo-txt">Evently</span>
                                  <span className="evently-logo-ai">AI</span>
                                </div>
                                <div className="evently-nav-tabs">
                                  <span className="evently-active-tab">How it Works</span>
                                  <span>Templates</span>
                                  <span>Music &amp; QR</span>
                                  <span>Pricing</span>
                                </div>
                              </div>

                              <div className="evently-workspace">
                                <div className="evently-card-preview">
                                  <div>
                                    <span className="evently-pill-status">
                                      ● AI Invitation Generated · Live
                                    </span>
                                    <h4 className="evently-event-title">
                                      Amara &amp; Chinedu
                                    </h4>
                                    <p className="evently-event-sub">
                                      Traditional Marriage · Luxury Gold theme, culturally tailored story copy &amp; QR pass.
                                    </p>
                                    <div className="evently-gold-bar" />
                                  </div>
                                  <span className="evently-card-btn">
                                    Create Your Invitation ↗
                                  </span>
                                </div>

                                <div className="evently-tracker-col">
                                  <div className="evently-stat-box">
                                    <div className="evently-stat-hdr">
                                      <span className="evently-stat-label">RSVP Confirmed</span>
                                      <span className="evently-stat-num">142 / 180</span>
                                    </div>
                                    <div className="evently-prog-bar">
                                      <div className="evently-prog-fill" />
                                    </div>
                                  </div>
                                  <div className="evently-schedule-box">
                                    <div className="evently-item-row">
                                      <span className="evently-time-tag">STYLE</span>
                                      <span>African Heritage</span>
                                    </div>
                                    <div className="evently-item-row">
                                      <span className="evently-time-tag">MEDIA</span>
                                      <span>6 Photos + Music</span>
                                    </div>
                                    <div className="evently-item-row">
                                      <span className="evently-time-tag">SHARE</span>
                                      <span>Link &amp; QR Tracking</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="software-base-deck" />
                      </div>

                      <div className="scene-software-phone">
                        <div className="software-phone-island" />
                        <div className="evently-phone-screen">
                          <div className="evently-phone-brand">
                            <span className="evently-phone-logo">Evently AI</span>
                          </div>
                          <div className="evently-phone-card">
                            <span
                              style={{
                                fontSize: "5.5px",
                                color: "#C5A26F",
                                letterSpacing: "0.08em",
                                textTransform: "uppercase",
                                display: "block",
                                marginBottom: "2px",
                              }}
                            >
                              You are invited
                            </span>
                            <h5 className="evently-phone-title">Amara &amp; Chinedu</h5>
                            <p className="evently-phone-date">
                              Traditional Marriage · Lagos
                            </p>
                            <span className="evently-rsvp-btn-yes">
                              Accept with Pleasure ✓
                            </span>
                            <span className="evently-rsvp-btn-no">
                              Decline with Regret
                            </span>
                          </div>
                          <div className="evently-phone-badge">
                            142 Guests Confirmed
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SCENE 03: WORDPRESS STUDIO (THE BOLD REVIEWS) */}
                  <div
                    className={`service-scene ${activeIdx === 2 ? "active" : ""}`}
                    id="service-scene-2"
                    role="tabpanel"
                    aria-labelledby="tab-srv-2"
                  >
                    <div
                      className="scene-wp-stage"
                      aria-label="WordPress editorial publication for The Bold Reviews"
                    >
                      <div className="scene-wp-laptop">
                        <div className="wp-lid">
                          <div className="wp-bezel">
                            <div className="wp-screen">
                              <div className="wp-site-header">
                                <span className="tbr-logo-text">THE BOLD REVIEWS</span>
                                <div className="wp-site-nav">
                                  <span>Reviews</span>
                                  <span>Tech</span>
                                  <span>Wellness</span>
                                  <span>Home</span>
                                  <svg
                                    width="10"
                                    height="10"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                  >
                                    <circle cx="11" cy="11" r="8" />
                                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                  </svg>
                                </div>
                              </div>

                              <div className="wp-featured-stage">
                                <div>
                                  <span className="wp-review-kicker">
                                    EDITOR&apos;S CHOICE · WELLNESS
                                  </span>
                                  <h4 className="wp-review-headline">
                                    ROVAY Red Light Brush Review: Does It Really Work?
                                  </h4>
                                  <p className="wp-review-sub">
                                    We tested ROVAY&apos;s microcurrent and red light scalp therapy over 60 days to verify hair density and growth claims.
                                  </p>
                                  <span className="wp-review-btn">
                                    Read Full Review →
                                  </span>
                                </div>
                                <div className="wp-review-score-box">
                                  <span className="wp-score-kicker">EDITORIAL SCORE</span>
                                  <span className="wp-score-num">9.2</span>
                                  <span className="wp-score-verdict">
                                    EDITOR&apos;S CHOICE
                                  </span>
                                </div>
                              </div>

                              <div className="wp-subgrid">
                                <div className="wp-mini-card">
                                  <span className="wp-mini-cat">TECH</span>
                                  <p className="wp-mini-title">
                                    Can You Microwave Aluminium Foil?
                                  </p>
                                </div>
                                <div className="wp-mini-card">
                                  <span className="wp-mini-cat">WELLNESS</span>
                                  <p className="wp-mini-title">
                                    Best Red Light Face Masks of 2026
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="wp-base-deck" />
                      </div>

                      <div className="scene-wp-phone">
                        <div className="wp-phone-island" />
                        <div className="wp-phone-header">
                          <span className="wp-phone-logo">THE BOLD REVIEWS</span>
                          <span className="wp-phone-menu-icon">☰</span>
                        </div>
                        <div className="wp-phone-body">
                          <div className="wp-phone-card">
                            <span className="wp-phone-badge">WELLNESS</span>
                            <h5 className="wp-phone-title">
                              ROVAY Red Light Brush Review
                            </h5>
                            <span
                              style={{
                                fontSize: "6px",
                                fontWeight: 700,
                                color: "#B91C1C",
                              }}
                            >
                              ★ 9.2 / 10 · Editor&apos;s Choice
                            </span>
                          </div>
                          <div
                            style={{
                              fontSize: "6px",
                              color: "#64748B",
                              lineHeight: 1.3,
                            }}
                          >
                            Tested across 60 days of clinical daily use.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SCENE 04: CONSULTING & QA */}
                  <div
                    className={`service-scene ${activeIdx === 3 ? "active" : ""}`}
                    id="service-scene-3"
                    role="tabpanel"
                    aria-labelledby="tab-srv-3"
                  >
                    <div
                      className="scene-consulting-stage"
                      aria-label="A+ Studio delivery framework and QA testing standards"
                    >
                      <div className="scene-consulting-device">
                        <div className="consulting-lid">
                          <div className="consulting-bezel">
                            <div className="consulting-screen">
                              <div className="consulting-screen-top">
                                <span className="consulting-title">
                                  A+ Delivery Framework
                                </span>
                                <span className="consulting-framework-tag">
                                  Delivery Workflow
                                </span>
                              </div>

                              <div className="consulting-workflow-list">
                                <div className="workflow-row">
                                  <span className="workflow-label">
                                    01 · Discovery &amp; Strategy
                                  </span>
                                  <div className="workflow-track">
                                    <div className="workflow-bar bar-phase1" />
                                  </div>
                                  <span className="workflow-phase-tag">Phase 01</span>
                                </div>
                                <div className="workflow-row">
                                  <span className="workflow-label">
                                    02 · Brand &amp; Interface Systems
                                  </span>
                                  <div className="workflow-track">
                                    <div className="workflow-bar bar-phase2" />
                                  </div>
                                  <span className="workflow-phase-tag">Phase 02</span>
                                </div>
                                <div className="workflow-row">
                                  <span className="workflow-label">
                                    03 · Full-Stack Build
                                  </span>
                                  <div className="workflow-track">
                                    <div className="workflow-bar bar-phase3" />
                                  </div>
                                  <span className="workflow-phase-tag">Phase 03</span>
                                </div>
                                <div className="workflow-row">
                                  <span className="workflow-label">
                                    04 · Quality Assurance
                                  </span>
                                  <div className="workflow-track">
                                    <div className="workflow-bar bar-phase4" />
                                  </div>
                                  <span className="workflow-phase-tag">Phase 04</span>
                                </div>
                                <div className="workflow-row">
                                  <span className="workflow-label">
                                    05 · Deployment &amp; Care
                                  </span>
                                  <div className="workflow-track">
                                    <div className="workflow-bar bar-phase5" />
                                  </div>
                                  <span className="workflow-phase-tag">Phase 05</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="consulting-base-deck" />
                      </div>

                      <div className="scene-qa-card">
                        <div className="qa-card-header">
                          Quality Assurance Standard
                        </div>
                        <span className="qa-card-sub">Verification Disciplines</span>
                        <div className="qa-card-list">
                          <div className="qa-card-item">
                            <span className="qa-card-bullet" />
                            <span>Cross-Device &amp; Browser Matrix</span>
                          </div>
                          <div className="qa-card-item">
                            <span className="qa-card-bullet" />
                            <span>Accessibility (WCAG 2.1 AA)</span>
                          </div>
                          <div className="qa-card-item">
                            <span className="qa-card-bullet" />
                            <span>Performance &amp; Core Web Vitals</span>
                          </div>
                          <div className="qa-card-item">
                            <span className="qa-card-bullet" />
                            <span>Interactive Workflows &amp; Forms</span>
                          </div>
                          <div className="qa-card-item">
                            <span className="qa-card-bullet" />
                            <span>Security &amp; SSL Pre-Flight</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer Meta Link */}
                <div className="showcase-card-footer">
                  <div className="showcase-footer-left">
                    <h3 className="showcase-stage-title" id="stage-title">
                      {current.title}
                    </h3>
                    <p className="showcase-stage-desc" id="stage-desc">
                      {current.desc}
                    </p>
                  </div>
                  <Link href={current.href} className="showcase-meta-link" id="stage-cta">
                    <span>{current.ctaLabel}</span>{" "}
                    <span className="meta-link-arrow">↗</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Section Two Bottom Discovery CTA Band */}
          <div className="sec2-bottom-band">
            <div className="sec2-bottom-copy">
              <span className="sec2-bottom-prompt">Tell us what you&apos;re building.</span>
              <span className="sec2-bottom-sub">
                Let&apos;s explore what&apos;s possible together.
              </span>
            </div>
            <Link href="/contact?topic=start-project" className="btn-discovery-cta">
              <span>Discuss Your Project</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
