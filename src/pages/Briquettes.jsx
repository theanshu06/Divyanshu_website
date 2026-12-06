import { Link } from 'react-router-dom'
export default function Briquettes() {
  return (
    <main>
      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <h1>Biomass Briquettes</h1>
          <p>Dense fuel logs for sustained, efficient burn</p>
        </div>
      </header>

      {/* Overview Section */}
      <section className="section">
        <div className="container">
          <div className="grid-2 reverse">
            <div className="art-frame">
              <img 
                src="/images/products/briquettes-product.webp"
                alt="Biomass Briquettes"
              />
            </div>
            <div>
              <span className="eyebrow">Premium Briquettes</span>
              <h2>Dense Logs for Sustained Burn</h2>
              <p>Larger cylindrical blocks designed for manually-fed furnaces and boilers. Higher energy density and longer burn time than pellets, ideal for brick kilns and industrial heat applications.</p>
              
              <h4 style={{marginTop: 'var(--sp-6)'}}>Key Benefits</h4>
              <div style={{display: 'grid', gap: 'var(--sp-3)', marginTop: 'var(--sp-4)'}}>
                <div style={{display: 'flex', gap: 'var(--sp-3)'}}>
                  <span style={{fontSize: '1.5rem', flex: 'none'}}>✓</span>
                  <div>
                    <strong>Higher Energy Density</strong>
                    <p style={{fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', margin: '0.3rem 0 0'}}>More energy per kg than pellets</p>
                  </div>
                </div>
                <div style={{display: 'flex', gap: 'var(--sp-3)'}}>
                  <span style={{fontSize: '1.5rem', flex: 'none'}}>✓</span>
                  <div>
                    <strong>Longer Burn Time</strong>
                    <p style={{fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', margin: '0.3rem 0 0'}}>Sustained heat for extended periods</p>
                  </div>
                </div>
                <div style={{display: 'flex', gap: 'var(--sp-3)'}}>
                  <span style={{fontSize: '1.5rem', flex: 'none'}}>✓</span>
                  <div>
                    <strong>Minimal Ash</strong>
                    <p style={{fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', margin: '0.3rem 0 0'}}>Less waste and reduced downtime</p>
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
              <strong>Dimensions</strong>
              <span>40x40x50mm</span>
            </div>
            <div className="spec-item">
              <strong>Weight</strong>
              <span>80-100g per unit</span>
            </div>
            <div className="spec-item">
              <strong>Moisture</strong>
              <span>8-12%</span>
            </div>
            <div className="spec-item">
              <strong>Ash Content</strong>
              <span>&lt;4%</span>
            </div>
            <div className="spec-item">
              <strong>Energy Value</strong>
              <span>18-20 MJ/kg</span>
            </div>
            <div className="spec-item">
              <strong>Bulk Density</strong>
              <span>700-800 kg/m³</span>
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
