import { Link } from 'react-router-dom'
export default function Pellets() {
  return (
    <main>
      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <h1>Biomass Pellets</h1>
          <p>Compact, high-density fuel for automated heating systems</p>
        </div>
      </header>

      {/* Overview Section */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div className="art-frame">
              <img 
                src="/images/products/pellets-product-outdoor.jpg"
                alt="Biomass Pellets"
              />
            </div>
            <div>
              <span className="eyebrow">Premium Pellets</span>
              <h2>Compact Fuel for Automated Feeding</h2>
              <p>Small, dense cylinders that flow easily through hoppers and augers. Ideal for furnaces, boilers and industrial heating systems where consistent sizing is critical.</p>
              
              <h4 style={{marginTop: 'var(--sp-6)'}}>Key Benefits</h4>
              <div style={{display: 'grid', gap: 'var(--sp-3)', marginTop: 'var(--sp-4)'}}>
                <div style={{display: 'flex', gap: 'var(--sp-3)'}}>
                  <span style={{fontSize: '1.5rem', flex: 'none'}}>✓</span>
                  <div>
                    <strong>Uniform Size</strong>
                    <p style={{fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', margin: '0.3rem 0 0'}}>Consistent feeding through automated systems</p>
                  </div>
                </div>
                <div style={{display: 'flex', gap: 'var(--sp-3)'}}>
                  <span style={{fontSize: '1.5rem', flex: 'none'}}>✓</span>
                  <div>
                    <strong>High Density</strong>
                    <p style={{fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', margin: '0.3rem 0 0'}}>More energy per unit volume</p>
                  </div>
                </div>
                <div style={{display: 'flex', gap: 'var(--sp-3)'}}>
                  <span style={{fontSize: '1.5rem', flex: 'none'}}>✓</span>
                  <div>
                    <strong>Low Ash</strong>
                    <p style={{fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', margin: '0.3rem 0 0'}}>Less furnace cleaning required</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="section on-cream">
        <div className="container">
          <div className="section-head center">
            <h2>Technical Specifications</h2>
          </div>

          <div className="spec-list">
            <div className="spec-item">
              <strong>Diameter</strong>
              <span>6-8 mm</span>
            </div>
            <div className="spec-item">
              <strong>Length</strong>
              <span>10-30 mm</span>
            </div>
            <div className="spec-item">
              <strong>Moisture</strong>
              <span>8-12%</span>
            </div>
            <div className="spec-item">
              <strong>Ash Content</strong>
              <span>&lt;5%</span>
            </div>
            <div className="spec-item">
              <strong>Energy Value</strong>
              <span>16-18 MJ/kg</span>
            </div>
            <div className="spec-item">
              <strong>Bulk Density</strong>
              <span>600-700 kg/m³</span>
            </div>
          </div>

          <div style={{marginTop: 'var(--sp-7)', textAlign: 'center'}}>
            <Link to="/contact" className="btn btn-primary">Request a Quote</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
