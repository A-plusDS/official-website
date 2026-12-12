import type { Metadata } from "next";
import Link from "next/link";
import "./case-study.css";

export const metadata: Metadata = {
  title: 'Griggs Specialist Hospital | Case Study',
  description: 'Case study: Patient-first healthcare website designed and engineered for Griggs Specialist Hospital in Lagos, Nigeria.',
  alternates: {
    canonical: "/portfolio/griggs-hospital",
  },
  openGraph: {
    title: 'Griggs Specialist Hospital | Case Study | A+ Digital Solutions',
    description: 'Case study: Patient-first healthcare website designed and engineered for Griggs Specialist Hospital in Lagos, Nigeria.',
    url: "/portfolio/griggs-hospital",
  },
};

export default function PortfolioCaseStudyPage() {
  return (
    <div className="portfolio-griggs-hospital">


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
    <span style={{fontSize: '11px', letterSpacing: '1.4px', textTransform: 'uppercase', color: '#9FB0A8'}}>Web &amp; Software · Healthcare</span>
  </div>

  <div className="container">
    <section className="hero-band">
      <div className="hero-grid">
        <div>
          <div className="kicker-row">
            <span className="kicker">Web &amp; Software · Healthcare</span>
            <span className="status-tag">Live Website</span>
          </div>
          <h1>Griggs Specialist Hospital</h1>
          <p className="hero-sub">Digital web platform for a multi-specialty medical and fertility hospital serving patients along the Lekki-Epe corridor in Lagos, Nigeria.</p>
          <div className="hero-actions">
            <a href="https://griggsspecialisthospital.com.ng/" target="_blank" rel="noopener" className="btn-brand">Visit Live Website ↗</a>
            <Link href="/contact?topic=website-development" className="btn-outline">Build Something Similar →</Link>
          </div>
        </div>

        <div className="brand-logo-stage">
          <img src="/assets/clients/griggs/griggs_logo_dark.png" alt="Griggs Specialist Hospital Official Logo" style={{maxWidth: '240px', maxHeight: '110px', objectFit: 'contain', marginBottom: '12px'}} />
          <div style={{width: '48px', height: '2px', background: '#F59D2B', borderRadius: '2px', margin: '4px auto 10px'}}></div>
          <div style={{fontSize: '10.5px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: '#007A78'}}>Healthcare · Fertility · Specialist Care</div>
        </div>
      </div>

      <div className="meta-strip">
        <div className="meta-cell"><small>Client</small><strong>Griggs Specialist Hospital</strong></div>
        <div className="meta-cell"><small>Industry</small><strong>Healthcare &amp; Fertility</strong></div>
        <div className="meta-cell"><small>Services</small><strong>Information Architecture &amp; Web Development</strong></div>
        <div className="meta-cell"><small>Location</small><strong>Abijo, Lekki-Epe · Lagos</strong></div>
      </div>
    </section>

    <section className="section">
      <div className="two-col">
        <div className="info-card">
          <small>01 / The Challenge</small>
          <h2>Organising multi-specialty clinical pathways with reassurance.</h2>
          <p>Patients searching for specialist care—including IVF/ICSI fertility programs in collaboration with the Houston Fertility Institute, dialysis, obstetrics, or surgery—need calm, unambiguous guidance and direct contact routes rather than dense medical jargon.</p>
        </div>
        <div className="info-card">
          <small>02 / Proposed Solution</small>
          <h2>A calm, accessible patient portal in clinical teal and amber.</h2>
          <p>We built a responsive healthcare website aligned with Griggs Specialist Hospital’s teal and warm amber identity, separating specialty departments, Foreign Transfer Patient pathways, and Lagos consultation access into clear, scannable journeys.</p>
        </div>
      </div>
    </section>

    <section className="section">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px'}}>
        <h2 style={{fontFamily: 'var(--font-sora), sans-serif', fontSize: '30px'}}>Clinical Portal &amp; Responsive Experience</h2>
        <span style={{fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.2px'}}>03 / Desktop Care Directory &amp; Mobile Patient Access</span>
      </div>
      <div className="showcase-grid">
        <div className="device-frame">
          <div className="device-bar">
            <div className="device-dots"><span></span><span></span><span></span></div>
            <span>griggsspecialisthospital.com.ng</span>
            <span style={{color: '#007A78', fontWeight: '600'}}>Desktop Portal</span>
          </div>
          <div style={{padding: '24px 26px', flex: '1', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '20px'}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '14px', flexWrap: 'wrap', gap: '10px'}}>
              <img src="/assets/clients/griggs/griggs_logo_dark.png" alt="Griggs Specialist Hospital" style={{height: '30px', width: 'auto', objectFit: 'contain'}} />
              <div style={{display: 'flex', alignItems: 'center', gap: '12px', fontSize: '11px', color: '#455A64'}}>
                <span>Fertility &amp; IVF</span><span>Specialties</span><span>Patients</span>
                <span style={{background: '#F59D2B', color: '#FFFFFF', fontWeight: '700', padding: '5px 12px', borderRadius: '999px'}}>Consultations</span>
              </div>
            </div>
            <div style={{background: 'linear-gradient(135deg, #007A78 0%, #005B5A 100%)', color: '#FFFFFF', borderRadius: '12px', padding: '22px 24px'}}>
              <div style={{fontSize: '9.5px', letterSpacing: '1.6px', textTransform: 'uppercase', color: '#FCE1BA', marginBottom: '6px'}}>Multi-Specialty Care · Abijo, Lagos</div>
              <div style={{fontFamily: 'var(--font-sora), sans-serif', fontSize: '22px', fontWeight: '700', lineHeight: '1.2', marginBottom: '8px'}}>Compassionate clinical care and dedicated fertility services.</div>
              <p style={{fontSize: '12px', color: '#D5EFEF', maxWidth: '440px'}}>Fertility &amp; IVF in collaboration with the Houston Fertility Institute, alongside nephrology, dialysis, obstetrics, and surgery.</p>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px'}}>
              <div style={{background: '#F7FBFC', border: '1px solid var(--border)', borderRadius: '10px', padding: '12px'}}>
                <div style={{fontSize: '11px', fontWeight: '700', color: '#007A78', marginBottom: '4px'}}>Fertility &amp; IVF</div>
                <div style={{fontSize: '11px', color: '#455A64'}}>IVF/ICSI &amp; Foreign Transfer pathways</div>
              </div>
              <div style={{background: '#F7FBFC', border: '1px solid var(--border)', borderRadius: '10px', padding: '12px'}}>
                <div style={{fontSize: '11px', fontWeight: '700', color: '#007A78', marginBottom: '4px'}}>Dialysis &amp; Renal</div>
                <div style={{fontSize: '11px', color: '#455A64'}}>Dedicated nephrology &amp; dialysis unit</div>
              </div>
              <div style={{background: '#F7FBFC', border: '1px solid var(--border)', borderRadius: '10px', padding: '12px'}}>
                <div style={{fontSize: '11px', fontWeight: '700', color: '#007A78', marginBottom: '4px'}}>Surgery &amp; Care</div>
                <div style={{fontSize: '11px', color: '#455A64'}}>Obstetrics, diagnostics &amp; inpatient care</div>
              </div>
            </div>
          </div>
          <div className="device-caption"><span>Desktop Hospital Website</span><span>griggsspecialisthospital.com.ng</span></div>
        </div>

        <div className="device-frame">
          <div className="device-bar">
            <div className="device-dots"><span></span><span></span></div>
            <span>Mobile Care View</span>
            <span style={{color: '#007A78', fontWeight: '600'}}>390px</span>
          </div>
          <div style={{padding: '18px', flex: '1', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px'}}>
            <div>
              <img src="/assets/clients/griggs/griggs_logo_dark.png" alt="Griggs Specialist Hospital" style={{height: '22px', width: 'auto', marginBottom: '12px', display: 'block'}} />
              <div style={{background: '#EEF7F7', borderRadius: '10px', padding: '14px', marginBottom: '12px'}}>
                <div style={{fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', color: '#007A78', marginBottom: '4px'}}>Quick Access</div>
                <div style={{fontSize: '13px', fontWeight: '700', color: '#0D1A28', marginBottom: '4px'}}>Find a Specialist Unit</div>
                <p style={{fontSize: '11px', color: '#455A64'}}>Direct access to fertility, dialysis, obstetrics, and diagnostics from mobile devices.</p>
              </div>
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
              <div style={{border: '1px solid var(--border)', borderRadius: '8px', padding: '9px 12px', fontSize: '11.5px', fontWeight: '600', color: '#0D1A28', display: 'flex', justifyContent: 'space-between'}}><span>Fertility &amp; IVF Center</span><span style={{color: '#007A78'}}>→</span></div>
              <div style={{border: '1px solid var(--border)', borderRadius: '8px', padding: '9px 12px', fontSize: '11.5px', fontWeight: '600', color: '#0D1A28', display: 'flex', justifyContent: 'space-between'}}><span>Abijo, Lagos Directions</span><span style={{color: '#007A78'}}>→</span></div>
              <div style={{background: '#F59D2B', color: '#FFFFFF', textAlign: 'center', padding: '9px', borderRadius: '999px', fontSize: '11.5px', fontWeight: '700', marginTop: '4px'}}>Request Consultation</div>
            </div>
          </div>
          <div className="device-caption"><span>Mobile Patient Journey</span><span>Responsive</span></div>
        </div>
      </div>
    </section>

    <section className="section" style={{borderBottom: 'none'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px'}}>
        <h2 style={{fontFamily: 'var(--font-sora), sans-serif', fontSize: '30px'}}>Product Experience &amp; Key Features</h2>
        <span style={{fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.2px'}}>04 / End-to-End Execution</span>
      </div>
      <div className="deliv-grid">
        <div className="deliv-item"><strong>01</strong><div><h4>Patient-First Structure</h4><p>Clear navigation separating Fertility & IVF, Dialysis & Nephrology, Surgery, and Diagnostics.</p></div></div><div className="deliv-item"><strong>02</strong><div><h4>Specialist Service Pages</h4><p>Informative clinical overviews explaining procedures, partnerships, and care pathways.</p></div></div><div className="deliv-item"><strong>03</strong><div><h4>Accessible Contact Pathways</h4><p>Direct Lagos hospital address, phone routing, and consultation inquiry access.</p></div></div>
      </div>
      <div className="h-pills">
        <span className="h-pill">Web & Software</span><span className="h-pill">Healthcare Digital Experience</span><span className="h-pill">Responsive Design</span><span className="h-pill">Live Website</span>
      </div>
    </section>
  </div>

  
  <footer className="case-cta-footer">
    <div style={{maxWidth: '680px', margin: '0 auto'}}>
      <h2 style={{fontFamily: 'var(--font-sora), sans-serif', fontSize: '30px', lineHeight: '1.2', marginBottom: '12px', color: '#FAF9F5'}}>Need a credible digital presence for your organization?</h2>
      <p style={{color: '#A7B7B0', fontSize: '15px', marginBottom: '28px'}}>Tell us about your website, portal, or platform goals and let’s map out the build.</p>
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', flexWrap: 'wrap'}}>
        <Link href="/contact?topic=website-development" style={{background: '#FAF9F5', color: '#091A14', padding: '13px 28px', borderRadius: '100px', textDecoration: 'none', fontWeight: '600', fontSize: '13.5px'}}>Start a Project →</Link>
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
