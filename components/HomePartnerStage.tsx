"use client";

import React, { useState } from "react";
import Link from "next/link";
import BrandLogo from "./BrandLogo";

const partnerCards = [
  {
    index: 0,
    cat: "01 / STRATEGY",
    title: "Think clearly.",
    desc: "We define the right problem, set a clear direction, and create a plan that works.",
    image: "/assets/partner_strategy_workspace.jpg",
    alt: "Brand strategy workspace with green notebook, color swatches, sketches, and typography plans",
    ariaLabel: "Strategy: Think clearly. Hover or tap to expand details.",
  },
  {
    index: 1,
    cat: "02 / DESIGN",
    title: "Create thoughtfully.",
    desc: "We turn ideas into intuitive digital experiences and distinctive brand identities.",
    image: "/assets/partner_design_workspace.jpg",
    alt: "Digital design workspace with modern website interface and mobile UI designs",
    ariaLabel: "Design: Create thoughtfully. Hover or tap to expand details.",
  },
  {
    index: 2,
    cat: "03 / EXECUTION",
    title: "Build for impact.",
    desc: "We build reliable solutions designed to deliver lasting business value.",
    image: "/assets/partner_execution_workspace.jpg",
    alt: "Modern software development workspace with code editor and digital product dashboards",
    ariaLabel: "Execution: Build for impact. Hover or tap to expand details.",
  },
];

export default function HomePartnerStage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="partner-section" id="partner">
      <div className="container-wide">
        <div className="partner-header">
          <div className="partner-eyebrow">
            <BrandLogo
              mode="dark"
              variant="mark"
              className="partner-eyebrow-mark"
            />
            <span>PARTNER WITH US</span>
          </div>
          <h2 className="partner-title">
            Good ideas deserve thoughtful execution.
          </h2>
          <div className="partner-title-divider" aria-hidden="true" />
        </div>

        <div className="partner-cards-grid" id="partnerCardsGrid">
          {partnerCards.map((card) => {
            const isActive = activeIndex === card.index;
            return (
              <article
                key={card.cat}
                className={`partner-card ${isActive ? "is-active" : ""}`}
                data-card-index={card.index}
                id={`partnerCard-${card.index}`}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                aria-controls={`partnerDesc-${card.index}`}
                aria-label={card.ariaLabel}
                onPointerEnter={(e) => {
                  if (
                    typeof window !== "undefined" &&
                    window.innerWidth > 991 &&
                    e.pointerType !== "touch"
                  ) {
                    setActiveIndex(card.index);
                  }
                }}
                onPointerLeave={(e) => {
                  if (
                    typeof window !== "undefined" &&
                    window.innerWidth > 991 &&
                    e.pointerType !== "touch"
                  ) {
                    setActiveIndex((prev) => (prev === card.index ? null : prev));
                  }
                }}
                onClick={(e) => {
                  if (typeof window === "undefined") return;
                  const nativeEv = e.nativeEvent as PointerEvent;
                  if (
                    window.innerWidth <= 991 ||
                    nativeEv.pointerType === "touch"
                  ) {
                    setActiveIndex((prev) =>
                      prev === card.index ? null : card.index
                    );
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex((prev) =>
                      prev === card.index ? null : card.index
                    );
                  }
                }}
              >
                <div className="partner-card-media">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="partner-card-img"
                    loading="lazy"
                  />
                  <div className="partner-card-gradient" aria-hidden="true" />
                </div>
                <div className="partner-card-panel">
                  <div className="partner-card-header">
                    <span className="partner-card-cat">{card.cat}</span>
                    <h3 className="partner-card-name">{card.title}</h3>
                  </div>
                  <div
                    className="partner-card-drawer"
                    id={`partnerDesc-${card.index}`}
                  >
                    <div className="partner-card-drawer-inner">
                      <p className="partner-card-desc">{card.desc}</p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="partner-cta-row">
          <Link href="/contact?topic=co-build" className="btn-pill-dark">
            Let&apos;s Build Something Together →
          </Link>
        </div>
      </div>
    </section>
  );
}
