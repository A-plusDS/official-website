import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CareersBackButton from "@/components/CareersBackButton";
import "./careers.css";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Good work starts with good people. Explore full-time core team roles, contract specialist engagements, and project-based collaborations at A+ Digital Solutions.",
  alternates: {
    canonical: "/careers",
  },
  openGraph: {
    title: "Careers | A+ Digital Solutions",
    description:
      "Good work starts with good people. Explore full-time core team roles, contract specialist engagements, and project-based collaborations at A+ Digital Solutions.",
    url: "/careers",
  },
};

export default function CareersPage() {
  return (
    <div id="top" className="careers-page careers-porcelain">
      <Header />

      <section className="careers-hero">
        <div className="container-wide">
          <CareersBackButton />

          <div className="eyebrow-dark">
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
            <span>Careers at A+</span>
          </div>
          <h1>Good work starts with good people.</h1>
          <p>
            We bring together thoughtful designers, strategists, creatives and engineers to build meaningful digital experiences.
          </p>
        </div>
      </section>

      <main className="careers-sheet">
        <div className="container-wide">
          <div className="careers-section-head">
            <div className="eyebrow-dark">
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
              <span>Engagement Models</span>
            </div>
            <h2 className="section-heading">
              Different ways to work with us.
            </h2>
          </div>

          <div className="engagement-grid">
            <article className="engagement-card">
              <span className="engagement-label">01 — Core Team</span>
              <h3>Full-Time Roles</h3>
              <p>
                Dedicated collaborators shaping client engagements and in-house digital products.
              </p>
              <ul className="role-list">
                <li>Brand Strategist</li>
                <li>Front-end Engineer</li>
                <li>Back-end Engineer</li>
                <li>Software Engineer &amp; Technical Lead</li>
                <li>Graphic Designer</li>
                <li>Social Media Specialist &amp; Other Roles</li>
              </ul>
            </article>

            <article className="engagement-card">
              <span className="engagement-label">02 — Fixed-Term</span>
              <h3>Contract Specialists</h3>
              <p>
                Focused specialists embedded in 4–6 month product launches, brand systems and structured sprint cycles.
              </p>
              <ul className="role-list">
                <li>Brand Strategist (4 to 6 Months)</li>
                <li>UI/UX &amp; Design System Leads</li>
                <li>Custom WordPress &amp; Web Developers</li>
                <li>QA &amp; Release Specialists</li>
              </ul>
            </article>

            <article className="engagement-card">
              <span className="engagement-label">03 — Project-Based</span>
              <h3>Freelance &amp; Project-Based</h3>
              <p>
                Independent specialists collaborating with our studio leads on clearly scoped creative and technical deliverables.
              </p>
              <ul className="role-list">
                <li>Graphic Designers</li>
                <li>Copywriters</li>
                <li>Mobile Engineers</li>
                <li>Creative Directors</li>
              </ul>
            </article>
          </div>

          <section
            className="careers-roster-cta"
            aria-label="Open Talent Roster"
          >
            <div className="careers-roster-copy">
              <small>Open Talent Roster</small>
              <h3>We’d like to see your work.</h3>
              <p>
                Share your portfolio, CV or GitHub profile and tell us how you’d like to collaborate.
              </p>
            </div>
            <a
              href="mailto:Aplusdigitalsolutions.tech@gmail.com?subject=Portfolio%20/%20CV%20Submission%20-%20A%2B%20Digital%20Solutions"
              className="careers-roster-btn"
            >
              Submit your details →
            </a>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
