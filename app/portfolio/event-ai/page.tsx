import type { Metadata } from "next";
import Link from "next/link";
import "./case-study.css";

export const metadata: Metadata = {
  title: 'Evently AI | Case Study',
  description: 'Case study: AI-powered luxury digital invitation and animated event microsite platform for weddings, traditional marriages, and birthdays.',
  alternates: {
    canonical: "/portfolio/event-ai",
  },
  openGraph: {
    title: 'Evently AI | Case Study | A+ Digital Solutions',
    description: 'Case study: AI-powered luxury digital invitation and animated event microsite platform for weddings, traditional marriages, and birthdays.',
    url: "/portfolio/event-ai",
  },
};

export default function PortfolioCaseStudyPage() {
  return (
    <div className="portfolio-event-ai">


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
    <span style={{fontSize: '11px', letterSpacing: '1.4px', textTransform: 'uppercase', color: '#9FB0A8'}}>Digital Products · Web &amp; Software</span>
  </div>

  <div className="container">
    <section className="hero-band">
      <div className="hero-grid">
        <div>
          <div className="kicker-row">
            <span className="kicker">Digital Products · Web &amp; Software</span>
            <span className="status-tag">● Ongoing</span>
          </div>
          <h1>Evently AI</h1>
          <p className="hero-sub">AI-powered luxury digital invitation platform enabling hosts to turn Weddings, Traditional Marriages, and Birthdays into animated event microsites with built-in QR sharing and RSVP tracking in minutes.</p>
          <div className="hero-actions">
            <a href="https://event-ai-three.vercel.app/" target="_blank" rel="noopener" className="btn-brand">Visit Live Website ↗</a>
            <Link href="/contact?topic=saas-custom-software" className="btn-outline">Build Something Similar →</Link>
          </div>
        </div>

        <div className="brand-logo-stage">
          <div style={{display: 'inline-flex', alignItems: 'baseline', gap: '8px', marginBottom: '10px'}}>
            <span style={{fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: '40px', fontWeight: '600', color: '#C5A26F', letterSpacing: '-0.5px'}}>Evently</span>
            <span style={{fontFamily: 'var(--font-inter), sans-serif', fontSize: '15px', fontWeight: '500', letterSpacing: '3px', color: 'rgba(197, 162, 111, 0.78)'}}>AI</span>
          </div>
          <div style={{width: '44px', height: '1px', background: 'rgba(197, 162, 111, 0.45)', margin: '0 auto 12px'}}></div>
          <div style={{fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#BFB6A4'}}>Your Story, Beautifully Told</div>
        </div>
      </div>

      <div className="meta-strip">
        <div className="meta-cell"><small>Product</small><strong>Evently AI</strong></div>
        <div className="meta-cell"><small>Category</small><strong>AI Digital Invitations · SaaS MVP</strong></div>
        <div className="meta-cell"><small>Services</small><strong>Product Design &amp; Full-Stack Next.js Build</strong></div>
        <div className="meta-cell"><small>Status</small><strong>Live MVP · Active Ongoing Build</strong></div>
      </div>
    </section>

    <section className="section">
      <div className="two-col">
        <div className="info-card">
          <small>01 / About Evently AI</small>
          <h2>The Product &amp; Mission</h2>
          <p>Evently AI reimagines celebration invitations for Weddings, Traditional Marriages, and Birthdays—helping hosts enter event details and upload up to six photos while AI generates culturally resonant copy, a tailored palette, and typography with zero code or guest app downloads required.</p>
        </div>
        <div className="info-card">
          <small>02 / Project Scope</small>
          <h2>What We Built</h2>
          <p>Built as a live dark-luxury web application featuring animated floating-gold hero visuals, six curated visual themes (including Luxury Gold and African Heritage), real-time text/photo/music customization, QR code links, built-in RSVP and CSV analytics, user auth/dashboard flows, and Free (₦0) to Premium tiers.</p>
        </div>
      </div>
    </section>

    <section className="section">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px'}}>
        <h2 style={{fontFamily: 'var(--font-sora), sans-serif', fontSize: '30px'}}>Interface &amp; Responsive Experience</h2>
        <span style={{fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.2px'}}>03 / Desktop Platform &amp; Mobile Guest View</span>
      </div>
      <div className="showcase-grid">
        <div className="device-frame">
          <div className="device-bar">
            <div className="device-dots"><span></span><span></span><span></span></div>
            <span>event-ai-three.vercel.app</span>
            <span style={{color: '#C5A26F'}}>Desktop</span>
          </div>
          <div style={{padding: '36px 32px', background: 'radial-gradient(circle at top right, rgba(197, 162, 111, 0.14), transparent 58%), #0A0A0A', flex: '1', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '24px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(197, 162, 111, 0.16)', paddingBottom: '14px'}}>
              <div style={{display: 'inline-flex', alignItems: 'baseline', gap: '6px'}}>
                <span style={{fontFamily: 'var(--font-cormorant), serif', fontSize: '22px', fontWeight: '600', color: '#C5A26F'}}>Evently</span>
                <span style={{fontSize: '9px', letterSpacing: '2px', color: 'rgba(197, 162, 111, 0.8)'}}>AI</span>
              </div>
              <div style={{display: 'flex', gap: '14px', fontSize: '11px', color: '#BFB6A4'}}>
                <span>How it Works</span><span>Templates</span><span>Pricing</span>
              </div>
            </div>
            <div style={{textAlign: 'center', padding: '12px 0'}}>
              <div style={{fontSize: '10px', letterSpacing: '2.2px', textTransform: 'uppercase', color: '#C5A26F', marginBottom: '10px'}}>AI-Powered Luxury Invitations</div>
              <div style={{fontFamily: 'var(--font-cormorant), serif', fontSize: '38px', lineHeight: '1.08', color: '#F5F0E6', marginBottom: '12px'}}>Your Story, Beautifully Told.</div>
              <p style={{fontSize: '13px', color: '#BFB6A4', maxWidth: '420px', margin: '0 auto 18px'}}>Create stunning, animated event microsites in minutes across Weddings, Traditional Marriages &amp; Birthdays. No code. Just your story.</p>
              <div style={{display: 'inline-flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center'}}>
                <span style={{background: '#C5A26F', color: '#0A0A0A', fontSize: '11.5px', fontWeight: '700', padding: '8px 18px', borderRadius: '999px'}}>Create Your Invitation →</span>
                <span style={{border: '1px solid rgba(197, 162, 111, 0.4)', color: '#F5F0E6', fontSize: '11.5px', padding: '8px 16px', borderRadius: '999px'}}>See how it works</span>
              </div>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px'}}>
              <div style={{background: '#141414', border: '1px solid #2A261E', borderRadius: '10px', padding: '12px'}}>
                <div style={{fontSize: '9.5px', textTransform: 'uppercase', letterSpacing: '1px', color: '#C5A26F', marginBottom: '4px'}}>01 · Details &amp; Photos</div>
                <div style={{fontSize: '11.5px', color: '#F5F0E6'}}>Event type + up to 6 photos</div>
              </div>
              <div style={{background: '#141414', border: '1px solid #2A261E', borderRadius: '10px', padding: '12px'}}>
                <div style={{fontSize: '9.5px', textTransform: 'uppercase', letterSpacing: '1px', color: '#C5A26F', marginBottom: '4px'}}>02 · AI &amp; Templates</div>
                <div style={{fontSize: '11.5px', color: '#F5F0E6'}}>Culturally tailored copy &amp; 6 styles</div>
              </div>
              <div style={{background: '#141414', border: '1px solid #2A261E', borderRadius: '10px', padding: '12px'}}>
                <div style={{fontSize: '9.5px', textTransform: 'uppercase', letterSpacing: '1px', color: '#C5A26F', marginBottom: '4px'}}>03 · Share &amp; Track</div>
                <div style={{fontSize: '11.5px', color: '#F5F0E6'}}>Animated link, QR code &amp; RSVPs</div>
              </div>
            </div>
          </div>
          <div className="device-caption"><span>Desktop Product Experience</span><span>Next.js · Vercel</span></div>
        </div>

        <div className="device-frame">
          <div className="device-bar">
            <div className="device-dots"><span></span><span></span></div>
            <span>Mobile Invitation</span>
            <span style={{color: '#C5A26F'}}>390px</span>
          </div>
          <div style={{padding: '26px 22px', background: 'linear-gradient(180deg, #151310 0%, #0A0A0A 100%)', flex: '1', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '18px'}}>
            <div style={{textAlign: 'center', paddingTop: '8px'}}>
              <div style={{fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: '#C5A26F', marginBottom: '8px'}}>Traditional Marriage · Lagos</div>
              <div style={{fontFamily: 'var(--font-cormorant), serif', fontSize: '30px', lineHeight: '1.1', color: '#F5F0E6', marginBottom: '8px'}}>Amara &amp; Chinedu</div>
              <div style={{width: '34px', height: '1px', background: 'rgba(197, 162, 111, 0.5)', margin: '0 auto 12px'}}></div>
              <p style={{fontSize: '11.5px', color: '#BFB6A4', lineHeight: '1.55'}}>Browser-native animated invitation with background music, story timeline, QR pass, and one-tap RSVP—no app install required.</p>
            </div>
            <div style={{background: '#141414', border: '1px solid #2A261E', borderRadius: '12px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#BFB6A4'}}><span>Style &amp; Audio</span><strong style={{color: '#F5F0E6'}}>African Heritage</strong></div>
              <div style={{height: '1px', background: '#2A261E'}}></div>
              <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#BFB6A4'}}><span>Guest Attendance</span><strong style={{color: '#C5A26F'}}>Confirm RSVP →</strong></div>
            </div>
          </div>
          <div className="device-caption"><span>Mobile Guest Flow</span><span>Responsive</span></div>
        </div>
      </div>
    </section>

    <section className="section" style={{borderBottom: 'none'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px'}}>
        <h2 style={{fontFamily: 'var(--font-sora), sans-serif', fontSize: '30px'}}>What We Delivered</h2>
        <span style={{fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.2px'}}>04 / End-to-End Execution</span>
      </div>
      <div className="deliv-grid">
        <div className="deliv-item"><strong>01</strong><div><h4>AI Story &amp; Style Generation</h4><p>Generates culturally appropriate copy, palettes, and typography across six signature styles (Luxury Gold, African Heritage, Floral, Modern Minimal) for weddings, traditional marriages, and birthdays.</p></div></div><div className="deliv-item"><strong>02</strong><div><h4>Real-Time Editor &amp; Music</h4><p>Interactive editing for text, colors, fonts, section toggles, up to 6 photos, background music library/uploads, and Free (₦0) to Premium account tiers.</p></div></div><div className="deliv-item"><strong>03</strong><div><h4>QR Sharing, RSVP &amp; Analytics</h4><p>Zero-app animated microsites with instant share links, QR codes, built-in RSVP tracking, CSV export, and authenticated /dashboard workflows.</p></div></div>
      </div>
      <div className="h-pills">
        <span className="h-pill">Web Application</span><span className="h-pill">AI Digital Invitations</span><span className="h-pill">Next.js Engineering</span><span className="h-pill">Live MVP</span>
      </div>
    </section>
  </div>

  
  <footer className="case-cta-footer">
    <div style={{maxWidth: '680px', margin: '0 auto'}}>
      <h2 style={{fontFamily: 'var(--font-sora), sans-serif', fontSize: '30px', lineHeight: '1.2', marginBottom: '12px', color: '#FAF9F5'}}>Building a custom web app or digital product?</h2>
      <p style={{color: '#A7B7B0', fontSize: '15px', marginBottom: '28px'}}>Tell us about your website, app, or platform goals and let’s map out the build.</p>
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', flexWrap: 'wrap'}}>
        <Link href="/contact?topic=saas-custom-software" style={{background: '#FAF9F5', color: '#091A14', padding: '13px 28px', borderRadius: '100px', textDecoration: 'none', fontWeight: '600', fontSize: '13.5px'}}>Start a Project →</Link>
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
