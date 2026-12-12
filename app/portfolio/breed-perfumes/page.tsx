import type { Metadata } from "next";
import Link from "next/link";
import "./case-study.css";

export const metadata: Metadata = {
  title: 'Breed Perfumes | Case Study',
  description: 'Case study: Direct-to-consumer fragrance e-commerce flagship designed and built for Nigerian perfume house Breed Perfumes (Breed Perfume Limited).',
  alternates: {
    canonical: "/portfolio/breed-perfumes",
  },
  openGraph: {
    title: 'Breed Perfumes | Case Study | A+ Digital Solutions',
    description: 'Case study: Direct-to-consumer fragrance e-commerce flagship designed and built for Nigerian perfume house Breed Perfumes (Breed Perfume Limited).',
    url: "/portfolio/breed-perfumes",
  },
};

export default function PortfolioCaseStudyPage() {
  return (
    <div className="portfolio-breed-perfumes">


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
    <span style={{fontSize: '11px', letterSpacing: '1.4px', textTransform: 'uppercase', color: '#9FB0A8'}}>E-commerce · Web &amp; Software</span>
  </div>

  <div className="container">
    <section className="hero-band">
      <div className="hero-grid">
        <div>
          <div className="kicker-row">
            <span className="kicker">E-commerce · Web &amp; Software</span>
            <span className="status-tag">Live Website</span>
          </div>
          <h1>Breed Perfumes</h1>
          <p className="hero-sub">Direct-to-consumer e-commerce flagship built for Nigerian fragrance brand Breed Perfumes—bringing its signature 50ml and 100ml Eau de Parfum line, scent notes, and order tracking online beyond its Lagos boutique.</p>
          <div className="hero-actions">
            <a href="https://breedperfumes.com/" target="_blank" rel="noopener" className="btn-brand">Visit Live Website ↗</a>
            <Link href="/contact?topic=website-development" className="btn-outline">Build Something Similar →</Link>
          </div>
        </div>

        <div className="brand-logo-stage">
          <img src="/assets/clients/breed/breed_logo.png" alt="Breed Perfume Limited Official Logo" style={{maxWidth: '240px', maxHeight: '105px', objectFit: 'contain', filter: 'brightness(0) invert(1)', marginBottom: '14px'}} />
          <div style={{width: '48px', height: '1px', background: '#D4B483', margin: '0 auto 10px'}}></div>
          <div style={{fontSize: '10px', letterSpacing: '2.6px', textTransform: 'uppercase', color: '#D4B483'}}>Signature Fragrance House</div>
        </div>
      </div>

      <div className="meta-strip">
        <div className="meta-cell"><small>Client</small><strong>Breed Perfume Limited</strong></div>
        <div className="meta-cell"><small>Industry</small><strong>Nigerian Fragrance House</strong></div>
        <div className="meta-cell"><small>Services</small><strong>Brand Flagship &amp; E-Commerce Engineering</strong></div>
        <div className="meta-cell"><small>Status</small><strong>Live Storefront</strong></div>
      </div>
    </section>

    <section className="section">
      <div className="two-col">
        <div className="info-card">
          <small>01 / The Challenge</small>
          <h2>Bringing a Nigerian fragrance house’s own signature line online.</h2>
          <p>Breed Perfumes is an independent Nigerian fragrance brand crafting its own signature collection of long-lasting scents—spanning fresh aromatics, warm ambers, leathers, and deep ouds. Previously, customers had to visit the boutique at Classic Mall in Ojo, Lagos or enquire manually to explore available bottles, compare scent profiles, and place orders.</p>
        </div>
        <div className="info-card">
          <small>02 / Proposed Solution</small>
          <h2>A flagship storefront designed for scent discovery and direct ordering.</h2>
          <p>We designed and engineered a cohesive digital flagship around Breed’s “Define Your Signature” ethos—organizing Best Sellers, New Arrivals, and the full house catalog with clear 50ml and 100ml Naira (₦) pricing, Top/Heart/Base note breakdowns, live search, wishlists, order tracking, and mobile checkout.</p>
        </div>
      </div>
    </section>

    <section className="section">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px'}}>
        <h2 style={{fontFamily: 'var(--font-sora), sans-serif', fontSize: '30px'}}>Storefront &amp; Mobile Experience</h2>
        <span style={{fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.2px'}}>03 / Desktop Merchandising &amp; Mobile Product View</span>
      </div>
      <div className="showcase-grid">
        <div className="device-frame">
          <div className="device-bar">
            <div className="device-dots"><span></span><span></span><span></span></div>
            <span>breedperfumes.com</span>
            <span style={{color: '#D4B483'}}>Desktop Storefront</span>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', background: '#14100E', flex: '1'}}>
            <div style={{padding: '28px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
              <div>
                <img src="/assets/clients/breed/breed_logo.png" alt="Breed Perfumes mark" style={{height: '28px', width: 'auto', filter: 'brightness(0) invert(1)', marginBottom: '18px', display: 'block'}} />
                <div style={{fontSize: '9.5px', letterSpacing: '2px', textTransform: 'uppercase', color: '#D4B483', marginBottom: '8px'}}>Nigerian Fragrance House</div>
                <div style={{fontFamily: 'var(--font-playfair), serif', fontSize: '28px', lineHeight: '1.15', color: '#FAF6F0', marginBottom: '12px'}}>Define your Signature. Leave an Impression.</div>
                <p style={{fontSize: '12.5px', color: '#BFAEA0', lineHeight: '1.6', marginBottom: '18px'}}>Browse Breed’s own signature scents—from My Man and Rich Leather to Deep Reflection and Evoque Gold—with transparent Naira pricing and scent note guides.</p>
              </div>
              <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <span style={{background: '#D4B483', color: '#14100E', fontSize: '11px', fontWeight: '700', padding: '7px 14px', borderRadius: '999px'}}>Shop Collection</span>
                <span style={{border: '1px solid #332924', color: '#FAF6F0', fontSize: '11px', padding: '7px 14px', borderRadius: '999px'}}>Track Order</span>
              </div>
            </div>
            <div style={{position: 'relative', minHeight: '290px', overflow: 'hidden', borderLeft: '1px solid var(--border)'}}>
              <img src="/assets/clients/breed/breed_perfume_bottle.jpg" alt="Breed Perfumes fragrance bottle photography" style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
            </div>
          </div>
          <div className="device-caption"><span>Desktop Storefront Showcase</span><span>breedperfumes.com</span></div>
        </div>

        <div className="device-frame">
          <div className="device-bar">
            <div className="device-dots"><span></span><span></span></div>
            <span>Mobile Shop</span>
            <span style={{color: '#D4B483'}}>390px</span>
          </div>
          <div style={{background: '#14100E', flex: '1', display: 'flex', flexDirection: 'column'}}>
            <div style={{height: '175px', overflow: 'hidden', position: 'relative', borderBottom: '1px solid var(--border)'}}>
              <img src="/assets/clients/breed/breed_perfume_bottle.jpg" alt="Breed Perfumes mobile product presentation" style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
            </div>
            <div style={{padding: '18px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: '1', gap: '12px'}}>
              <div>
                <div style={{fontSize: '9px', letterSpacing: '1.8px', textTransform: 'uppercase', color: '#D4B483', marginBottom: '4px'}}>Signature Scents</div>
                <div style={{fontFamily: 'var(--font-playfair), serif', fontSize: '20px', color: '#FAF6F0', marginBottom: '6px'}}>My Man · Rich Leather · Evoque</div>
                <p style={{fontSize: '11.5px', color: '#BFAEA0', lineHeight: '1.5'}}>Compare Top, Heart, and Base notes, switch between 50ml and 100ml bottles (₦20,000–₦45,000), and order directly on mobile.</p>
              </div>
              <div style={{background: '#D4B483', color: '#14100E', textAlign: 'center', padding: '9px', borderRadius: '999px', fontSize: '11.5px', fontWeight: '700'}}>Explore Collection</div>
            </div>
          </div>
          <div className="device-caption"><span>Mobile Shopping Flow</span><span>Responsive</span></div>
        </div>
      </div>
    </section>

    <section className="section" style={{borderBottom: 'none'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px'}}>
        <h2 style={{fontFamily: 'var(--font-sora), sans-serif', fontSize: '30px'}}>Product Experience &amp; Key Features</h2>
        <span style={{fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.2px'}}>04 / End-to-End Execution</span>
      </div>
      <div className="deliv-grid">
        <div className="deliv-item"><strong>01</strong><div><h4>House Collection Merchandising</h4><p>Organized browsing across Best Sellers, New Arrivals, and signature house scents with 50ml and 100ml Naira sizing.</p></div></div><div className="deliv-item"><strong>02</strong><div><h4>Scent Notes &amp; Discovery UX</h4><p>Product pages highlighting scent families and Top, Heart, and Base notes alongside live search and wishlists.</p></div></div><div className="deliv-item"><strong>03</strong><div><h4>Checkout &amp; Order Tracking</h4><p>Responsive cart and checkout paired with self-service order tracking, account history, and direct Lagos boutique contact.</p></div></div>
      </div>
      <div className="h-pills">
        <span className="h-pill">Web & Software</span><span className="h-pill">Fragrance Brand Flagship</span><span className="h-pill">Mobile Shopping UX</span><span className="h-pill">Live Store</span>
      </div>
    </section>
  </div>

  
  <footer className="case-cta-footer">
    <div style={{maxWidth: '680px', margin: '0 auto'}}>
      <h2 style={{fontFamily: 'var(--font-sora), sans-serif', fontSize: '30px', lineHeight: '1.2', marginBottom: '12px', color: '#FAF9F5'}}>Launching an e-commerce store or product brand?</h2>
      <p style={{color: '#A7B7B0', fontSize: '15px', marginBottom: '28px'}}>Tell us about your website, store, or product goals and let’s map out the build.</p>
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
