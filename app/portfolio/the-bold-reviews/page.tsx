import type { Metadata } from "next";
import Link from "next/link";
import "./case-study.css";

export const metadata: Metadata = {
  title: 'The Bold Reviews | Case Study',
  description: 'Case study: Custom WordPress editorial publishing platform designed and engineered for independent consumer review site The Bold Reviews.',
  alternates: {
    canonical: "/portfolio/the-bold-reviews",
  },
  openGraph: {
    title: 'The Bold Reviews | Case Study | A+ Digital Solutions',
    description: 'Case study: Custom WordPress editorial publishing platform designed and engineered for independent consumer review site The Bold Reviews.',
    url: "/portfolio/the-bold-reviews",
  },
};

export default function PortfolioCaseStudyPage() {
  return (
    <div className="portfolio-the-bold-reviews">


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
    <span style={{fontSize: '11px', letterSpacing: '1.4px', textTransform: 'uppercase', color: '#9FB0A8'}}>Web &amp; Software · WordPress Publishing</span>
  </div>

  <div className="container">
    <section className="hero-band">
      <div className="hero-grid">
        <div>
          <div className="kicker-row">
            <span className="kicker">Web &amp; Software · Editorial Publishing</span>
            <span className="status-tag">Live Website</span>
          </div>
          <h1>The Bold Reviews</h1>
          <p className="hero-sub">Independent editorial publishing platform structured around crisp consumer buying guides, wellness articles, and everyday product comparisons.</p>
          <div className="hero-actions">
            <a href="https://theboldreviews.com/" target="_blank" rel="noopener" className="btn-brand">Visit Live Website ↗</a>
            <Link href="/contact?topic=wordpress-studio" className="btn-outline">Build Something Similar →</Link>
          </div>
        </div>

        <div className="brand-logo-stage">
          <img src="/assets/clients/the_bold_reviews/tbr_logo_official.jpg" alt="The Bold Reviews Official Logo" style={{maxWidth: '250px', maxHeight: '155px', objectFit: 'contain', display: 'block'}} />
        </div>
      </div>

      <div className="meta-strip">
        <div className="meta-cell"><small>Client</small><strong>The Bold Reviews</strong></div>
        <div className="meta-cell"><small>Industry</small><strong>Consumer Media &amp; Reviews</strong></div>
        <div className="meta-cell"><small>Services</small><strong>WordPress Studio, Editorial UX &amp; Care</strong></div>
        <div className="meta-cell"><small>Status</small><strong>Live Publication</strong></div>
      </div>
    </section>

    <section className="section">
      <div className="two-col">
        <div className="info-card">
          <small>01 / The Challenge</small>
          <h2>Clarity and editorial authority across multi-category reviews.</h2>
          <p>Consumer review sites often suffer from cluttered ad-heavy layouts that erode reader trust. The Bold Reviews needed a crisp, high-contrast publication spanning Fashion, Health &amp; Wellness, Home &amp; Living, and Kitchen &amp; Dining where long-form guides remain easy to scan.</p>
        </div>
        <div className="info-card">
          <small>02 / Proposed Solution</small>
          <h2>A disciplined WordPress publishing architecture.</h2>
          <p>We delivered a fast, readable WordPress platform combining a curated plugin stack, structured category templates, clear article hierarchy, and ongoing maintenance so the editorial team can publish consistently without technical friction.</p>
        </div>
      </div>
    </section>

    <section className="section">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px'}}>
        <h2 style={{fontFamily: 'var(--font-sora), sans-serif', fontSize: '30px'}}>Published Interface &amp; Reader Experience</h2>
        <span style={{fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.2px'}}>03 / Real Published Article &amp; Mobile Reader</span>
      </div>
      <div className="showcase-grid">
        <div className="device-frame">
          <div className="device-bar">
            <div className="device-dots"><span></span><span></span><span></span></div>
            <span>theboldreviews.com/rovay-review-dont-spend-a-dime-till-youve-read-this/</span>
            <span style={{color: '#B91C1C', fontWeight: '600'}}>Live Article</span>
          </div>
          <div style={{padding: '22px 26px 26px', flex: '1', display: 'flex', flexDirection: 'column', gap: '18px'}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '2px solid #B91C1C', paddingBottom: '12px', flexWrap: 'wrap', gap: '10px'}}>
              <img src="/assets/clients/the_bold_reviews/tbr_logo_official.jpg" alt="The Bold Reviews masthead" style={{height: '28px', width: 'auto', display: 'block'}} />
              <div style={{display: 'flex', gap: '12px', fontSize: '10.5px', fontWeight: '600', color: '#4B5563', textTransform: 'uppercase', letterSpacing: '0.6px'}}>
                <span>Fashion</span><span>Wellness</span><span>Home &amp; Living</span><span>Kitchen</span>
              </div>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: '20px', alignItems: 'center', flex: '1'}}>
              <div>
                <span style={{display: 'inline-block', fontSize: '9.5px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.2px', color: '#B91C1C', background: '#FEF2F2', padding: '3px 9px', borderRadius: '4px', marginBottom: '10px'}}>Consumer Review</span>
                <h3 style={{fontFamily: 'var(--font-playfair), Georgia, serif', fontSize: '24px', lineHeight: '1.2', color: '#0B1623', marginBottom: '10px'}}>Rovay Review: Don’t Spend A Dime till you’ve read this</h3>
                <p style={{fontSize: '12.5px', color: '#4B5563', lineHeight: '1.6', marginBottom: '14px'}}>Structured editorial article layout designed for straightforward buyer research, scannable subheadings, and distraction-free reading.</p>
                <a href="https://www.theboldreviews.com/rovay-review-dont-spend-a-dime-till-youve-read-this/" target="_blank" rel="noopener" style={{display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '700', color: '#B91C1C', textDecoration: 'none'}}>Read Published Article ↗</a>
              </div>
              <div style={{borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border)', height: '220px'}}>
                <img src="/assets/clients/the_bold_reviews/tbr_rovay_review.jpg" alt="Rovay Review official featured image on The Bold Reviews" style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
              </div>
            </div>
          </div>
          <div className="device-caption"><span>Desktop Editorial Layout</span><span>WordPress CMS</span></div>
        </div>

        <div className="device-frame">
          <div className="device-bar">
            <div className="device-dots"><span></span><span></span></div>
            <span>Mobile Reader</span>
            <span style={{color: '#B91C1C', fontWeight: '600'}}>390px</span>
          </div>
          <div style={{padding: '16px 18px', flex: '1', display: 'flex', flexDirection: 'column', gap: '12px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1.5px solid #B91C1C', paddingBottom: '8px'}}>
              <img src="/assets/clients/the_bold_reviews/tbr_logo_official.jpg" alt="The Bold Reviews" style={{height: '20px', width: 'auto', display: 'block'}} />
              <span style={{fontSize: '9px', fontWeight: '700', color: '#4B5563', textTransform: 'uppercase'}}>Menu</span>
            </div>
            <div style={{borderRadius: '8px', overflow: 'hidden', height: '130px', border: '1px solid var(--border)'}}>
              <img src="/assets/clients/the_bold_reviews/tbr_rovay_review.jpg" alt="Rovay Review mobile thumbnail" style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
            </div>
            <div style={{fontFamily: 'var(--font-playfair), Georgia, serif', fontSize: '16px', lineHeight: '1.25', fontWeight: '700', color: '#0B1623'}}>Rovay Review: Don’t Spend A Dime till you’ve read this</div>
            <p style={{fontSize: '11.5px', color: '#4B5563', lineHeight: '1.55'}}>Clean vertical typography and fast image loading tailored for mobile search readers.</p>
          </div>
          <div className="device-caption"><span>Mobile Article View</span><span>Responsive</span></div>
        </div>
      </div>
    </section>

    <section className="section" style={{borderBottom: 'none'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px'}}>
        <h2 style={{fontFamily: 'var(--font-sora), sans-serif', fontSize: '30px'}}>Product Experience &amp; Key Features</h2>
        <span style={{fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.2px'}}>04 / End-to-End Execution</span>
      </div>
      <div className="deliv-grid">
        <div className="deliv-item"><strong>01</strong><div><h4>Editorial Publishing Setup</h4><p>Structured CMS theme and curated plugin setup tuned for fast publishing and clarity.</p></div></div><div className="deliv-item"><strong>02</strong><div><h4>Category & Content Layout</h4><p>Clean section browsing across Fashion, Wellness, Home & Living, and Kitchen.</p></div></div><div className="deliv-item"><strong>03</strong><div><h4>Ongoing Maintenance & Support</h4><p>Readable typography hierarchy backed by dependable performance monitoring and care.</p></div></div>
      </div>
      <div className="h-pills">
        <span className="h-pill">Web & Software</span><span className="h-pill">WordPress Publishing</span><span className="h-pill">Curated Plugins</span><span className="h-pill">Ongoing Care</span>
      </div>
    </section>
  </div>

  
  <footer className="case-cta-footer">
    <div style={{maxWidth: '680px', margin: '0 auto'}}>
      <h2 style={{fontFamily: 'var(--font-sora), sans-serif', fontSize: '30px', lineHeight: '1.2', marginBottom: '12px', color: '#FAF9F5'}}>Looking for a custom website or WordPress build?</h2>
      <p style={{color: '#A7B7B0', fontSize: '15px', marginBottom: '28px'}}>Tell us about your publication, website, or CMS goals and let’s map out the build.</p>
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', flexWrap: 'wrap'}}>
        <Link href="/contact?topic=wordpress-studio" style={{background: '#FAF9F5', color: '#091A14', padding: '13px 28px', borderRadius: '100px', textDecoration: 'none', fontWeight: '600', fontSize: '13.5px'}}>Start a Project →</Link>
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
