import { Link as RouterLink } from 'react-router-dom'

export default function Products() {
  return (
    <main>
      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <h1>Our Products</h1>
          <p>Clean biomass fuel solutions for every application</p>
        </div>
      </header>

      {/* Products Overview */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow" style={{justifyContent: 'center'}}>What We Make</span>
            <h2>Two Fuels, One Purpose</h2>
            <p>Both begin as leftover crop residue. Both end up burning cleaner, longer and cheaper than the fuel they replace.</p>
          </div>

          <div className="product-grid">
            {/* Pellets */}
            <div className="product-card">
              <div className="art-frame" style={{marginBottom: 'var(--sp-5)'}}>
                <img 
                  src="/images/products/pellets-product-outdoor.jpg"
                  alt="Biomass Pellets"
                />
              </div>
              <span className="eyebrow" style={{color: 'var(--wheat-deep)'}}>Biomass Pellets</span>
              <h3>Compact fuel for automated feeding</h3>
              <p>Small, dense cylinders that flow easily through hoppers and augers — ideal where a furnace or boiler is fed automatically and consistent sizing matters.</p>
              <RouterLink to="/pellets" className="btn btn-primary" style={{marginTop: 'var(--sp-5)'}}>View Specifications</RouterLink>
            </div>

            {/* Briquettes */}
            <div className="product-card">
              <div className="art-frame" style={{marginBottom: 'var(--sp-5)'}}>
                <img 
                  src="/images/products/briquettes-product.webp"
                  alt="Biomass Briquettes"
                />
              </div>
              <span className="eyebrow" style={{color: 'var(--rust-deep)'}}>Biomass Briquettes</span>
              <h3>Dense logs for sustained burn</h3>
              <p>Larger cylindrical blocks suited to manually-fed furnaces, brick kilns and boilers that need sustained heat over a long burn cycle.</p>
              <RouterLink to="/briquettes" className="btn btn-primary" style={{marginTop: 'var(--sp-5)'}}>View Specifications</RouterLink>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="section on-cream">
        <div className="container">
          <div className="section-head center">
            <h2>Industries That Use Biomass</h2>
          </div>

          <div style={{display: 'grid', gap: 'var(--sp-5)', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))'}}>
            {[
              { name: 'Brick Kilns', icon: '🏗️', img: 'industry-brick-kilns.jpg' },
              { name: 'Chemical & Pharma', icon: '🧪', img: 'industry-chemical-pharma.jpg' },
              { name: 'Textile & Dyeing', icon: '🧵', img: 'industry-textile-dyeing.webp' },
              { name: 'Tea Estates', icon: '🍵', img: 'industry-tea-estates.jpg' },
              { name: 'Food Processing', icon: '🍞', img: 'industry-food-processing.jpg' },
              { name: 'Boilers & Furnaces', icon: '🔥', img: 'industry-boilers-furnaces.jpg' },
              { name: 'Residential Heating', icon: '🏠', img: 'industry-residential-heating.jpg' },
              { name: 'Steam & Power Plants', icon: '⚡', img: 'industry-power-plants.jpg' },
            ].map((industry, index) => (
              <div key={index} style={{
                overflow: 'hidden',
                borderRadius: '12px',
                position: 'relative',
                height: '180px',
              }} className="industry-cell">
                <img 
                  src={`/images/industries/${industry.img}`}
                  alt={industry.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(0, 0, 0, 0.5)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: 'var(--sp-4)',
                  color: 'white',
                }}>
                  <p style={{fontWeight: 600, margin: 0, fontSize: '0.95rem'}}>{industry.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
