import { useState } from 'react'
import './index.css'

const navItems = ['Phone', 'Audio', 'Tablet', 'Accessories']
const colors = [
  { name: 'Infinite Black', value: '#151515', className: 'black' },
  { name: 'Sand Storm', value: '#c7bdaa', className: 'sand' },
  { name: 'Misty White', value: '#e7e4de', className: 'white' },
]

function ProductVisual({ color }) {
  return (
    <div className={`product-stage ${color}`} aria-label="OnePlus 15 phone product render">
      <div className="ambient-ring ring-one" />
      <div className="ambient-ring ring-two" />
      <div className="phone-shadow" />
      <div className="phone">
        <div className="phone-frame">
          <div className="camera-island">
            <div className="lens lens-large" />
            <div className="lens lens-small" />
            <div className="lens lens-small lower" />
            <span className="camera-mark">H</span>
          </div>
          <div className="phone-highlight" />
        </div>
      </div>
      <div className="phone-glow" />
    </div>
  )
}

function App() {
  const [activeColor, setActiveColor] = useState(colors[0])
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="site-shell">
      <div className="promo-bar">
        <span>OnePlus 15</span>
        <span className="promo-copy">The next chapter in speed. Pre-booking opens soon.</span>
        <button onClick={() => scrollTo('prebook')} className="promo-link">Notify me <span>↗</span></button>
      </div>

      <header className="site-header">
        <button className="logo" onClick={() => scrollTo('top')} aria-label="OnePlus home">
          <span className="logo-symbol">＋</span><span>ONEPLUS</span>
        </button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
          {navItems.map((item) => <button key={item} onClick={() => scrollTo(item === 'Phone' ? 'top' : 'details')}>{item}</button>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Search">⌕</button>
          <button className="icon-button" aria-label="Shopping bag">▢</button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? '×' : '☰'}</button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">Never Settle</p>
            <h1>OnePlus <em>15</em></h1>
            <p className="hero-tagline">Fast. Fluid. Fearless.</p>
            <p className="hero-description">A phone that makes every moment feel effortless. Designed to move at the speed of your imagination.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => scrollTo('details')}>Explore OnePlus 15 <span>→</span></button>
              <button className="text-button" onClick={() => scrollTo('prebook')}>Get early access <span>↗</span></button>
            </div>
            <div className="hero-meta"><span>01</span><span className="meta-line" /><span>Discover the new standard</span></div>
          </div>
          <ProductVisual color={activeColor.className} />
          <div className="hero-side-label">ONEPLUS / 2025 <span>•</span> FLAGSHIP</div>
        </section>

        <section className="statement-section" id="details">
          <div className="section-kicker"><span>01 / Design</span><span>Built for the bold</span></div>
          <div className="statement-grid">
            <h2>Power that<br /><span>feels invisible.</span></h2>
            <div className="statement-body"><p>Every curve, every click, every pixel has been considered. OnePlus 15 turns raw power into a beautifully simple experience.</p><button className="circle-arrow" onClick={() => scrollTo('performance')} aria-label="See performance features">↓</button></div>
          </div>
          <div className="design-strip"><span className="strip-number">15</span><span>Precision engineered<br />for the everyday extraordinary.</span><span className="strip-line" /><span>01—04</span></div>
        </section>

        <section className="performance-section" id="performance">
          <div className="performance-copy"><div className="section-kicker light"><span>02 / Performance</span><span>More of everything</span></div><h2>Made to<br /><span>keep up.</span></h2><p>From first light to last call, OnePlus 15 brings all-day energy and uncompromising performance to your pocket.</p><button className="button button-light" onClick={() => scrollTo('prebook')}>I want one <span>→</span></button></div>
          <div className="stats-panel"><div className="stat"><strong>120</strong><span>Hz<br />Fluid Display</span></div><div className="stat"><strong>100W</strong><span>SUPERVOOC<br />Fast Charging</span></div><div className="stat"><strong>5,500</strong><span>mAh<br />Battery</span></div><div className="stat"><strong>4nm</strong><span>Flagship<br />Processor</span></div></div>
        </section>

        <section className="camera-section">
          <div className="camera-image"><div className="camera-orbit" /><div className="camera-disc"><span>H</span></div><div className="camera-caption">TRIPLE<br />CAMERA<br />SYSTEM</div></div>
          <div className="camera-copy"><div className="section-kicker"><span>03 / Camera</span><span>Find your light</span></div><h2>See it.<br /><span>Feel it.</span></h2><p>Capture the mood, not just the moment. A pro-grade camera system brings depth and detail to every frame.</p><div className="feature-list"><div><span>01</span><b>Pro clarity</b><small>Details that hold up close.</small></div><div><span>02</span><b>Night vision</b><small>More color after dark.</small></div></div></div>
        </section>

        <section className="prebook-section" id="prebook">
          <p className="eyebrow">The wait is almost over</p><h2>Stay in the loop.</h2><p>Be the first to know when OnePlus 15 is available.</p><div className="signup"><input type="email" placeholder="Your email address" aria-label="Your email address" /><button className="button button-primary">Notify me <span>→</span></button></div><div className="color-picker"><span>Choose your finish</span>{colors.map((color) => <button key={color.name} className={`swatch ${color.className} ${activeColor.name === color.name ? 'selected' : ''}`} onClick={() => setActiveColor(color)} aria-label={color.name} />)}<b>{activeColor.name}</b></div></section>
      </main>

      <footer className="site-footer"><div className="footer-brand"><span className="logo-symbol">＋</span><span>ONEPLUS</span></div><p>Never Settle.</p><div className="footer-links"><span>© 2025 OnePlus</span><a href="#top">Privacy</a><a href="#top">Terms</a><a href="#top">Instagram ↗</a></div></footer>
    </div>
  )
}

export default App
