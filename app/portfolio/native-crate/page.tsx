import type { Metadata } from "next";
import Link from "next/link";
import { Caveat } from "next/font/google";
import "./case-study.css";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: 'Native Crate | Brand Identity & Strategy',
  description: 'Case study: Spice-export brand identity, botanical emblem, colour system, and packaging applications crafted for Native Crate.',
  alternates: {
    canonical: "/portfolio/native-crate",
  },
  openGraph: {
    title: 'Native Crate | Brand Identity & Strategy | A+ Digital Solutions',
    description: 'Case study: Spice-export brand identity, botanical emblem, colour system, and packaging applications crafted for Native Crate.',
    url: "/portfolio/native-crate",
  },
};

export default function PortfolioCaseStudyPage() {
  return (
    <div className={`portfolio-native-crate ${caveat.variable}`}>


  <header className="studio-topbar">
    <Link href="/case-studies">
      <svg viewBox="0 0 100 84" style={{height: '20px', width: 'auto', display: 'block'}} aria-hidden="true">
        <path d="M 10 76 L 42 8 L 74 76" fill="none" stroke="#FAF9F5" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="24" y1="48" x2="92" y2="48" stroke="#FAF9F5" strokeWidth="3.8" strokeLinecap="round"/>
        <line x1="78" y1="34" x2="78" y2="62" stroke="#FAF9F5" strokeWidth="3.8" strokeLinecap="round"/>
      </svg>
      <span>← Back to Selected Work</span>
    </Link>
    <div className="topbar-right">
      <span className="studio-badge">Brand Identity &amp; Strategy · Spice Export</span>
      <Link href="/" style={{fontSize: '12.5px', color: '#C2CFC9'}}>Home</Link>
    </div>
  </header>

  <main className="container">
    
    <section className="case-hero">
      <div className="case-kicker">Brand Identity &amp; Strategy · Packaging Design</div>
      <div className="case-hero-grid">
        <div>
          <h1>Native Crate</h1>
          <div className="case-tagline">from soil to spice</div>
          <p className="case-summary">
            An export-facing consumer and B2B brand identity system crafted for Native Crate, a spice export brand connecting authentic agricultural origin with international retail shelves and wholesale buyers.
          </p>
          <div className="hero-actions">
            <a href="#brand-system" className="btn-primary-case">Explore the Brand System ↓</a>
            <Link href="/contact?topic=brand-graphic-design" className="btn-secondary-case">Start a Brand Project →</Link>
          </div>
        </div>
        <div className="meta-table">
          <div className="meta-row"><span>Client</span><strong>Native Crate</strong></div>
          <div className="meta-row"><span>Industry</span><strong>Agro &amp; Spice Export (Consumer &amp; B2B)</strong></div>
          <div className="meta-row"><span>Services</span><strong>Brand Strategy, Visual Identity &amp; Spice Packaging</strong></div>
          <div className="meta-row"><span>Tagline</span><strong>“From soil to spice.”</strong></div>
        </div>
      </div>
    </section>

    
    <section className="section">
      <div className="sec-head">
        <h2>Challenge &amp; Brand Strategy</h2>
        <span>Positioning · Export Readiness</span>
      </div>
      <div className="narrative-grid">
        <div className="narrative-block">
          <small>01 / The Challenge</small>
          <h3>Bridging Local Origin and Global Shelf Credibility</h3>
          <p>
            Agricultural and spice exporters often struggle to move beyond generic commodity packaging. Native Crate needed a cohesive brand identity that communicates authentic farm origin while earning immediate trust with both global retail shoppers and international B2B distributors.
          </p>
        </div>
        <div className="narrative-block">
          <small>02 / Strategy &amp; Creative Direction</small>
          <h3>Warm, Traceable, and Export-Ready</h3>
          <p>
            The creative direction anchors Native Crate around agricultural honesty: a circular farm-and-leaf emblem paired with open uppercase typography, a human handwritten tagline, fresh botanical green accents, and tactile kraft spice packaging with transparent product windows.
          </p>
        </div>
      </div>

      <div className="pillars-strip" aria-label="Native Crate core brand pillars">
        <div className="pillar-pill"><small>Pillar 01</small><strong>Authentic Origin</strong></div>
        <div className="pillar-pill"><small>Pillar 02</small><strong>Global Reach</strong></div>
        <div className="pillar-pill"><small>Pillar 03</small><strong>Quality &amp; Traceability</strong></div>
        <div className="pillar-pill"><small>Pillar 04</small><strong>Warm, Trustworthy Tone</strong></div>
      </div>
    </section>

    
    <section className="section" id="brand-system">
      <div className="sec-head">
        <h2>Visual Identity &amp; Design System</h2>
        <span>Logo Variations · Colour Palette · Typography</span>
      </div>

      <div className="logo-grid" style={{marginBottom: '30px'}}>
        <div className="logo-panel soft-cream">
          <img src="/assets/clients/native_crate/9.png" alt="Native Crate Primary Lockup with white farm linework emblem" />
          <div className="panel-caption">01 / Primary Lockup · White Linework Emblem on Warm Cream</div>
        </div>
        <div className="logo-panel soft-cream">
          <img src="/assets/clients/native_crate/8.png" alt="Native Crate Secondary Lockup with sky-blue farm linework" />
          <div className="panel-caption">02 / Secondary Accent Lockup · Sky-Blue Farm Linework</div>
        </div>
      </div>

      <div className="swatches-4">
        <div className="swatch">
          <div className="swatch-color" style={{background: '#39B54A'}}></div>
          <div className="swatch-info"><strong>Leaf Green</strong><code>#39B54A</code></div>
        </div>
        <div className="swatch">
          <div className="swatch-color" style={{background: '#F6F0E9'}}></div>
          <div className="swatch-info"><strong>Warm Cream</strong><code>#F6F0E9</code></div>
        </div>
        <div className="swatch">
          <div className="swatch-color" style={{background: '#38B6FF'}}></div>
          <div className="swatch-info"><strong>Sky Blue</strong><code>#38B6FF</code></div>
        </div>
        <div className="swatch">
          <div className="swatch-color" style={{background: '#D46842'}}></div>
          <div className="swatch-info"><strong>Spice Terracotta</strong><code>#D46842</code></div>
        </div>
      </div>

      <div className="type-pair">
        <div className="type-box">
          <div style={{fontSize: '10.5px', fontWeight: '700', letterSpacing: '1.8px', textTransform: 'uppercase', color: 'var(--nc-green-deep)', marginBottom: '10px'}}>Primary Wordmark · Clean Geometric Sans</div>
          <div style={{fontFamily: 'var(--font-montserrat), sans-serif', fontSize: '32px', fontWeight: '400', letterSpacing: '0.14em', color: 'var(--nc-ink)', marginBottom: '8px'}}>NATIVE CRATE</div>
          <p style={{fontSize: '13.5px', color: 'var(--nc-muted)'}}>Tracked uppercase geometric letterforms establish international retail legibility across export pouches, cartons, and B2B decks.</p>
        </div>
        <div className="type-box">
          <div style={{fontSize: '10.5px', fontWeight: '700', letterSpacing: '1.8px', textTransform: 'uppercase', color: 'var(--nc-terracotta)', marginBottom: '10px'}}>Tagline Script · Human Origin Accent</div>
          <div style={{fontFamily: 'var(--font-caveat), cursive', fontSize: '40px', color: 'var(--nc-ink)', lineHeight: '1.1', marginBottom: '8px'}}>from soil to spice</div>
          <p style={{fontSize: '13.5px', color: 'var(--nc-muted)'}}>An approachable handwritten script softens the structured wordmark, reinforcing farm-level craft and honest sourcing.</p>
        </div>
      </div>

      <div className="taglines-row" aria-label="Approved tagline pairings">
        <div className="tagline-tile">
          <small>Primary Tagline</small>
          <strong>“From Soil to Spice.”</strong>
        </div>
        <div className="tagline-tile">
          <small>Export Positioning</small>
          <strong>“Homegrown. World-Ready.”</strong>
        </div>
        <div className="tagline-tile">
          <small>Consumer Messaging</small>
          <strong>“Native Flavour. Global Table.”</strong>
        </div>
      </div>
    </section>

    
    <section className="section" style={{borderBottom: 'none'}}>
      <div className="sec-head">
        <h2>Spice Packaging &amp; Brand Applications</h2>
        <span>Kraft Export Pouches · Retail Glass Jars · Export Labels &amp; Collateral</span>
      </div>

      <div className="packaging-showcase-grid">
        <article className="pouch-feature-card">
          <div className="pouch-stage">
            <img src="/assets/clients/native_crate/pouch_chili_approved.png" alt="Native Crate Dried Chili Pepper 200g kraft spice export pouch with approved Native Crate logo" />
          </div>
          <div className="pouch-body">
            <small>Stand-Up Kraft Pouch · Net Wt. 200g</small>
            <h3>Dried Chili Pepper</h3>
            <p>Two-part matte warm-cream label pairing the approved Native Crate logo and Spice Terracotta (#D46842) product hierarchy with a clear front window displaying whole sun-dried chili pods.</p>
          </div>
        </article>

        <article className="pouch-feature-card">
          <div className="pouch-stage">
            <img src="/assets/clients/native_crate/pouch_hibiscus_approved.png" alt="Native Crate Hibiscus Zobo Leaves 230g kraft export pouch with approved Native Crate logo" />
          </div>
          <div className="pouch-body">
            <small>Stand-Up Kraft Pouch · Net Wt. 230g</small>
            <h3>Hibiscus (Zobo Leaves)</h3>
            <p>Consistent label grid accented in Leaf Green (#39B54A) for effortless SKU expansion across dried botanicals and whole spices while preserving instant shelf recognition.</p>
          </div>
        </article>
      </div>

      <div className="jars-feature-banner">
        <img src="/assets/clients/native_crate/jars_turmeric_ginger_approved.jpg" alt="Native Crate Ground Turmeric and Ground Ginger 120g retail glass spice jars with bamboo lids and approved Native Crate logo" />
        <div className="jars-feature-copy">
          <small>Retail Glass Jar Line · Net Wt. 120g</small>
          <h3>Ground Turmeric &amp; Ground Ginger</h3>
          <p>Extending the identity into international grocery and specialty retail shelves with cylindrical glass jars, natural bamboo lids, and matte warm-cream wrap labels carrying the exact approved Native Crate mark.</p>
          <div className="sku-chip-row">
            <span className="sku-chip">Ground Turmeric · 120g</span>
            <span className="sku-chip">Ground Ginger · 120g</span>
            <span className="sku-chip">Export Retail Format</span>
          </div>
        </div>
      </div>

      <div className="extended-apps-grid">
        <article className="app-mockup-card">
          <div className="app-mockup-stage">
            <div className="export-label-sheet">
              <div style={{height: '6px', background: '#38B6FF'}}></div>
              <div style={{padding: '16px 18px 14px'}}>
                <img src="/assets/clients/native_crate/native_crate_logo_transparent.png" alt="Approved Native Crate logo on Whole Cloves export label" style={{height: '66px', width: 'auto', display: 'block', margin: '0 auto 10px'}} />
                <div style={{width: '38px', height: '2px', background: '#D46842', margin: '0 auto 9px'}}></div>
                <div style={{fontFamily: 'var(--font-montserrat), sans-serif', fontSize: '13px', fontWeight: '700', letterSpacing: '1.4px', color: '#1B1E1B'}}>WHOLE CLOVES</div>
                <div style={{fontSize: '9.5px', letterSpacing: '1.1px', color: '#585D56', marginTop: '3px'}}>AROMATIC WHOLE SPICE · 100G</div>
              </div>
              <div style={{background: '#EFE7DB', padding: '6px 12px', fontSize: '8.5px', fontWeight: '600', letterSpacing: '1.2px', color: '#245B31', textTransform: 'uppercase'}}>Native Flavour. Global Table.</div>
            </div>
          </div>
          <div className="app-mockup-body">
            <small>SKU Label Architecture</small>
            <h4>Additional Spice Varieties</h4>
            <p>Modular label templates scale across Whole Cloves, Black Peppercorns, and Ground Cinnamon using colour-coded accent rules.</p>
          </div>
        </article>

        <article className="app-mockup-card">
          <div className="app-mockup-stage">
            <div className="export-carton-box">
              <div className="export-carton-sticker">
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', borderBottom: '1px solid #DFD5C7', paddingBottom: '10px', marginBottom: '10px'}}>
                  <img src="/assets/clients/native_crate/native_crate_logo_transparent.png" alt="Approved Native Crate logo on B2B export carton shipping label" style={{height: '44px', width: 'auto', display: 'block'}} />
                  <span style={{fontSize: '8.5px', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', background: '#39B54A', color: '#FFFFFF', padding: '3px 7px', borderRadius: '4px'}}>Export Case</span>
                </div>
                <div style={{fontSize: '11px', fontWeight: '700', letterSpacing: '0.8px', color: '#1B1E1B', marginBottom: '4px'}}>DRIED SPICE ASSORTMENT · 12 × 200G</div>
                <div style={{fontSize: '9.5px', color: '#585D56', lineHeight: '1.45'}}>Origin: Traceable Farm Harvest<br />Handling: Store Cool &amp; Dry · Batch NC-042</div>
              </div>
            </div>
          </div>
          <div className="app-mockup-body">
            <small>Wholesale B2B Logistics</small>
            <h4>Export Carton Label</h4>
            <p>High-legibility corrugated case sticker built for freight handlers, customs documentation, and international wholesale distributors.</p>
          </div>
        </article>

        <article className="app-mockup-card">
          <div className="app-mockup-stage">
            <div className="trade-card-mock">
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px'}}>
                <img src="/assets/clients/native_crate/native_crate_logo_transparent.png" alt="Approved Native Crate logo on trade stationery card" style={{height: '54px', width: 'auto', display: 'block'}} />
                <span style={{width: '10px', height: '10px', borderRadius: '50%', background: '#39B54A', display: 'inline-block', marginTop: '4px'}}></span>
              </div>
              <div style={{borderTop: '1px solid #DFD5C7', paddingTop: '10px'}}>
                <div style={{fontSize: '10px', fontWeight: '700', letterSpacing: '1.4px', textTransform: 'uppercase', color: '#245B31', marginBottom: '3px'}}>Homegrown. World-Ready.</div>
                <div style={{fontSize: '10.5px', color: '#585D56'}}>Agro &amp; Spice Export · Retail &amp; B2B Supply</div>
              </div>
            </div>
          </div>
          <div className="app-mockup-body">
            <small>Brand Collateral</small>
            <h4>Trade &amp; Buyer Stationery</h4>
            <p>Warm cream stationery and trade-show cards carry the approved mark into buyer meetings, export expos, and wholesale kits.</p>
          </div>
        </article>
      </div>

      <div className="collateral-banner">
        <img src="/assets/clients/native_crate/1.png" alt="Native Crate brand direction cover combining the twin-leaf symbol, wordmark, and agricultural origin photography" />
        <div className="collateral-banner-copy">
          <small>Brand Presentation &amp; Origin Framing</small>
          <h3>Agricultural Heritage Meets Export Clarity</h3>
          <p>Pairing fresh agricultural photography with warm cream breathing room and the approved identity gives Native Crate a clean visual system across pitch decks, B2B export introductions, and retail storytelling.</p>
        </div>
      </div>
    </section>
  </main>

  
  <footer className="case-cta-footer">
    <div style={{maxWidth: '680px', margin: '0 auto'}}>
      <h2 style={{fontFamily: 'var(--font-sora), sans-serif', fontSize: 'clamp(24px, 3vw, 30px)', lineHeight: '1.2', marginBottom: '12px', color: '#FAF9F5'}}>Building a brand or packaging system?</h2>
      <p style={{color: '#A7B7B0', fontSize: '15px', marginBottom: '24px'}}>Tell us about your product and positioning goals. We will help shape an identity built to travel.</p>
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '14px', flexWrap: 'wrap'}}>
        <Link href="/contact?topic=brand-graphic-design" style={{background: '#FAF9F5', color: '#091A14', padding: '13px 28px', borderRadius: '100px', textDecoration: 'none', fontWeight: '600', fontSize: '13.5px'}}>Start a Project →</Link>
        <a href="mailto:Aplusdigitalsolutions.tech@gmail.com" style={{color: '#FAF9F5', border: '1px solid rgba(250,249,245,0.35)', padding: '12px 24px', borderRadius: '100px', textDecoration: 'none', fontWeight: '500', fontSize: '13.5px'}}>Email Us</a>
      </div>
      <div style={{marginTop: '26px', display: 'flex', justifyContent: 'center', gap: '22px', flexWrap: 'wrap'}}>
        <Link href="/case-studies" style={{color: '#9BB0A8', fontSize: '13px', textDecoration: 'none', borderBottom: '1px solid rgba(155,176,168,0.4)', paddingBottom: '2px'}}>← Back to Selected Work</Link>
        <Link href="/" style={{color: '#7C8A84', fontSize: '13px', textDecoration: 'none', borderBottom: '1px solid rgba(124,138,132,0.4)', paddingBottom: '2px'}}>Home</Link>
      </div>
    </div>
  </footer>


    </div>
  );
}
