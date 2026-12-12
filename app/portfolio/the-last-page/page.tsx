import type { Metadata } from "next";
import Link from "next/link";
import "./case-study.css";

export const metadata: Metadata = {
  title: 'The Last Page (TLP) | Brand Portfolio',
  description: 'Case study: Brand identity, visual guidelines, and social design system created by A+ Digital Solutions for literary community The Last Page (TLP).',
  alternates: {
    canonical: "/portfolio/the-last-page",
  },
  openGraph: {
    title: 'The Last Page (TLP) | Brand Portfolio | A+ Digital Solutions',
    description: 'Case study: Brand identity, visual guidelines, and social design system created by A+ Digital Solutions for literary community The Last Page (TLP).',
    url: "/portfolio/the-last-page",
  },
};

export default function PortfolioCaseStudyPage() {
  return (
    <div className="portfolio-the-last-page">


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
    <span className="studio-badge">Brand Identity &amp; Strategy · Graphic Design</span>
  </div>

  <div className="container">
    <section className="case-hero">
      <div className="case-kicker"><span>✦</span> Brand Identity · Strategy · Social System</div>
      <div className="case-hero-grid">
        <div>
          <h1>The Last Page</h1>
          <div className="case-tagline">Where the book ends, the conversation begins.</div>
          <p className="case-summary">
            A complete brand identity system and literary visual language crafted for an intimate, intentional community of readers founded by Purity &amp; Oyinna. Built to feel like an independent literary journal: warm, refined, and timeless.
          </p>
          <div className="hero-actions">
            <a href="#brand-system" className="btn-primary-tlp">Explore the Brand System ↓</a>
            <Link href="/contact?topic=brand-graphic-design" className="btn-outline-tlp">Start a Brand Project →</Link>
          </div>
        </div>
        <div className="meta-table">
          <div className="meta-row"><span>Client</span><strong>The Last Page (TLP)</strong></div>
          <div className="meta-row"><span>Industry</span><strong>Literary Community &amp; Culture</strong></div>
          <div className="meta-row"><span>Services</span><strong>Brand Identity, Guidelines &amp; Social System</strong></div>
          <div className="meta-row"><span>Ethos</span><strong>“Small by design. Meaningful by nature.”</strong></div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="editorial-split">
        <div className="editorial-panel">
          <small>01 / The Challenge</small>
          <h3>Standing apart from generic social book clubs.</h3>
          <p>
            The Last Page needed an identity that reflected the intimacy and thoughtfulness of its salon-style reading sessions. Informal templates and inconsistent social graphics risked making the community blend into noisy lifestyle feeds rather than feeling like a curated literary space.
          </p>
        </div>
        <div className="editorial-panel">
          <small>02 / Strategy &amp; Creative Direction</small>
          <h3>Independent print-journal restraint in digital form.</h3>
          <p>
            We anchored the brand in a disciplined five-colour palette—deep burgundy, antique gold, warm ivory, midnight black, and soft stone—paired with Playfair Display editorial serifs, generous page margins, flat hairline rules, and zero visual clutter so every announcement feels collectible.
          </p>
        </div>
      </div>
    </section>

    <section className="section" id="brand-system">
      <div className="sec-head">
        <h2>Visual Identity &amp; Logo System</h2>
        <span>03 / Brand System · Primary · Burgundy Lockup · Monogram</span>
      </div>
      <div className="logo-grid">
        <div className="logo-panel">
          <img src="/assets/clients/tlp/tlp_logo_white.png" alt="The Last Page Official Logo on White" />
          <div className="panel-caption">01 / Primary Identity on Clean White (#FFFFFF)</div>
        </div>
        <div className="logo-panel burgundy">
          <img src="/assets/clients/tlp/tlp_logo_burgundy.jpg" alt="The Last Page Official Burgundy Lockup" />
          <div className="panel-caption">02 / Reverse Signature Edition on Burgundy (#6A0F1A)</div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="sec-head">
        <h2>Color &amp; Typography System</h2>
        <span>Strict 5-Color Literary Palette · Zero Gradients</span>
      </div>
      <div className="swatches-5">
        <div className="swatch"><div className="swatch-color" style={{background: '#6A0F1A'}}></div><div className="swatch-info"><strong>Burgundy</strong><code>#6A0F1A</code></div></div>
        <div className="swatch"><div className="swatch-color" style={{background: '#B08D57'}}></div><div className="swatch-info"><strong>Antique Gold</strong><code>#B08D57</code></div></div>
        <div className="swatch"><div className="swatch-color" style={{background: '#F7F3EE'}}></div><div className="swatch-info"><strong>Warm Ivory</strong><code>#F7F3EE</code></div></div>
        <div className="swatch"><div className="swatch-color" style={{background: '#171717'}}></div><div className="swatch-info"><strong>Midnight Black</strong><code>#171717</code></div></div>
        <div className="swatch"><div className="swatch-color" style={{background: '#D9C9B8'}}></div><div className="swatch-info"><strong>Soft Stone</strong><code>#D9C9B8</code></div></div>
      </div>
      <div className="type-pair">
        <div className="type-box">
          <div style={{fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--tlp-gold)', marginBottom: '10px'}}>Primary Serif · Headings &amp; Quotes</div>
          <div style={{fontFamily: 'var(--font-playfair), serif', fontSize: '38px', color: 'var(--tlp-burgundy)', marginBottom: '8px'}}>Playfair Display</div>
          <p style={{fontFamily: 'var(--font-playfair), serif', fontStyle: 'italic', fontSize: '16px', color: '#3A3A3A'}}>“A good book leaves you with more questions than answers.”</p>
        </div>
        <div className="type-box">
          <div style={{fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--tlp-gold)', marginBottom: '10px'}}>Secondary Sans · Body &amp; Metadata</div>
          <div style={{fontFamily: 'var(--font-montserrat), sans-serif', fontSize: '32px', fontWeight: '600', color: 'var(--tlp-black)', marginBottom: '8px'}}>Montserrat</div>
          <p style={{fontSize: '14px', color: '#4A4A4A', lineHeight: '1.65'}}>Clean modern body text with generous line-height (1.5 to 1.6) and tracked uppercase labels.</p>
        </div>
      </div>
    </section>

    <section className="section" style={{borderBottom: 'none'}}>
      <div className="sec-head">
        <h2>Brand Applications &amp; Collateral</h2>
        <span>04 / Applications · Editorial Photography · Flyer · Social Suite</span>
      </div>
      <div className="atmosphere-banner">
        <div className="atmosphere-photo">
          <img src="/assets/clients/tlp/tlp_reading_scene.jpg" alt="The Last Page warm literary reading atmosphere" />
        </div>
        <div className="atmosphere-note">
          <div>
            <span style={{fontSize: '10.5px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--tlp-gold)', display: 'block', marginBottom: '12px'}}>✦ Visual Atmosphere</span>
            <h3 style={{fontFamily: 'var(--font-playfair), serif', fontSize: '28px', lineHeight: '1.2', marginBottom: '14px', fontWeight: '600'}}>Warmth, paper texture, and unhurried conversation.</h3>
            <p style={{fontSize: '14px', color: 'var(--tlp-stone)', lineHeight: '1.7'}}>
              Photography and typography follow the same editorial cadence: soft natural light, tactile linen and paper tones, and restrained antique gold detailing.
            </p>
          </div>
          <div style={{borderTop: '1px solid rgba(217, 201, 184, 0.28)', paddingTop: '16px', marginTop: '24px', fontSize: '11px', letterSpacing: '1.6px', textTransform: 'uppercase', color: 'var(--tlp-stone)'}}>
            Curiosity · Conversation · Community
          </div>
        </div>
      </div>
      <div className="deliverable-row">
        <div className="real-flyer-frame">
          <img src="/assets/clients/tlp/tlp_november_flyer.jpg" alt="TLP November Book of the Month Flyer" />
        </div>
        <div>
          <span style={{fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--tlp-gold)', display: 'block', marginBottom: '10px'}}>✦ Launched Collateral</span>
          <h3 style={{fontFamily: 'var(--font-playfair), serif', fontSize: '30px', color: 'var(--tlp-burgundy)', marginBottom: '14px'}}>November Book of the Month</h3>
          <p style={{fontSize: '15px', color: '#363636', marginBottom: '20px'}}>Editorial announcement template pairing the official burgundy lockup with restrained antique gold rules, subtle 4-point star accents, and calm Ivory paper stock balance.</p>
          <div style={{borderTop: '1px solid var(--tlp-stone)', paddingTop: '16px', fontSize: '13px', color: '#6B6259'}}>Delivered: Master Brand PDF · Primary/Burgundy Logos · Monthly Book Flyer · Instagram &amp; WhatsApp Template Suite</div>
        </div>
      </div>

      <div className="templates-grid">
        <div className="tpl-wrapper">
          <div className="tpl-label"><span>01 / Instagram Feed Quote</span><span>1080 × 1080</span></div>
          <div className="social-card burgundy">
            <div className="card-rule-top"><span>From The Reading Room</span><span className="star-accent">✦</span></div>
            <div className="tpl-quote">“A good book leaves you with more questions than answers. A great book club helps you explore them.”</div>
            <div className="card-footer-mark"><span>The Last Page</span><span>TLP · 2026</span></div>
          </div>
        </div>

        <div className="tpl-wrapper">
          <div className="tpl-label"><span>02 / Instagram Event Invitation</span><span>1080 × 1080</span></div>
          <div className="social-card ivory">
            <div className="card-rule-top"><span>Evening Gathering</span><span className="star-accent">✦</span></div>
            <div style={{textAlign: 'center'}}>
              <h4 className="tpl-headline" style={{marginBottom: '16px'}}>Turn the page with us this Thursday.</h4>
              <div style={{width: '44px', height: '1px', background: 'var(--tlp-gold)', margin: '0 auto 16px'}}></div>
              <p style={{fontSize: '13.5px', color: '#3A3A3A', lineHeight: '1.65', maxWidth: '300px', margin: '0 auto'}}>Quiet reading, honest debates, and warm conversation. Bring your book and an open mind.</p>
            </div>
            <div className="card-footer-mark"><span>Thursday · 6:30 PM</span><span>TLP</span></div>
          </div>
        </div>

        <div className="tpl-wrapper">
          <div className="tpl-label"><span>03 / WhatsApp Community Card</span><span>High Contrast</span></div>
          <div className="social-card black">
            <div className="card-rule-top"><span>Member Reminder</span><span className="star-accent">✦</span></div>
            <div>
              <div style={{fontSize: '11px', letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--tlp-gold)', marginBottom: '12px'}}>Monthly Discussion</div>
              <h4 style={{fontFamily: 'var(--font-playfair), serif', fontSize: '32px', lineHeight: '1.15', marginBottom: '16px', color: 'var(--tlp-ivory)'}}>Chapters 8 to End</h4>
              <p style={{fontSize: '13.5px', color: 'var(--tlp-stone)', lineHeight: '1.6'}}>Saturday · 4:00 PM &nbsp;|&nbsp; Private Salon<br />Come with one question that stayed with you.</p>
            </div>
            <div className="card-footer-mark"><span>Where Conversation Begins</span><span>TLP</span></div>
          </div>
        </div>

        <div className="tpl-wrapper">
          <div className="tpl-label"><span>04 / Editorial Manifesto Tile</span><span>1080 × 1080</span></div>
          <div className="social-card white">
            <div className="card-rule-top"><span>What We Stand For</span><span className="star-accent">✦</span></div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '11px', letterSpacing: '2.4px', textTransform: 'uppercase', color: 'var(--tlp-burgundy)', marginBottom: '18px'}}>Curiosity · Conversation · Community</div>
              <p style={{fontFamily: 'var(--font-playfair), serif', fontStyle: 'italic', fontSize: '28px', color: 'var(--tlp-burgundy)', lineHeight: '1.3'}}>“Small by design.<br />Meaningful by nature.”</p>
            </div>
            <div className="card-footer-mark"><span>Purity × Oyinna</span><span>The Last Page</span></div>
          </div>
        </div>
      </div>
    </section>
  </div>

  
  <footer className="case-cta-footer">
    <div style={{maxWidth: '680px', margin: '0 auto'}}>
      <h2 style={{fontFamily: 'var(--font-sora), sans-serif', fontSize: '30px', lineHeight: '1.2', marginBottom: '12px', color: '#FAF9F5'}}>Building a brand with lasting editorial character?</h2>
      <p style={{color: '#A7B7B0', fontSize: '15px', marginBottom: '28px'}}>A+ Digital Solutions builds cohesive visual identities, brand guidelines, and ready-to-publish graphic systems.</p>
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
