import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SubpageReturn from "@/components/SubpageReturn";
import ServiceRevealObserver from "@/components/ServiceRevealObserver";
import "./services.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore A+ Digital Solutions' six connected capabilities: Brand Strategy & Graphic Design, UI/UX & Product Design, Web Engineering, Dedicated WordPress Studio, Web & Mobile SaaS, and Digital Consulting & QA.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services | A+ Digital Solutions",
    description:
      "One connected partner, from brand clarity to shipped software. Explore our six integrated capabilities.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <div id="top" className="services-page">
      <Header />
      <ServiceRevealObserver />

      {/* SECTION A: SERVICES INTRODUCTION */}
      <section className="services-hero">
        <div className="container-wide">
          <SubpageReturn theme="dark" />

          <div className="services-hero-grid">
            <div className="services-hero-copy">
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
                <span>Capabilities &amp; Services</span>
              </div>
              <h1>
                One connected partner, from <em>brand clarity</em> to shipped software.
              </h1>
              <p className="services-hero-lead">
                Six integrated disciplines spanning strategy, design, engineering, quality assurance, and ongoing care.
              </p>
              <div className="services-jump-row" aria-label="Jump to capability">
                <a href="#branding" className="services-jump-pill">
                  01 Brand &amp; Graphic
                </a>
                <a href="#design" className="services-jump-pill">
                  02 UI/UX Design
                </a>
                <a href="#web" className="services-jump-pill">
                  03 Web Engineering
                </a>
                <a href="#wordpress" className="services-jump-pill">
                  04 WordPress Studio
                </a>
                <a href="#software" className="services-jump-pill">
                  05 Apps &amp; SaaS
                </a>
                <a href="#qa" className="services-jump-pill">
                  06 Consulting &amp; QA
                </a>
              </div>
            </div>

            <div
              className="services-hero-mosaic"
              aria-label="Overview of A+ Digital Solutions capabilities"
            >
              <a
                href="#branding"
                className="hero-mosaic-tile"
                aria-label="Brand and Graphic Design"
              >
                <img
                  src="/assets/services/cap_01_brand.jpg"
                  alt="Dimensional A+ brand identity book, logo construction grid, colour swatches, and typography specimens"
                />
                <span className="hero-mosaic-label">Brand &amp; Graphic</span>
              </a>
              <a
                href="#design"
                className="hero-mosaic-tile"
                aria-label="UI/UX Design"
              >
                <img
                  src="/assets/services/cap_02_uiux.jpg"
                  alt="Layered product design system with wireframes, mobile interfaces, and modular UI components"
                />
                <span className="hero-mosaic-label">UI/UX Design</span>
              </a>
              <a
                href="#web"
                className="hero-mosaic-tile"
                aria-label="Web Engineering"
              >
                <img
                  src="/assets/services/cap_03_web.jpg"
                  alt="Dimensional web architecture illustration with responsive desktop, tablet, and mobile browser layers"
                />
                <span className="hero-mosaic-label">Web Engineering</span>
              </a>
              <a
                href="#wordpress"
                className="hero-mosaic-tile"
                aria-label="WordPress Studio"
              >
                <img
                  src="/assets/services/cap_04_wordpress.jpg"
                  alt="Editorial publishing system with modular content blocks and structured page grids"
                />
                <span className="hero-mosaic-label">WordPress Studio</span>
              </a>
              <a
                href="#software"
                className="hero-mosaic-tile"
                aria-label="Apps and SaaS"
              >
                <img
                  src="/assets/services/cap_05_apps.jpg"
                  alt="Connected digital product ecosystem featuring SaaS dashboard, mobile app, and database modules"
                />
                <span className="hero-mosaic-label">Apps &amp; SaaS</span>
              </a>
              <a
                href="#qa"
                className="hero-mosaic-tile"
                aria-label="Consulting and QA"
              >
                <img
                  src="/assets/services/cap_06_consulting.jpg"
                  alt="Structured delivery framework showing roadmap milestones and cross-device QA checkpoints"
                />
                <span className="hero-mosaic-label">Consulting &amp; QA</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: SIX VISUAL SERVICE SECTIONS */}
      <section className="services-showcase-sheet" aria-label="Core Capabilities">
        <div className="container-wide">
          {/* 01. BRAND STRATEGY & GRAPHIC DESIGN */}
          <article className="service-row reveal-row" id="branding">
            <div className="service-row-grid">
              <div className="service-copy-col">
                <div className="service-index-tag">
                  <span className="service-index-num">01</span>
                  <span>/ Brand &amp; Identity</span>
                </div>
                <h2>Brand Strategy &amp; Graphic Design</h2>
                <p className="service-desc">
                  Cohesive identity systems, packaging, typography, and guidelines designed so your brand carries unmistakable presence across physical goods and digital touchpoints.
                </p>
                <div className="service-scope-tags">
                  <span className="scope-tag">Positioning &amp; Naming</span>
                  <span className="scope-tag">Logo &amp; Identity Systems</span>
                  <span className="scope-tag">Packaging Design</span>
                  <span className="scope-tag">Guidelines &amp; Collateral</span>
                </div>
                <div className="service-actions">
                  <Link
                    href="/contact?topic=brand-graphic-design"
                    className="service-link-primary"
                  >
                    <span>Discuss a Brand Project</span>
                    <span className="link-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                  <Link href="/portfolio/the-last-page" className="service-link-subtle">
                    <span>Explore Identity Work</span>
                    <span className="link-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                </div>
              </div>

              <div className="service-visual-col">
                <div className="svc-stage">
                  <div className="svc-visual-frame">
                    <img
                      src="/assets/services/cap_01_brand.jpg"
                      alt="A+ dimensional brand identity composition with logo construction grid, typography specimens, colour swatches, and linen stationery"
                      className="svc-visual-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="svc-stage-caption">
                    <span>
                      <strong>Logo, Typography &amp; Guidelines</strong>
                    </span>
                    <span className="svc-stage-badge">Identity Systems</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* 02. UI/UX & PRODUCT DESIGN */}
          <article className="service-row is-reversed reveal-row" id="design">
            <div className="service-row-grid">
              <div className="service-copy-col">
                <div className="service-index-tag">
                  <span className="service-index-num">02</span>
                  <span>/ Interface &amp; Experience</span>
                </div>
                <h2>UI/UX &amp; Product Design</h2>
                <p className="service-desc">
                  Intuitive user flows, responsive Figma component libraries, and interactive prototypes built for clarity, visual refinement, and clean developer handoff.
                </p>
                <div className="service-scope-tags">
                  <span className="scope-tag">User Flows &amp; Architecture</span>
                  <span className="scope-tag">Figma Design Systems</span>
                  <span className="scope-tag">Interactive Prototypes</span>
                  <span className="scope-tag">Interface Audits</span>
                </div>
                <div className="service-actions">
                  <Link
                    href="/contact?topic=ui-ux-design"
                    className="service-link-primary"
                  >
                    <span>Discuss UI/UX Design</span>
                    <span className="link-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                  <Link href="/case-studies" className="service-link-subtle">
                    <span>View Case Studies</span>
                    <span className="link-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                </div>
              </div>

              <div className="service-visual-col">
                <div className="svc-stage">
                  <div className="svc-visual-frame is-dark">
                    <img
                      src="/assets/services/cap_02_uiux.jpg"
                      alt="Layered product design system featuring wireframes, mobile screens, component library, and interactive UI flows"
                      className="svc-visual-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="svc-stage-caption">
                    <span>
                      <strong>Wireframes, Components &amp; Prototypes</strong>
                    </span>
                    <span className="svc-stage-badge">Product Interfaces</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* 03. WEB ENGINEERING */}
          <article className="service-row reveal-row" id="web">
            <div className="service-row-grid">
              <div className="service-copy-col">
                <div className="service-index-tag">
                  <span className="service-index-num">03</span>
                  <span>/ Custom Web</span>
                </div>
                <h2>Web Engineering</h2>
                <p className="service-desc">
                  Tailored, high-craft websites engineered for speed and clarity, across brand flagships, e-commerce storefronts, editorial hubs, and custom portfolios.
                </p>
                <div className="service-scope-tags">
                  <span className="scope-tag">Brand &amp; Company Sites</span>
                  <span className="scope-tag">E-Commerce Storefronts</span>
                  <span className="scope-tag">Responsive Engineering</span>
                  <span className="scope-tag">Speed &amp; SEO Foundations</span>
                </div>
                <div className="service-actions">
                  <Link
                    href="/contact?topic=website-development"
                    className="service-link-primary"
                  >
                    <span>Discuss a Website Build</span>
                    <span className="link-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                  <Link href="/portfolio/breed-perfumes" className="service-link-subtle">
                    <span>Explore Web Work</span>
                    <span className="link-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                </div>
              </div>

              <div className="service-visual-col">
                <div className="svc-stage">
                  <div className="svc-visual-frame is-dark">
                    <img
                      src="/assets/services/cap_03_web.jpg"
                      alt="Dimensional web architecture illustration featuring floating browser frames, responsive layouts, and connected interface layers"
                      className="svc-visual-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="svc-stage-caption">
                    <span>
                      <strong>Responsive Layouts &amp; Front-End Systems</strong>
                    </span>
                    <span className="svc-stage-badge">Web Architecture</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* 04. DEDICATED WORDPRESS STUDIO */}
          <article className="service-row is-reversed reveal-row" id="wordpress">
            <div className="service-row-grid">
              <div className="service-copy-col">
                <div className="service-index-tag">
                  <span className="service-index-num">04</span>
                  <span>/ Publishing &amp; CMS</span>
                </div>
                <h2>Dedicated WordPress Studio</h2>
                <p className="service-desc">
                  Bespoke WordPress themes, clean editorial workflows, curated plugins, and reliable ongoing maintenance engineered for publications and content-driven businesses.
                </p>
                <div className="service-scope-tags">
                  <span className="scope-tag">Custom WordPress Themes</span>
                  <span className="scope-tag">Editorial Publishing</span>
                  <span className="scope-tag">Curated Plugin Setup</span>
                  <span className="scope-tag">Ongoing Maintenance</span>
                </div>
                <div className="service-actions">
                  <Link
                    href="/contact?topic=wordpress-studio"
                    className="service-link-primary"
                  >
                    <span>Discuss a WordPress Build</span>
                    <span className="link-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                  <Link href="/portfolio/the-bold-reviews" className="service-link-subtle">
                    <span>Explore Editorial Work</span>
                    <span className="link-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                </div>
              </div>

              <div className="service-visual-col">
                <div className="svc-stage">
                  <div className="svc-visual-frame">
                    <img
                      src="/assets/services/cap_04_wordpress.jpg"
                      alt="Editorial publishing system illustration featuring modular content blocks, page structures, and CMS workflow elements"
                      className="svc-visual-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="svc-stage-caption">
                    <span>
                      <strong>Modular Blocks &amp; Editorial Workflows</strong>
                    </span>
                    <span className="svc-stage-badge">Publishing Systems</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* 05. WEB APPLICATIONS, MOBILE & SAAS */}
          <article className="service-row reveal-row" id="software">
            <div className="service-row-grid">
              <div className="service-copy-col">
                <div className="service-index-tag">
                  <span className="service-index-num">05</span>
                  <span>/ Digital Products</span>
                </div>
                <h2>Web Applications, Mobile &amp; SaaS</h2>
                <p className="service-desc">
                  End-to-end engineering for full-stack web apps, mobile experiences, AI-assisted platforms, and custom client or internal tools built to grow smoothly.
                </p>
                <div className="service-scope-tags">
                  <span className="scope-tag">SaaS Platforms</span>
                  <span className="scope-tag">Web &amp; Mobile Apps</span>
                  <span className="scope-tag">AI-Assisted Workflows</span>
                  <span className="scope-tag">APIs &amp; Cloud Dashboards</span>
                </div>
                <div className="service-actions">
                  <Link
                    href="/contact?topic=saas-custom-software"
                    className="service-link-primary"
                  >
                    <span>Discuss a Software Product</span>
                    <span className="link-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                  <Link href="/portfolio/event-ai" className="service-link-subtle">
                    <span>Explore Evently AI</span>
                    <span className="link-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                </div>
              </div>

              <div className="service-visual-col">
                <div className="svc-stage">
                  <div className="svc-visual-frame is-dark">
                    <img
                      src="/assets/services/cap_05_apps.jpg"
                      alt="Connected digital product ecosystem featuring dashboard, mobile interface, database modules, and user-flow connections"
                      className="svc-visual-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="svc-stage-caption">
                    <span>
                      <strong>Dashboards, Mobile &amp; Cloud APIs</strong>
                    </span>
                    <span className="svc-stage-badge">Application Ecosystems</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* 06. DIGITAL CONSULTING & QA SUPPORT */}
          <article className="service-row is-reversed reveal-row" id="qa">
            <div className="service-row-grid">
              <div className="service-copy-col">
                <div className="service-index-tag">
                  <span className="service-index-num">06</span>
                  <span>/ Strategy &amp; Assurance</span>
                </div>
                <h2>Digital Consulting &amp; QA Support</h2>
                <p className="service-desc">
                  Technical scoping, product roadmaps, structured cross-device quality assurance, and dependable post-launch care that keep digital products reliable.
                </p>
                <div className="service-scope-tags">
                  <span className="scope-tag">Product Roadmaps</span>
                  <span className="scope-tag">Technical Scoping</span>
                  <span className="scope-tag">Cross-Device QA</span>
                  <span className="scope-tag">Post-Launch Care</span>
                </div>
                <div className="service-actions">
                  <Link
                    href="/contact?topic=consulting-qa"
                    className="service-link-primary"
                  >
                    <span>Discuss Consulting or QA</span>
                    <span className="link-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              </div>

              <div className="service-visual-col">
                <div className="svc-stage">
                  <div className="svc-visual-frame">
                    <img
                      src="/assets/services/cap_06_consulting.jpg"
                      alt="Structured delivery framework showing roadmap stages, milestone markers, cross-device testing checkpoints, and process connections"
                      className="svc-visual-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="svc-stage-caption">
                    <span>
                      <strong>Roadmaps, Milestones &amp; QA Checkpoints</strong>
                    </span>
                    <span className="svc-stage-badge">Delivery Framework</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* SECTION C: HOW WE PARTNER (4-STAGE VISUAL PROCESS) */}
      <section className="partner-process-band">
        <div className="container-wide">
          <div className="partner-process-head">
            <div>
              <div className="eyebrow-dark">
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
                <span>How We Partner</span>
              </div>
              <h2>Clarity first. Disciplined execution next.</h2>
            </div>
            <p className="partner-process-sub">
              Four connected stages from initial strategy to verified launch.
            </p>
          </div>

          <div className="process-timeline">
            <div className="process-node-card">
              <span className="process-node-badge">01</span>
              <h3>Align</h3>
              <p>Clarify goals, brand positioning, and technical scope before production starts.</p>
            </div>
            <div className="process-node-card">
              <span className="process-node-badge">02</span>
              <h3>Craft</h3>
              <p>Shape identity systems, visual assets, user flows, and responsive prototypes.</p>
            </div>
            <div className="process-node-card">
              <span className="process-node-badge">03</span>
              <h3>Build</h3>
              <p>Engineer websites, WordPress platforms, and custom software cleanly.</p>
            </div>
            <div className="process-node-card">
              <span className="process-node-badge">04</span>
              <h3>Assure</h3>
              <p>Verify across devices, polish interactions, and support long-term growth.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION D: CLOSING CONVERSION INVITATION */}
      <section className="services-closing-band">
        <div className="container-wide">
          <div className="services-closing-card">
            <div className="services-closing-copy">
              <h2>Have a project in mind?</h2>
              <p>
                Tell us what you&apos;re building. Whether you need a single capability or an end-to-end partner, we&apos;re ready to help.
              </p>
            </div>
            <Link href="/contact" className="services-closing-btn">
              <span>Start a Conversation</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
