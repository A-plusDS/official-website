import React from "react";
import Link from "next/link";

export default function HomeHero() {
  return (
    <section className="hero-studio" id="hero">
      {/* Cinematic Golden-Hour Background Layer with Subtle Ken Burns Reveal */}
      <div className="hero-bg-layer" aria-hidden="true" />

      {/* Soft Animated Sunlight Bloom Shift in Upper-Left */}
      <div className="hero-sunlight-bloom" aria-hidden="true" />

      <div className="hero-studio-container">
        <div className="hero-grid">
          {/* Left: Studio Positioning & CTAs with Champagne Italic Editorial Accent */}
          <div className="hero-content">
            <div className="hero-headline-wrap">
              <div className="hero-vertical-accent" aria-hidden="true" />
              <h1 className="hero-headline">
                <span className="hero-line hero-line-1">We turn ambitious</span>
                <span className="hero-line hero-line-2">
                  <em className="hero-italic-gold">ideas into brands</em>
                </span>
                <span className="hero-line hero-line-3">and digital experiences.</span>
              </h1>
            </div>

            <p className="hero-lead">
              Strategy, design and technology that move businesses forward.
            </p>

            <div className="hero-cta-group">
              <Link href="/contact?topic=start-project" className="btn-hero-primary">
                <span>Start a Project</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>
              <a href="#case-studies" className="btn-hero-secondary">
                <span>Explore Our Work</span>
                <span className="btn-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* Right: Pure Architectural Colonnade & Physical Signage Stage */}
          <div
            className="hero-visual-stage"
            aria-label="A+ Digital Solutions classical architectural courtyard with physically integrated dimensional building signage"
          >
            <div className="hero-signage-ambient" aria-hidden="true" />
          </div>
        </div>

        {/* Bottom Benefits Strip (Inside Full-Screen Hero) */}
        <div className="hero-strip-bottom">
          <div className="strip-item">
            <svg
              className="strip-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <span>6 Core Capabilities</span>
          </div>
          <div className="strip-divider" aria-hidden="true" />
          <div className="strip-item">
            <svg
              className="strip-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v4m0 12v4M2 12h4m12 0h4m-3.5-6.5l-2.8 2.8m-7.4 7.4l-2.8 2.8m0-13l2.8 2.8m7.4 7.4l2.8 2.8" />
            </svg>
            <span>One Connected Studio</span>
          </div>
          <div className="strip-divider" aria-hidden="true" />
          <div className="strip-item">
            <svg
              className="strip-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
            </svg>
            <span>Global Delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
}
