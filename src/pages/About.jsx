export default function About() {
  return (
    <main>
      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <h1>About Us</h1>
          <p>Our mission to provide clean fuel and support farmers</p>
        </div>
      </header>

      {/* Story Section */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div className="art-frame">
              <img 
                src="/images/hero/harvest-cereals-machines-agriculture-163740.jpeg"
                alt="About Gayatri Green Energy"
              />
            </div>
            <div>
              <span className="eyebrow">Who We Are</span>
              <h2>A cleaner use for what the harvest leaves behind</h2>
              <p style={{marginTop: 'var(--sp-4)', lineHeight: 1.8, color: 'var(--ink-soft)'}}>
                Every season, farms nearby are left with straw, husk and stalks once the grain is taken in. Left in the field, that residue is usually burned — a fast way to clear land that fills the air with smoke.
              </p>
              <p style={{lineHeight: 1.8, color: 'var(--ink-soft)'}}>
                Shree Kuber Gayatri Green Energy Private Limited exists to offer a better option: we buy that residue from farmers and press it into biomass pellets and briquettes that industry can burn instead of coal.
              </p>
              <p style={{lineHeight: 1.8, color: 'var(--ink-soft)'}}>
                Waste in, clean fuel out — it's a simple loop, and we're building our business around doing it well.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section on-cream">
        <div className="container">
          <div className="section-head center">
            <h2>Our Core Values</h2>
          </div>

          <div style={{display: 'grid', gap: 'var(--sp-6)', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))'}}>
            <div className="value-item">
              <span style={{fontSize: '2.5rem', display: 'block'}}>✓</span>
              <h4>Quality</h4>
              <p>Every batch is carefully processed and checked for consistency.</p>
            </div>
            <div className="value-item">
              <span style={{fontSize: '2.5rem', display: 'block'}}>♻️</span>
              <h4>Sustainability</h4>
              <p>We help reduce agricultural waste and pollution.</p>
            </div>
            <div className="value-item">
              <span style={{fontSize: '2.5rem', display: 'block'}}>🤝</span>
              <h4>Fairness</h4>
              <p>We pay farmers fair prices for their crop residue.</p>
            </div>
            <div className="value-item">
              <span style={{fontSize: '2.5rem', display: 'block'}}>🔥</span>
              <h4>Reliability</h4>
              <p>Our fuel burns consistently and efficiently.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section on-barn">
        <div className="container">
          <div className="stats-strip stats-strip-3" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))'}}>
            <div className="stat">
              <strong>100T</strong>
              <span>Daily Production Capacity</span>
            </div>
            <div className="stat">
              <strong>500+</strong>
              <span>Farmer Partnerships</span>
            </div>
            <div className="stat">
              <strong>4500+</strong>
              <span>Clients Across Industries</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
