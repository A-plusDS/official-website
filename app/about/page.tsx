import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SubpageReturn from "@/components/SubpageReturn";
import "./about.css";

export const metadata: Metadata = {
  title: "About & Standards",
  description:
    "Good ideas deserve more than disconnected solutions. Learn how A+ Digital Solutions brings strategy, creative craft, and engineering under one roof.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About & Standards | A+ Digital Solutions",
    description:
      "Good ideas deserve more than disconnected solutions. Learn how A+ Digital Solutions brings strategy, creative craft, and engineering under one roof.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <div id="top" className="about-page">
      <Header />

      {/* SECTION 1: OPENING / STUDIO POSITIONING */}
      <section className="about-opening">
        <div className="container-wide">
          <SubpageReturn theme="dark" />

          <div className="about-opening-grid">
            <div className="about-opening-inner">
              <div
                className="eyebrow-dark"
                style={{ color: "#9BB0A8", marginBottom: "16px" }}
              >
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
                <span>About A+ Digital Solutions</span>
              </div>
              <h1>Good ideas deserve more than disconnected solutions.</h1>
              <div className="about-opening-copy">
                <p>
                  A+ Digital Solutions is an independent digital studio bringing strategy, creative thinking and technology together.
                </p>
                <p>
                  We help businesses make better decisions, build stronger brands and create digital products that move them forward.
                </p>
              </div>
            </div>

            <aside
              className="about-opening-aside"
              aria-label="A+ Studio disciplines"
            >
              <div className="about-aside-mark">
                <span>Independent Digital Studio</span>
                <svg
                  viewBox="0 0 100 84"
                  style={{ height: "22px", width: "auto", display: "block", opacity: 0.78 }}
                  aria-hidden="true"
                >
                  <path
                    d="M 10 76 L 42 8 L 74 76"
                    fill="none"
                    stroke="#FAF9F5"
                    strokeWidth={3.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="24"
                    y1="48"
                    x2="92"
                    y2="48"
                    stroke="#FAF9F5"
                    strokeWidth={3.6}
                    strokeLinecap="round"
                  />
                  <line
                    x1="78"
                    y1="34"
                    x2="78"
                    y2="62"
                    stroke="#FAF9F5"
                    strokeWidth={3.6}
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="about-aside-pillars">
                <div className="about-aside-row">
                  <small>01 · Strategy</small>
                  <span>Clarity &amp; Direction</span>
                </div>
                <div className="about-aside-row">
                  <small>02 · Design</small>
                  <span>Brand &amp; Product Craft</span>
                </div>
                <div className="about-aside-row">
                  <small>03 · Technology</small>
                  <span>Web &amp; Custom Software</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHY WE EXIST */}
      <section className="about-section about-sheet-top">
        <div className="container-wide">
          <div className="about-gap-grid">
            <div>
              <div className="eyebrow-dark" style={{ marginBottom: "12px" }}>
                <svg
                  viewBox="0 0 100 84"
                  style={{ height: "12px", width: "auto", display: "block", flexShrink: 0 }}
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
                <span>Why We Exist</span>
              </div>
              <h2 className="about-h2">
                We saw a gap. We decided to build differently.
              </h2>
              <div className="about-prose">
                <p>
                  Working across different organisations and projects, we recognised a recurring problem: the people shaping a business’s brand, designing its digital experience and building its technology often worked in isolation.
                </p>
                <p className="about-disconnect-callout">
                  The result was a disconnect between the original idea and the final solution.
                </p>
                <p>
                  We started A+ to bring those disciplines closer together — creating a more considered, connected approach to building digital solutions.
                </p>
              </div>
            </div>
            <div
              className="about-work-collage"
              aria-label="Selected A+ Digital Solutions work across brand identity and digital products"
            >
              <figure className="about-collage-figure is-primary">
                <img
                  src="/assets/clients/native_crate/jars_turmeric_ginger_approved.jpg"
                  alt="Native Crate brand identity and spice packaging designed by A+ Digital Solutions"
                />
                <figcaption className="about-collage-cap">
                  Brand Identity · Native Crate
                </figcaption>
              </figure>
              <figure className="about-collage-figure is-secondary">
                <img
                  src="/assets/clients/tlp/tlp_reading_scene.jpg"
                  alt="The Last Page literary brand identity by A+ Digital Solutions"
                />
                <figcaption className="about-collage-cap">
                  The Last Page
                </figcaption>
              </figure>
              <figure className="about-collage-figure is-secondary">
                <img
                  src="/assets/clients/breed/breed_perfume_bottle.jpg"
                  alt="Breed Perfumes e-commerce storefront experience by A+ Digital Solutions"
                />
                <figcaption className="about-collage-cap">
                  Breed Perfumes
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW WE WORK */}
      <section className="about-section about-section-cream">
        <div className="container-wide">
          <div className="about-work-head">
            <div className="eyebrow-dark" style={{ marginBottom: "12px" }}>
              <svg
                viewBox="0 0 100 84"
                style={{ height: "12px", width: "auto", display: "block", flexShrink: 0 }}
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
              <span>How We Work</span>
            </div>
            <h2 className="about-h2">
              One partner. From the first idea to the finished product.
            </h2>
          </div>

          <div className="about-stages">
            <div className="about-stage-item">
              <span className="about-stage-num">01 — THINK</span>
              <h3>Think</h3>
              <p>
                We understand the business, identify the real problem and establish what success should look like.
              </p>
            </div>
            <div className="about-stage-item">
              <span className="about-stage-num">02 — CREATE</span>
              <h3>Create</h3>
              <p>
                We bring the right creative and technical disciplines together to shape and build the solution.
              </p>
            </div>
            <div className="about-stage-item">
              <span className="about-stage-num">03 — DELIVER</span>
              <h3>Deliver</h3>
              <p>
                We coordinate the work, manage quality and bring the finished solution to life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR STUDIO MODEL */}
      <section className="about-section about-section-alabaster">
        <div className="container-wide">
          <div className="about-model-header">
            <div>
              <div className="eyebrow-dark" style={{ marginBottom: "12px" }}>
                <svg
                  viewBox="0 0 100 84"
                  style={{ height: "12px", width: "auto", display: "block", flexShrink: 0 }}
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
                <span>Our Studio Model</span>
              </div>
              <h2 className="about-h2">
                Focused minds. Complementary expertise.
              </h2>
            </div>
            <div className="about-prose">
              <p>
                A+ is built around a close-knit core team and a wider network of carefully selected professionals. From product and design to engineering and specialist disciplines, we bring the right people together around the work.
              </p>
              <p className="about-lead-emphasis">
                One connected approach. A shared standard of quality. A clear sense of responsibility.
              </p>
            </div>
          </div>

          <div
            className="about-model-connected"
            aria-label="How A+ brings its core studio and specialist network together under one shared standard"
          >
            <div className="about-model-node">
              <small>01 — CORE STUDIO</small>
              <strong>Core Studio</strong>
              <span>Strategy, product thinking, design and engineering.</span>
            </div>
            <div className="about-model-connector" aria-hidden="true">
              +
            </div>
            <div className="about-model-node">
              <small>02 — SPECIALIST NETWORK</small>
              <strong>Specialist Network</strong>
              <span>
                Carefully selected professionals brought in according to project needs.
              </span>
            </div>
            <div className="about-model-connector" aria-hidden="true">
              →
            </div>
            <div className="about-model-node is-anchor">
              <small>03 — SHARED STANDARD</small>
              <strong>Shared Standard</strong>
              <span>
                A+ coordinates the work and remains responsible for quality and delivery.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CLOSING CTA */}
      <section className="about-cta-wrap">
        <div className="container-wide">
          <div className="about-cta-panel">
            <div className="about-cta-copy">
              <h2>Have something worth building?</h2>
              <p>
                Let’s bring the right thinking, creativity and expertise together to make it happen.
              </p>
            </div>
            <div className="about-cta-actions">
              <Link href="/contact" className="btn-pill-light">
                Partner With Us →
              </Link>
              <Link href="/case-studies" className="btn-pill-outline-light">
                Explore Case Studies ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
