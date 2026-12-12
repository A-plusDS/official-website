"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./journal.css";

type EssayCategory = "all" | "brand" | "design" | "web" | "studio";

interface EssayItem {
  slug: string;
  cat: Exclude<EssayCategory, "all">;
  kicker: string;
  title: string;
  summary: string;
  readTime: string;
  image: string;
  alt: string;
}

const ESSAYS: EssayItem[] = [
  {
    slug: "/insights/why-brand-clarity-matters-before-code",
    cat: "brand",
    kicker: "Brand & Strategy",
    title: "Why Brand Clarity Matters Before Writing Line One of Code",
    summary:
      "When teams jump straight into wireframes and software builds without resolving positioning, audience language, and visual hierarchy, every downstream decision becomes slower and more expensive to unwind.",
    readTime: "By A+ Digital Solutions · 5 min read",
    image: "/assets/clients/native_crate/jars_turmeric_ginger_approved.jpg",
    alt: "Native Crate spice export brand identity and retail jar packaging designed by A+ Digital Solutions",
  },
  {
    slug: "/insights/bridging-figma-systems-to-production",
    cat: "design",
    kicker: "Design & Engineering",
    title: "Bridging Figma Component Systems to Production Software",
    summary:
      "Practical conventions our designers and engineers share—from spacing scales and token naming to edge-state specifications—so shipped software preserves design discipline.",
    readTime: "By A+ Digital Solutions · 6 min read",
    image: "/assets/services/cap_02_uiux.jpg",
    alt: "Layered UI and component system architecture diagram representing A+ Digital Solutions product design",
  },
  {
    slug: "/insights/designing-websites-coherent-beyond-launch",
    cat: "web",
    kicker: "Web & Technology",
    title: "Designing Websites That Stay Coherent Beyond Launch",
    summary:
      "Most company websites erode within six months of launch—not because of poor aesthetics on day one, but because content models and page grids were never built to evolve.",
    readTime: "By A+ Digital Solutions · 5 min read",
    image: "/assets/services/cap_03_web.jpg",
    alt: "Layered desktop, tablet, and mobile responsive web architecture illustration by A+ Digital Solutions",
  },
  {
    slug: "/insights/building-connected-digital-products",
    cat: "studio",
    kicker: "Studio Perspectives",
    title: "Inside A+ Studio: Building Connected Digital Products",
    summary:
      "Why A+ operates around a close-knit core team and a vetted specialist network—and how keeping strategy, design, and engineering under one roof changes the quality of what ships.",
    readTime: "By A+ Digital Solutions · 5 min read",
    image: "/assets/hero_architectural_courtyard.jpg",
    alt: "Warm golden-hour architectural limestone courtyard representing A+ Digital Solutions studio atmosphere",
  },
];

const CATEGORIES: { id: EssayCategory; label: string }[] = [
  { id: "all", label: "All Essays" },
  { id: "brand", label: "Brand & Strategy" },
  { id: "design", label: "Design & Engineering" },
  { id: "web", label: "Web & Technology" },
  { id: "studio", label: "Studio Perspectives" },
];

export default function InsightsPage() {
  const [activeCat, setActiveCat] = useState<EssayCategory>("all");

  const filteredEssays =
    activeCat === "all"
      ? ESSAYS
      : ESSAYS.filter((item) => item.cat === activeCat);

  const countLabel = `${String(filteredEssays.length).padStart(2, "0")} ${
    filteredEssays.length === 1 ? "Essay" : "Essays"
  }`;

  return (
    <div id="top" className="journal-page">
      <Header />

      {/* COMPACT EDITORIAL MASTHEAD */}
      <section className="journal-mast">
        <div className="journal-wrap">
          <div className="journal-mast-top">
            <div className="journal-eyebrow">
              <svg
                viewBox="0 0 100 84"
                style={{ height: "11px", width: "auto", display: "block", flexShrink: 0 }}
                aria-hidden="true"
              >
                <path
                  d="M 10 76 L 42 8 L 74 76"
                  fill="none"
                  stroke="#091A14"
                  strokeWidth={3.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line
                  x1="24"
                  y1="48"
                  x2="92"
                  y2="48"
                  stroke="#091A14"
                  strokeWidth={3.8}
                  strokeLinecap="round"
                />
                <line
                  x1="78"
                  y1="34"
                  x2="78"
                  y2="62"
                  stroke="#091A14"
                  strokeWidth={3.8}
                  strokeLinecap="round"
                />
              </svg>
              <span>A+ Journal</span>
            </div>
            <Link href="/" className="journal-home-crumb">
              ← Home
            </Link>
          </div>

          <h1>Insights &amp; Perspectives</h1>
        </div>
      </section>

      {/* REFINED CATEGORY NAVIGATION */}
      <nav
        className="journal-nav-strip"
        aria-label="Filter essays by category"
      >
        <div className="journal-wrap journal-nav-inner">
          <div className="journal-cat-tabs" role="tablist">
            {CATEGORIES.map((tab) => {
              const isActive = activeCat === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`journal-cat-tab${isActive ? " active" : ""}`}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCat(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <span className="journal-count-label" id="journal-count">
            {countLabel}
          </span>
        </div>
      </nav>

      {/* EDITORIAL PUBLICATION BODY */}
      <main className="journal-main">
        <div className="journal-wrap">
          {activeCat === "all" ? (
            <div id="editorial-default-view">
              {/* FEATURED ARTICLE SPREAD */}
              <Link href={ESSAYS[0].slug} className="feature-spread">
                <div className="feature-spread-media">
                  <img src={ESSAYS[0].image} alt={ESSAYS[0].alt} />
                </div>
                <div className="feature-spread-content">
                  <div className="story-kicker">
                    <span>Featured</span>
                    <span className="story-kicker-muted">
                      · {ESSAYS[0].kicker}
                    </span>
                  </div>
                  <h2>{ESSAYS[0].title}</h2>
                  <p>{ESSAYS[0].summary}</p>
                  <div className="story-meta-foot">
                    <span>{ESSAYS[0].readTime}</span>
                    <span className="story-cta-link">
                      <span>Read Article</span>
                      <span className="arrow">→</span>
                    </span>
                  </div>
                </div>
              </Link>

              {/* SECONDARY EDITORIAL COLLECTION (ASYMMETRIC 7:5 MAGAZINE GRID) */}
              <div className="collection-header">
                <h2>Latest Essays</h2>
                <span>Strategy · Design · Engineering</span>
              </div>

              <div className="editorial-magazine-grid">
                <Link href={ESSAYS[1].slug} className="secondary-lead">
                  <div className="secondary-lead-media">
                    <img src={ESSAYS[1].image} alt={ESSAYS[1].alt} />
                  </div>
                  <div className="story-kicker">
                    <span>{ESSAYS[1].kicker}</span>
                  </div>
                  <h3>{ESSAYS[1].title}</h3>
                  <p>{ESSAYS[1].summary}</p>
                  <div className="story-meta-foot">
                    <span>{ESSAYS[1].readTime}</span>
                    <span className="story-cta-link">
                      <span>Read Article</span>
                      <span className="arrow">→</span>
                    </span>
                  </div>
                </Link>

                <div className="stacked-rail">
                  {ESSAYS.slice(2).map((essay) => (
                    <Link
                      key={essay.slug}
                      href={essay.slug}
                      className="stacked-story"
                    >
                      <div className="stacked-story-media">
                        <img src={essay.image} alt={essay.alt} />
                      </div>
                      <div className="story-kicker">
                        <span>{essay.kicker}</span>
                      </div>
                      <h3>{essay.title}</h3>
                      <p>{essay.summary}</p>
                      <div className="stacked-story-meta">
                        <span>{essay.readTime}</span>
                        <span className="story-cta-link">
                          <span>Read Article</span>
                          <span className="arrow">→</span>
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div
              className="filtered-list is-active"
              id="editorial-filtered-view"
              aria-live="polite"
            >
              {filteredEssays.map((essay) => (
                <Link
                  key={essay.slug}
                  href={essay.slug}
                  className="filtered-story"
                >
                  <div className="filtered-story-media">
                    <img src={essay.image} alt={essay.alt} />
                  </div>
                  <div className="filtered-story-body">
                    <div className="story-kicker">
                      <span>{essay.kicker}</span>
                    </div>
                    <h3>{essay.title}</h3>
                    <p>{essay.summary}</p>
                    <div className="story-meta-foot">
                      <span>{essay.readTime}</span>
                      <span className="story-cta-link">
                        <span>Read Article</span>
                        <span className="arrow">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* UNDERSTATED STUDIO CONVERSATION BAND */}
          <section
            className="journal-closing-strip"
            aria-label="Start a conversation with A+"
          >
            <div className="journal-closing-copy">
              <h2>
                Have a brand, website, or product challenge worth exploring?
              </h2>
              <p>
                Speak with our team about bringing strategy, design, and technology together around your next build.
              </p>
            </div>
            <Link href="/contact" className="btn-pill-light">
              Start a Conversation →
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
