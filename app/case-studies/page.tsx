"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SubpageReturn from "@/components/SubpageReturn";
import "./case-studies.css";

type FilterCategory =
  | "all"
  | "brand"
  | "graphic"
  | "web"
  | "ecommerce"
  | "products";

const FILTER_OPTIONS: { id: FilterCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "brand", label: "Brand Identity & Strategy" },
  { id: "graphic", label: "Graphic Design" },
  { id: "web", label: "Web & Software" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "products", label: "Digital Products" },
];

export default function CaseStudiesPage() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const projects: { id: string; cats: FilterCategory[] }[] = [
    { id: "the-last-page", cats: ["brand", "graphic"] },
    { id: "native-crate", cats: ["brand", "graphic"] },
    { id: "breed-perfumes", cats: ["web", "ecommerce"] },
    { id: "the-bold-reviews", cats: ["web"] },
    { id: "vd-autos", cats: ["brand", "graphic"] },
    { id: "event-ai", cats: ["web", "products"] },
    { id: "griggs-hospital", cats: ["web"] },
  ];

  const isVisible = (cats: FilterCategory[]) =>
    activeFilter === "all" || cats.includes(activeFilter);

  const visibleCount = projects.filter((p) => isVisible(p.cats)).length;
  const activeLabel =
    FILTER_OPTIONS.find((f) => f.id === activeFilter)?.label || "All Projects";
  const noun = visibleCount === 1 ? "project" : "projects";

  return (
    <div id="top" className="case-studies-page">
      <Header />

      <section className="subpage-hero">
        <div className="container-wide">
          <SubpageReturn theme="dark" />

          <div className="eyebrow-dark" style={{ color: "#9BB0A8" }}>
            <svg
              viewBox="0 0 100 84"
              style={{ height: "12px", width: "auto", display: "block", flexShrink: 0 }}
              aria-hidden="true"
            >
              <path
                d="M 10 76 L 42 8 L 74 76"
                fill="none"
                stroke="#FAF9F5"
                strokeWidth={3.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line
                x1="24"
                y1="48"
                x2="92"
                y2="48"
                stroke="#FAF9F5"
                strokeWidth={3.8}
                strokeLinecap="round"
              />
              <line
                x1="78"
                y1="34"
                x2="78"
                y2="62"
                stroke="#FAF9F5"
                strokeWidth={3.8}
                strokeLinecap="round"
              />
            </svg>
            <span>Selected Work · Case Studies</span>
          </div>
          <h1>Selected work across strategy, design, and engineering.</h1>
          <p>
            Each project demonstrates how A+ pairs clear brand thinking, thoughtful product design, and reliable engineering to build work with lasting value.
          </p>
          <div
            className="subpage-jump-row"
            role="group"
            aria-label="Filter case studies by discipline"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isActive = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`jump-pill${isActive ? " active" : ""}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sheet-alabaster">
        <div className="container-wide">
          <div className="archive-meta-bar">
            <div className="archive-count" id="archive-count">
              Showing <strong>{visibleCount}</strong> {noun} · {activeLabel}
            </div>
            <div className="archive-hint">
              Select any case study to explore the process and deliverables.
            </div>
          </div>

          <div className="work-archive-grid">
            {/* 1. The Last Page (TLP) */}
            {isVisible(["brand", "graphic"]) && (
              <Link href="/portfolio/the-last-page" className="archive-card">
                <div className="archive-stage" style={{ background: "#23060A" }}>
                  <img
                    src="/assets/clients/tlp/tlp_reading_scene.jpg"
                    alt="The Last Page literary brand atmosphere"
                    className="stage-photo"
                  />
                  <div
                    className="stage-scrim"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(42, 6, 11, 0.14) 0%, rgba(28, 4, 8, 0.72) 100%)",
                    }}
                  />
                  <div
                    className="stage-logo-pill"
                    style={{
                      background: "rgba(106, 15, 26, 0.92)",
                      border: "1px solid rgba(176, 141, 87, 0.45)",
                    }}
                  >
                    <img
                      src="/assets/clients/tlp/tlp_logo_burgundy.jpg"
                      alt="The Last Page logo mark"
                      style={{ borderRadius: "4px", height: "24px" }}
                    />
                  </div>
                  <div className="stage-inset-frame">
                    <img
                      src="/assets/clients/tlp/tlp_november_flyer.jpg"
                      alt="The Last Page November book club flyer"
                    />
                  </div>
                </div>
                <div className="archive-body">
                  <small>Brand Identity &amp; Strategy · Graphic Design</small>
                  <h3>The Last Page (TLP)</h3>
                  <p>
                    Literary community brand identity, master guidelines, and Book of the Month campaign graphics.
                  </p>
                  <span className="archive-link">
                    <span>Explore Case Study</span>
                    <span className="arrow">→</span>
                  </span>
                </div>
              </Link>
            )}

            {/* 2. Native Crate */}
            {isVisible(["brand", "graphic"]) && (
              <Link href="/portfolio/native-crate" className="archive-card">
                <div
                  className="archive-stage"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 35%, #FFFFFF 0%, #F6F0E9 68%, #EAE0D2 100%)",
                  }}
                >
                  <div className="stage-pouches">
                    <img
                      src="/assets/clients/native_crate/pouch_chili_approved.png"
                      alt="Native Crate Dried Chili Pepper kraft pouch with approved logo"
                    />
                    <img
                      src="/assets/clients/native_crate/pouch_hibiscus_approved.png"
                      alt="Native Crate Hibiscus Zobo Leaves kraft pouch with approved logo"
                    />
                  </div>
                  <div
                    className="stage-logo-pill"
                    style={{
                      background: "rgba(255, 255, 255, 0.92)",
                      border: "1px solid rgba(57, 181, 74, 0.25)",
                    }}
                  >
                    <img
                      src="/assets/clients/native_crate/native_crate_logo_clean.png"
                      alt="Native Crate logo"
                    />
                  </div>
                </div>
                <div className="archive-body">
                  <small>Brand Identity &amp; Strategy · Graphic Design</small>
                  <h3>Native Crate</h3>
                  <p>
                    Export-ready spice brand identity, approved botanical emblem, and retail pouch &amp; jar packaging.
                  </p>
                  <span className="archive-link">
                    <span>Explore Case Study</span>
                    <span className="arrow">→</span>
                  </span>
                </div>
              </Link>
            )}

            {/* 3. Breed Perfumes */}
            {isVisible(["web", "ecommerce"]) && (
              <Link href="/portfolio/breed-perfumes" className="archive-card">
                <div className="archive-stage" style={{ background: "#120E0C" }}>
                  <img
                    src="/assets/clients/breed/breed_perfume_bottle.jpg"
                    alt="Breed Perfumes fragrance bottle showcase"
                    className="stage-photo"
                  />
                  <div
                    className="stage-scrim"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(18, 14, 12, 0.12) 0%, rgba(18, 14, 12, 0.78) 100%)",
                    }}
                  />
                  <div
                    className="stage-logo-pill"
                    style={{
                      background: "rgba(18, 14, 12, 0.78)",
                      border: "1px solid rgba(255, 255, 255, 0.16)",
                    }}
                  >
                    <img
                      src="/assets/clients/breed/breed_logo.png"
                      alt="Breed Perfumes logo"
                      style={{ filter: "brightness(0) invert(1)", height: "20px" }}
                    />
                  </div>
                </div>
                <div className="archive-body">
                  <small>E-commerce · Web &amp; Software</small>
                  <h3>Breed Perfumes</h3>
                  <p>
                    Nigerian fragrance house e-commerce flagship showcasing signature Eau de Parfum scents, size options, and direct online ordering.
                  </p>
                  <span className="archive-link">
                    <span>Explore Case Study</span>
                    <span className="arrow">→</span>
                  </span>
                </div>
              </Link>
            )}

            {/* 4. The Bold Reviews */}
            {isVisible(["web"]) && (
              <Link href="/portfolio/the-bold-reviews" className="archive-card">
                <div
                  className="archive-stage"
                  style={{
                    background: "linear-gradient(145deg, #ECE9E2 0%, #DFDCD3 100%)",
                  }}
                >
                  <div
                    className="stage-browser-frame"
                    style={{
                      background: "#FFFFFF",
                      border: "1px solid rgba(17, 17, 17, 0.12)",
                    }}
                  >
                    <div
                      className="stage-browser-bar"
                      style={{
                        background: "#F4F2EE",
                        borderBottom: "1px solid rgba(17, 17, 17, 0.08)",
                      }}
                    >
                      <span
                        className="stage-browser-dot"
                        style={{ background: "#D9534F" }}
                      />
                      <span
                        className="stage-browser-dot"
                        style={{ background: "#E8B04B" }}
                      />
                      <span
                        className="stage-browser-dot"
                        style={{ background: "#5CB85C" }}
                      />
                      <span
                        style={{
                          marginLeft: "6px",
                          fontSize: "8px",
                          color: "#6B7280",
                          letterSpacing: "0.3px",
                        }}
                      >
                        theboldreviews.com
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "10px 12px 6px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderBottom: "2px solid #D91E2A",
                      }}
                    >
                      <img
                        src="/assets/clients/the_bold_reviews/tbr_logo_official.jpg"
                        alt="The Bold Reviews masthead"
                        style={{ height: "18px", width: "auto", display: "block" }}
                      />
                      <span
                        style={{
                          fontSize: "7.5px",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.8px",
                          color: "#D91E2A",
                        }}
                      >
                        Verified Review
                      </span>
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1.1fr 0.9fr",
                        gap: "10px",
                        padding: "10px 12px",
                        alignItems: "center",
                        flex: 1,
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontFamily: "Georgia, serif",
                            fontSize: "11px",
                            fontWeight: 700,
                            lineHeight: 1.25,
                            color: "#111111",
                            marginBottom: "6px",
                          }}
                        >
                          Rovay Review: Don’t Spend A Dime till you’ve read this
                        </div>
                        <div
                          style={{
                            height: "4px",
                            width: "82%",
                            background: "#E5E7EB",
                            borderRadius: "2px",
                            marginBottom: "4px",
                          }}
                        />
                        <div
                          style={{
                            height: "4px",
                            width: "64%",
                            background: "#E5E7EB",
                            borderRadius: "2px",
                          }}
                        />
                      </div>
                      <div
                        style={{
                          borderRadius: "6px",
                          overflow: "hidden",
                          height: "76px",
                          border: "1px solid rgba(17, 17, 17, 0.08)",
                        }}
                      >
                        <img
                          src="/assets/clients/the_bold_reviews/tbr_rovay_review.jpg"
                          alt="Rovay Review featured article image"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="archive-body">
                  <small>Web &amp; Software · WordPress Publishing</small>
                  <h3>The Bold Reviews</h3>
                  <p>
                    High-contrast ink and crimson editorial platform built on WordPress for structured reading clarity.
                  </p>
                  <span className="archive-link">
                    <span>Explore Case Study</span>
                    <span className="arrow">→</span>
                  </span>
                </div>
              </Link>
            )}

            {/* 5. VD Autos */}
            {isVisible(["brand", "graphic"]) && (
              <Link href="/portfolio/vd-autos" className="archive-card">
                <div
                  className="archive-stage"
                  style={{
                    background:
                      "radial-gradient(circle at 20% 20%, #174075 0%, #0B1F3A 75%)",
                  }}
                >
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "0.85fr 1.15fr",
                      gap: "12px",
                      width: "90%",
                      height: "82%",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "12px",
                        background: "rgba(255, 255, 255, 0.06)",
                        border: "1px solid rgba(255, 255, 255, 0.14)",
                        borderRadius: "10px",
                        height: "100%",
                      }}
                    >
                      <img
                        src="/assets/clients/vd_autos/vd_autos_logo_clean.png"
                        alt="VD Autos official logo"
                        style={{
                          maxWidth: "88%",
                          maxHeight: "62px",
                          objectFit: "contain",
                        }}
                      />
                      <span
                        style={{
                          marginTop: "8px",
                          fontSize: "8px",
                          letterSpacing: "1.2px",
                          textTransform: "uppercase",
                          color: "#9CC2F3",
                        }}
                      >
                        Master Brand Book
                      </span>
                    </div>
                    <div
                      style={{
                        height: "100%",
                        borderRadius: "10px",
                        overflow: "hidden",
                        border: "1px solid rgba(255, 255, 255, 0.16)",
                        boxShadow: "0 12px 26px rgba(0, 0, 0, 0.35)",
                      }}
                    >
                      <img
                        src="/assets/clients/vd_autos/vd_autos_social_1.jpg"
                        alt="VD Autos automotive campaign visual"
                        className="stage-photo"
                      />
                    </div>
                  </div>
                </div>
                <div className="archive-body">
                  <small>Brand Identity &amp; Strategy · Graphic Design</small>
                  <h3>VD Autos</h3>
                  <p>
                    Automotive identity refinement, cobalt brand guidelines, and guideline-compliant launch creatives.
                  </p>
                  <span className="archive-link">
                    <span>Explore Case Study</span>
                    <span className="arrow">→</span>
                  </span>
                </div>
              </Link>
            )}

            {/* 6. Evently AI */}
            {isVisible(["web", "products"]) && (
              <Link href="/portfolio/event-ai" className="archive-card">
                <div
                  className="archive-stage"
                  style={{
                    background:
                      "radial-gradient(circle at top right, rgba(197, 162, 111, 0.22), transparent 58%), #0A0A0A",
                  }}
                >
                  <span className="status-badge">● Ongoing</span>
                  <div
                    className="stage-browser-frame"
                    style={{
                      background: "#111111",
                      border: "1px solid rgba(197, 162, 111, 0.32)",
                    }}
                  >
                    <div
                      className="stage-browser-bar"
                      style={{
                        background: "#171717",
                        borderBottom: "1px solid rgba(197, 162, 111, 0.18)",
                      }}
                    >
                      <span
                        className="stage-browser-dot"
                        style={{ background: "rgba(197, 162, 111, 0.55)" }}
                      />
                      <span
                        className="stage-browser-dot"
                        style={{ background: "rgba(197, 162, 111, 0.35)" }}
                      />
                      <span
                        className="stage-browser-dot"
                        style={{ background: "rgba(197, 162, 111, 0.2)" }}
                      />
                      <span
                        style={{
                          marginLeft: "6px",
                          fontSize: "8px",
                          color: "#A09A90",
                          letterSpacing: "0.4px",
                        }}
                      >
                        event-ai-three.vercel.app
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "14px 16px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        textAlign: "center",
                        flex: 1,
                        background:
                          "radial-gradient(circle at center, rgba(197, 162, 111, 0.12), transparent 72%)",
                      }}
                    >
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "baseline",
                          gap: "5px",
                          marginBottom: "4px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--font-cormorant), Georgia, serif",
                            fontSize: "26px",
                            fontWeight: 600,
                            color: "#C5A26F",
                            lineHeight: 1,
                          }}
                        >
                          Evently
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-inter), sans-serif",
                            fontSize: "10px",
                            fontWeight: 600,
                            letterSpacing: "2.2px",
                            color: "rgba(197, 162, 111, 0.85)",
                          }}
                        >
                          AI
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: "8px",
                          letterSpacing: "1.8px",
                          textTransform: "uppercase",
                          color: "#C9BFA9",
                          marginBottom: "10px",
                        }}
                      >
                        Weddings · Traditional · Birthdays
                      </div>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <span
                          style={{
                            fontSize: "8px",
                            padding: "3px 9px",
                            borderRadius: "999px",
                            background: "#C5A26F",
                            color: "#0A0A0A",
                            fontWeight: 700,
                          }}
                        >
                          6 Style Themes
                        </span>
                        <span
                          style={{
                            fontSize: "8px",
                            padding: "3px 9px",
                            borderRadius: "999px",
                            border: "1px solid rgba(197, 162, 111, 0.45)",
                            color: "#E3C99E",
                          }}
                        >
                          QR &amp; RSVP Tracking
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="archive-body">
                  <small>Digital Products · Web &amp; Software</small>
                  <h3>Evently AI</h3>
                  <p>
                    AI-powered luxury digital invitation and animated event microsite platform for weddings, traditional marriages, and birthdays.
                  </p>
                  <span className="archive-link">
                    <span>Explore Case Study</span>
                    <span className="arrow">→</span>
                  </span>
                </div>
              </Link>
            )}

            {/* 7. Griggs Specialist Hospital */}
            {isVisible(["web"]) && (
              <Link href="/portfolio/griggs-hospital" className="archive-card">
                <div
                  className="archive-stage"
                  style={{
                    background: "linear-gradient(145deg, #F3FBFB 0%, #D9EEEF 100%)",
                  }}
                >
                  <div
                    className="stage-browser-frame"
                    style={{
                      background: "#FFFFFF",
                      border: "1px solid rgba(0, 122, 120, 0.16)",
                    }}
                  >
                    <div
                      className="stage-browser-bar"
                      style={{
                        background: "#F4F9F9",
                        borderBottom: "1px solid rgba(0, 122, 120, 0.12)",
                      }}
                    >
                      <span
                        className="stage-browser-dot"
                        style={{ background: "#007A78" }}
                      />
                      <span
                        className="stage-browser-dot"
                        style={{ background: "#7BB7B5" }}
                      />
                      <span
                        className="stage-browser-dot"
                        style={{ background: "#F59D2B" }}
                      />
                      <span
                        style={{
                          marginLeft: "6px",
                          fontSize: "8px",
                          color: "#546E6D",
                        }}
                      >
                        griggsspecialisthospital.com.ng
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "12px 14px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        flex: 1,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "8px",
                        }}
                      >
                        <img
                          src="/assets/clients/griggs/griggs_logo_dark.png"
                          alt="Griggs Specialist Hospital logo"
                          style={{
                            height: "24px",
                            width: "auto",
                            objectFit: "contain",
                          }}
                        />
                        <span
                          style={{
                            fontSize: "7.5px",
                            fontWeight: 700,
                            padding: "3px 8px",
                            borderRadius: "999px",
                            background: "#F59D2B",
                            color: "#FFFFFF",
                          }}
                        >
                          Book Visit
                        </span>
                      </div>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(3, 1fr)",
                          gap: "6px",
                          marginTop: "8px",
                        }}
                      >
                        <div
                          style={{
                            background: "#F2F9F9",
                            border: "1px solid rgba(0, 122, 120, 0.14)",
                            borderRadius: "6px",
                            padding: "6px",
                          }}
                        >
                          <div
                            style={{
                              fontSize: "7px",
                              fontWeight: 700,
                              color: "#007A78",
                            }}
                          >
                            Obstetrics
                          </div>
                          <div
                            style={{
                              height: "3px",
                              width: "70%",
                              background: "#C8E2E1",
                              borderRadius: "2px",
                              marginTop: "4px",
                            }}
                          />
                        </div>
                        <div
                          style={{
                            background: "#F2F9F9",
                            border: "1px solid rgba(0, 122, 120, 0.14)",
                            borderRadius: "6px",
                            padding: "6px",
                          }}
                        >
                          <div
                            style={{
                              fontSize: "7px",
                              fontWeight: 700,
                              color: "#007A78",
                            }}
                          >
                            Paediatrics
                          </div>
                          <div
                            style={{
                              height: "3px",
                              width: "76%",
                              background: "#C8E2E1",
                              borderRadius: "2px",
                              marginTop: "4px",
                            }}
                          />
                        </div>
                        <div
                          style={{
                            background: "#F2F9F9",
                            border: "1px solid rgba(0, 122, 120, 0.14)",
                            borderRadius: "6px",
                            padding: "6px",
                          }}
                        >
                          <div
                            style={{
                              fontSize: "7px",
                              fontWeight: 700,
                              color: "#007A78",
                            }}
                          >
                            Diagnostics
                          </div>
                          <div
                            style={{
                              height: "3px",
                              width: "65%",
                              background: "#C8E2E1",
                              borderRadius: "2px",
                              marginTop: "4px",
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="archive-body">
                  <small>Web &amp; Software · Healthcare</small>
                  <h3>Griggs Specialist Hospital</h3>
                  <p>
                    Patient-centric clinical website structured for accessible specialty care and appointment enquiries.
                  </p>
                  <span className="archive-link">
                    <span>Explore Case Study</span>
                    <span className="arrow">→</span>
                  </span>
                </div>
              </Link>
            )}
          </div>

          <div className="closing-cta-card">
            <div className="closing-cta-copy">
              <small>Confidential &amp; Private Client Work</small>
              <h3>Request to see private projects.</h3>
              <p>
                Additional brand systems, custom websites, and internal software builds are kept private and can be shared on request.
              </p>
            </div>
            <Link
              href="/contact?topic=private-portfolio"
              className="btn-pill-light"
            >
              Request Private Projects →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
