import type { Metadata } from "next";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./case-study.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: 'VD Autos | Brand Portfolio',
  description: 'Case study: Cobalt automotive brand identity system, typography rules, and social media artwork built for VD Autos.',
  alternates: {
    canonical: "/portfolio/vd-autos",
  },
  openGraph: {
    title: 'VD Autos | Brand Portfolio | A+ Digital Solutions',
    description: 'Case study: Cobalt automotive brand identity system, typography rules, and social media artwork built for VD Autos.',
    url: "/portfolio/vd-autos",
  },
};

export default function PortfolioCaseStudyPage() {
  return (
    <div className={`portfolio-vd-autos ${plusJakarta.variable}`}>


  <div className="studio-topbar">
    <div className="topbar-left">
      <Link href="/case-studies">
        <svg viewBox="0 0 100 84" style={{height: '20px', width: 'auto', display: 'block'}}>
        <path d="M 10 76 L 42 8 L 74 76" fill="none" stroke="#FAF9F5" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="24" y1="48" x2="92" y2="48" stroke="#FAF9F5" strokeWidth="3.8" strokeLinecap="round"/>
        <line x1="78" y1="34" x2="78" y2="62" stroke="#FAF9F5" strokeWidth="3.8" strokeLinecap="round"/>
      </svg>
        <span>← Back to Selected Work</span>
      </Link>
      <Link href="/" className="topbar-home">Home</Link>
    </div>
    <span style={{fontSize: '11px', letterSpacing: '1.4px', textTransform: 'uppercase', color: '#9FB0A8'}}>Brand Identity &amp; Strategy · Automotive</span>
  </div>

  <section className="vd-hero">
    <div className="container">
      <div className="vd-kicker">Brand Master Guidelines · Visual Identity · Social System</div>
      <div className="vd-hero-grid">
        <div>
          <h1>VD Autos</h1>
          <div className="vd-tagline-pill">DRIVEN BY TRUST</div>
          <p className="vd-summary">
            Master identity guidelines, positioning strategy, and automotive social media framework for VD Autos (a VD Group company). Designed for clarity, credibility, and modern automotive confidence without unnecessary luxury excess.
          </p>
          <div className="hero-actions">
            <a href="#brand-system" className="btn-primary-vd">Explore the Brand System ↓</a>
            <Link href="/contact?topic=brand-graphic-design" className="btn-outline-vd">Start a Brand Project →</Link>
          </div>
        </div>
        <div className="meta-table">
          <div className="meta-row"><span>Client</span><strong>VD Autos (VD Group)</strong></div>
          <div className="meta-row"><span>Industry</span><strong>Automotive Sales, Sourcing &amp; Trade-Ins</strong></div>
          <div className="meta-row"><span>Services</span><strong>Brand Master Book, Logo Governance, Social System</strong></div>
          <div className="meta-row"><span>Essence</span><strong>Confidence in every car decision.</strong></div>
        </div>
      </div>
    </div>
  </section>

  <div className="container">
    <section className="section">
      <div className="editorial-split">
        <div className="editorial-panel">
          <small>01 / The Challenge</small>
          <h3>Earning buyer trust in a fragmented car market.</h3>
          <p>
            Buying, sourcing, or trading in a vehicle often feels opaque for customers. VD Autos needed a disciplined master brand system that preserved its official mark while giving every sales listing, service flyer, and upcoming verification announcement consistent authority.
          </p>
        </div>
        <div className="editorial-panel">
          <small>02 / Strategy &amp; Creative Direction</small>
          <h3>Precision, clarity, and strict governance.</h3>
          <p>
            We structured the identity around Deep Navy, Clear Blue, crisp White, and Black, anchored by geometric Plus Jakarta Sans typography and clear artwork governance—ensuring upcoming products like Vehicle Verification are always transparently labelled until launch.
          </p>
        </div>
      </div>
    </section>

    <section className="section" id="brand-system">
      <div className="sec-head">
        <h2>Official Master Logo &amp; Service Pillars</h2>
        <span>03 / Brand System · Strict Artwork Governance</span>
      </div>
      <div className="logo-stage">
        <div className="logo-box">
          <img src="/assets/clients/vd_autos/vd_autos_logo_clean.png" alt="VD Autos Official Master Logo" />
          <div style={{fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--vd-slate)'}}>─── &nbsp; DRIVEN BY TRUST &nbsp; ───</div>
          <p style={{fontSize: '12px', color: 'var(--vd-slate)', textAlign: 'center', maxWidth: '380px'}}>Supplied master artwork preserved with exact proportions on uncluttered dark Deep Navy (#0B1F3A) grounds.</p>
        </div>
        <div className="pillar-cards">
          <div className="pillar-item"><strong>01. Automotive Sales</strong><span>Connecting buyers to inspected vehicles suited to budget and needs.</span></div>
          <div className="pillar-item"><strong>02. Vehicle Sourcing &amp; Importation</strong><span>Structured sourcing and transparent importation guidance.</span></div>
          <div className="pillar-item"><strong>03. Trade-Ins</strong><span>Fair inspection-backed trade-in valuations and transitions.</span></div>
          <div className="pillar-item" style={{borderColor: 'var(--vd-blue)'}}><strong>04. Vehicle Verification <span className="badge-soon">Coming Soon</span></strong><span>Planned digital product for vehicle risk &amp; history checks (clearly labeled until live).</span></div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="sec-head">
        <h2>Approved Color &amp; Typography System</h2>
        <span>Deep Navy · Clear Blue · Black · White · Plus Jakarta Sans</span>
      </div>
      <div className="swatches-4">
        <div className="swatch"><div className="swatch-fill" style={{background: '#0B1F3A'}}></div><div className="swatch-meta"><strong>Deep Navy</strong><code>#0B1F3A</code></div></div>
        <div className="swatch"><div className="swatch-fill" style={{background: '#1769D2'}}></div><div className="swatch-meta"><strong>Clear Blue</strong><code>#1769D2</code></div></div>
        <div className="swatch"><div className="swatch-fill" style={{background: '#101820'}}></div><div className="swatch-meta"><strong>Black</strong><code>#101820</code></div></div>
        <div className="swatch"><div className="swatch-fill" style={{background: '#FFFFFF'}}></div><div className="swatch-meta"><strong>White</strong><code>#FFFFFF</code></div></div>
      </div>
      <div className="type-specimen-grid">
        <div className="type-card">
          <div style={{fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#6EA8FE', marginBottom: '10px'}}>Primary Typeface · Headlines &amp; Specs</div>
          <div style={{fontSize: '38px', fontWeight: '800', letterSpacing: '-0.02em', lineHeight: '1.1', marginBottom: '10px'}}>Plus Jakarta Sans</div>
          <p style={{fontSize: '14px', color: 'var(--vd-slate)', lineHeight: '1.65'}}>Clean geometric sans-serif engineered for crisp legibility across vehicle spec cards, pricing tables, and social campaigns.</p>
        </div>
        <div className="type-card" style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
          <div style={{fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#6EA8FE', marginBottom: '10px'}}>Brand Voice &amp; Governance</div>
          <p style={{fontSize: '14.5px', color: '#DCEBFF', lineHeight: '1.65', marginBottom: '14px'}}>Direct, verifiable, and transparent—communicating mileage, inspection status, and handover milestones without exaggerated hype.</p>
          <div style={{fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--vd-slate)', borderTop: '1px solid var(--vd-border)', paddingTop: '12px'}}>DRIVEN BY TRUST · A VD GROUP COMPANY</div>
        </div>
      </div>
    </section>

    <section className="section" style={{borderBottom: 'none'}}>
      <div className="sec-head">
        <h2>Launch Graphics &amp; Social Media Templates</h2>
        <span>04 / Applications · Instagram Carousels · Trade-In Explainers · X Updates</span>
      </div>
      <div className="campaign-pair">
        <div className="campaign-card"><img src="/assets/clients/vd_autos/vd_autos_social_1.jpg" alt="VD Autos Launch Service Flyer v1" /><div className="campaign-cap">Concept 01: Core 4-Service Automotive Announcement</div></div>
        <div className="campaign-card"><img src="/assets/clients/vd_autos/vd_autos_social_2.jpg" alt="VD Autos Compliant Flyer with Coming Soon Badge" /><div className="campaign-cap">Concept 02: Guideline-Compliant Revision (with “Coming Soon” Verification Tag)</div></div>
      </div>

      <div className="templates-grid">
        <div className="tpl-wrap">
          <div className="tpl-label"><span>01 / Instagram Vehicle Listing Card</span><span>1080 × 1080</span></div>
          <div className="vd-social navy">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><img src="/assets/clients/vd_autos/vd_autos_logo_clean.png" className="vd-watermark" alt="VD Autos" /><span className="vd-pill-tag">Available Now</span></div>
            <div>
              <div style={{fontSize: '12px', color: 'var(--vd-slate)', marginBottom: '6px'}}>2022 · FOREIGN USED · INSPECTED</div>
              <h3 style={{fontSize: '28px', fontWeight: '800', lineHeight: '1.15', marginBottom: '12px'}}>Clean Title SUV · Verified Spec Sheet</h3>
              <div className="spec-grid">
                <div className="spec-box"><small>Mileage</small><strong>42,800 mi</strong></div>
                <div className="spec-box"><small>Drivetrain</small><strong>AWD · Automatic</strong></div>
                <div className="spec-box"><small>Inspection</small><strong>Passed Full Check</strong></div>
                <div className="spec-box"><small>Inquiry</small><strong>DM for Pricing →</strong></div>
              </div>
            </div>
            <div style={{fontSize: '11px', letterSpacing: '2px', color: 'var(--vd-slate)', textTransform: 'uppercase'}}>DRIVEN BY TRUST &nbsp;·&nbsp; A VD GROUP COMPANY</div>
          </div>
        </div>

        <div className="tpl-wrap">
          <div className="tpl-label"><span>02 / Trade-In Explainer Post</span><span>1080 × 1080</span></div>
          <div className="vd-social dark">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><span className="vd-pill-tag">Trade-Ins</span><img src="/assets/clients/vd_autos/vd_autos_logo_clean.png" className="vd-watermark" alt="VD Autos" /></div>
            <div>
              <h3 style={{fontSize: '30px', fontWeight: '800', lineHeight: '1.15', marginBottom: '18px'}}>Ready to upgrade your current drive?</h3>
              <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                <div className="spec-box"><strong>01 / Book Vehicle Inspection:</strong> Honest physical assessment</div>
                <div className="spec-box"><strong>02 / Clear Valuation Offer:</strong> Transparent terms upfront</div>
                <div className="spec-box"><strong>03 / Seamless Upgrade:</strong> Apply value to your next car</div>
              </div>
            </div>
            <div style={{fontSize: '11px', letterSpacing: '2px', color: 'var(--vd-slate)', textTransform: 'uppercase'}}>CONFIDENCE IN EVERY CAR DECISION</div>
          </div>
        </div>

        <div className="tpl-wrap">
          <div className="tpl-label"><span>03 / Buyer Education Tip</span><span>Light Contrast</span></div>
          <div className="vd-social light">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><span className="vd-pill-tag">Buyer Guide</span><span style={{fontSize: '11px', fontWeight: '700', letterSpacing: '1.5px', color: 'var(--vd-navy)'}}>VD AUTOS</span></div>
            <div>
              <div style={{width: '48px', height: '4px', background: 'var(--vd-blue)', marginBottom: '18px', borderRadius: '2px'}}></div>
              <h3 style={{fontSize: '30px', fontWeight: '800', lineHeight: '1.16', color: 'var(--vd-navy)', marginBottom: '14px'}}>3 Questions Every Smart Buyer Asks Before Paying</h3>
              <p style={{fontSize: '14px', color: '#3D4E63', lineHeight: '1.65'}}>1. Can I verify true VIN &amp; import customs status?<br />2. Has a full diagnostic scan been run?<br />3. Are valuation &amp; handover steps clear on paper?</p>
            </div>
            <div style={{borderTop: '1px solid #DCE5F2', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: '700', letterSpacing: '1.6px', color: 'var(--vd-navy)'}}><span>DRIVEN BY TRUST</span><span>SWIPE TO SAVE →</span></div>
          </div>
        </div>

        <div className="tpl-wrap">
          <div className="tpl-label"><span>04 / Sourcing &amp; Importation Card</span><span>X / Instagram</span></div>
          <div className="vd-social navy">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><img src="/assets/clients/vd_autos/vd_autos_logo_clean.png" className="vd-watermark" alt="VD Autos" /><span className="vd-pill-tag">Sourcing</span></div>
            <div>
              <h3 style={{fontSize: '32px', fontWeight: '800', lineHeight: '1.15', marginBottom: '14px'}}>You choose the spec.<br /><span style={{color: '#6EA8FE'}}>We source it properly.</span></h3>
              <p style={{fontSize: '14px', color: '#C7D4E5', lineHeight: '1.65'}}>Direct sourcing, structured inspection updates, and clear importation milestones from order to keys in hand.</p>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--vd-border)', paddingTop: '14px', fontSize: '12px', color: 'var(--vd-slate)'}}><span>Automotive Sales · Sourcing · Trade-Ins</span><strong style={{color: '#FFFFFF'}}>Message Us →</strong></div>
          </div>
        </div>
      </div>
    </section>
  </div>

  
  <footer className="case-cta-footer">
    <div style={{maxWidth: '680px', margin: '0 auto'}}>
      <h2 style={{fontFamily: 'var(--font-sora), sans-serif', fontSize: '30px', lineHeight: '1.2', marginBottom: '12px', color: '#FAF9F5'}}>Need brand guidelines &amp; social templates built right?</h2>
      <p style={{color: '#A7B7B0', fontSize: '15px', marginBottom: '28px'}}>Let’s discuss your brand identity, guidelines package, or social rollout.</p>
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', flexWrap: 'wrap'}}>
        <Link href="/contact?topic=brand-graphic-design" style={{background: '#FAF9F5', color: '#091A14', padding: '13px 28px', borderRadius: '100px', textDecoration: 'none', fontWeight: '600', fontSize: '13.5px'}}>Start a Project →</Link>
        <a href="mailto:Aplusdigitalsolutions.tech@gmail.com" style={{color: '#FAF9F5', border: '1px solid rgba(250,249,245,0.35)', padding: '12px 24px', borderRadius: '100px', textDecoration: 'none', fontWeight: '500', fontSize: '13.5px'}}>Email Us</a>
      </div>
      <div style={{marginTop: '26px', display: 'flex', justifyContent: 'center', gap: '22px', flexWrap: 'wrap'}}>
        <Link href="/case-studies" style={{color: '#B7C5BF', fontSize: '13px', textDecoration: 'none', borderBottom: '1px solid rgba(183,197,191,0.4)', paddingBottom: '2px'}}>← Back to Selected Work</Link>
        <Link href="/" style={{color: '#7C8A84', fontSize: '13px', textDecoration: 'none', borderBottom: '1px solid rgba(124,138,132,0.4)', paddingBottom: '2px'}}>Home</Link>
      </div>
    </div>
  </footer>
    

    </div>
  );
}
