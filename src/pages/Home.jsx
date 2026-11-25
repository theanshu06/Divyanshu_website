export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="scene-overlay"></div>
        <div className="hero-scene">
          <img 
            src="/images/hero/ear-cereals-infructescence-staple-food-162769.jpeg" 
            alt="Green Energy" 
            className="is-active"
          />
        </div>
        <div className="container">
          <div className="hero-copy">
            <span className="eyebrow">BIOMASS PELLETS & BRIQUETTES</span>
            <h1>
              Fuelling Industry.<br />
              <em>Empowering Farmers.</em>
            </h1>
            <p className="lead">
              We turn leftover crop residue from local farms into clean-burning biomass pellets and briquettes — dependable fuel for your boiler, fair value for the farmer who grew it.
            </p>
            <div className="btn-row">
              <a href="/products" className="btn btn-primary">
                Explore Our Products
                <span className="btn-arrow">→</span>
              </a>
              <a href="/contact" className="btn btn-outline">Talk To Us</a>
            </div>
          </div>
        </div>
        <div className="scroll-cue">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14m7-7l-7 7-7-7"></path>
          </svg>
        </div>
      </section>

      {/* Stats Marquee */}
      <div className="marquee">
        <div className="marquee-track">
          <span>100 Tonnes Daily Capacity</span>
          <span>Local Farmer-Sourced</span>
          <span>Lower Ash Content</span>
          <span>Consistent Calorific Value</span>
          <span>100 Tonnes Daily Capacity</span>
          <span>Local Farmer-Sourced</span>
          <span>Lower Ash Content</span>
          <span>Consistent Calorific Value</span>
        </div>
      </div>

      {/* Why Choose Section */}
      <section className="section on-cream">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow" style={{justifyContent: 'center', color: 'var(--rust-deep)'}}>What We Offer</span>
            <h2>Why Choose Our Biomass?</h2>
            <p>Premium quality pellets and briquettes sourced directly from local farmers, processed to deliver consistent performance.</p>
          </div>

          <div className="value-strip">
            <div className="value-item reveal reveal-up">
              <span style={{fontSize: '2rem', display: 'block'}}>🌾</span>
              <h4>Sourced From Farmers</h4>
              <p>We buy leftover paddy straw, wheat straw, and crop residue directly from local farms.</p>
            </div>
            <div className="value-item reveal reveal-up">
              <span style={{fontSize: '2rem', display: 'block'}}>🔥</span>
              <h4>Consistent Energy</h4>
              <p>Every batch delivers the same calorific value, so your furnace performs reliably.</p>
            </div>
            <div className="value-item reveal reveal-up">
              <span style={{fontSize: '2rem', display: 'block'}}>♻️</span>
              <h4>Lower Ash Content</h4>
              <p>Less ash means less downtime and cleaner burn for maximum efficiency.</p>
            </div>
            <div className="value-item reveal reveal-up">
              <span style={{fontSize: '2rem', display: 'block'}}>📦</span>
              <h4>Ready To Dispatch</h4>
              <p>Bagged or loose, orders are prepared and delivered to your site.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow" style={{justifyContent: 'center'}}>Our Products</span>
            <h2>Premium Biomass Fuels</h2>
          </div>

          <div style={{display: 'grid', gap: 'var(--sp-8)', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'}}>
            {/* Pellets Card */}
            <div className="grid-2">
              <div className="art-frame">
                <img 
                  src="/images/products/pellets-product-outdoor.jpg"
                  alt="Biomass Pellets"
                />
              </div>
              <div>
                <span className="eyebrow" style={{color: 'var(--wheat-deep)'}}>Product</span>
                <h3>Biomass Pellets</h3>
                <p>Compressed pellets made from agricultural waste. Perfect for boilers, furnaces, and industrial heating systems. Uniform size ensures consistent burning.</p>
                <div className="value-strip" style={{marginTop: 'var(--sp-5)'}}>
                  <div className="value-item" style={{borderTop: 'none', paddingTop: 0}}>
                    <strong style={{display: 'block', marginBottom: '0.3rem'}}>Size</strong>
                    <p style={{margin: 0}}>6-8mm</p>
                  </div>
                  <div className="value-item" style={{borderTop: 'none', paddingTop: 0}}>
                    <strong style={{display: 'block', marginBottom: '0.3rem'}}>GCV</strong>
                    <p style={{margin: 0}}>4000-4200 kcal/kg</p>
                  </div>
                </div>
                <a href="/pellets" className="btn btn-primary" style={{marginTop: 'var(--sp-5)'}}>Learn More</a>
              </div>
            </div>

            {/* Briquettes Card */}
            <div className="grid-2 reverse">
              <div className="art-frame">
                <img 
                  src="/images/products/briquettes-product.webp"
                  alt="Biomass Briquettes"
                />
              </div>
              <div>
                <span className="eyebrow" style={{color: 'var(--rust-deep)'}}>Product</span>
                <h3>Biomass Briquettes</h3>
                <p>High-density fuel made from compressed agricultural waste. Ideal for industrial furnaces and heating. Higher burn time and energy density than pellets.</p>
                <div className="value-strip" style={{marginTop: 'var(--sp-5)'}}>
                  <div className="value-item" style={{borderTop: 'none', paddingTop: 0}}>
                    <strong style={{display: 'block', marginBottom: '0.3rem'}}>Size</strong>
                    <p style={{margin: 0}}>40x40x50mm</p>
                  </div>
                  <div className="value-item" style={{borderTop: 'none', paddingTop: 0}}>
                    <strong style={{display: 'block', marginBottom: '0.3rem'}}>GCV</strong>
                    <p style={{margin: 0}}>4500-4800 kcal/kg</p>
                  </div>
                </div>
                <a href="/briquettes" className="btn btn-primary" style={{marginTop: 'var(--sp-5)'}}>Learn More</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section on-barn">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Process</span>
            <h2>From Farm To Fuel</h2>
          </div>

          <div className="process-list">
            <div className="process-step">
              <div className="num">1</div>
              <h4>Collection</h4>
              <p>We source agricultural residue like paddy straw and wheat straw directly from local farmers at fair prices.</p>
            </div>
            <div className="process-step">
              <div className="num">2</div>
              <h4>Processing</h4>
              <p>Raw material is shredded, dried, and sorted to remove impurities and standardize moisture content.</p>
            </div>
            <div className="process-step">
              <div className="num">3</div>
              <h4>Compression</h4>
              <p>Material is compressed into pellets or briquettes using our industrial equipment, ensuring uniform density and size.</p>
            </div>
            <div className="process-step">
              <div className="num">4</div>
              <h4>Quality Control</h4>
              <p>Every batch is tested for calorific value, ash content, and moisture to meet industry standards.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section on-cream">
        <div className="container">
          <div style={{textAlign: 'center', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto'}}>
            <h2>Ready to Switch to Biomass?</h2>
            <p style={{marginTop: 'var(--sp-5)', fontSize: 'var(--text-lg)'}}>
              Get in touch with our team to discuss your fuel needs and place an order.
            </p>
            <a href="/contact" className="btn btn-primary" style={{marginTop: 'var(--sp-6)'}}>
              Request a Quote
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
