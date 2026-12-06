import { Link } from 'react-router-dom'
export default function Gallery() {
  const images = [
    {
      title: 'Wheat Field Collection',
      desc: 'Raw agricultural residue sourced from farms',
      src: '/images/hero/pexels-photo-7385132.jpeg',
    },
    {
      title: 'Production Floor',
      desc: 'State-of-the-art biomass processing equipment',
      src: '/images/hero/pexels-photo-4225118.jpeg',
    },
    {
      title: 'Harvesting Operations',
      desc: 'Direct sourcing ensures quality and fair pricing',
      src: '/images/hero/harvest-cereals-machines-agriculture-163740.jpeg',
    },
    {
      title: 'Quality Testing',
      desc: 'Every batch undergoes rigorous quality checks',
      src: '/images/gallery/quality-check-lab.jpg',
    },
    {
      title: 'Pellets & Briquettes Mix',
      desc: 'Quality-assured biomass fuel ready for dispatch',
      src: '/images/products/pellets-briquettes-mix.jpg',
    },
    {
      title: 'Dispatch Ready',
      desc: 'Products prepared for transport and delivery',
      src: '/images/gallery/dispatch-truck.jpg',
    },
  ];

  return (
    <main>
      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <h1>Gallery</h1>
          <p>Our operations, products, and commitment to quality</p>
        </div>
      </header>

      {/* Gallery Section */}
      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {images.map((image, index) => (
              <div key={index} className="gallery-card">
                <img src={image.src} alt={image.title} />
                <div className="gallery-caption">
                  <span>{image.title}</span>
                  <small>{image.desc}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section on-barn">
        <div className="container">
          <div style={{textAlign: 'center', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto'}}>
            <h2>Interested in Our Products?</h2>
            <p style={{marginTop: 'var(--sp-5)', fontSize: 'var(--text-lg)'}}>
              Get in touch with our team to learn more and place an order.
            </p>
            <Link to="/contact" className="btn btn-primary" style={{marginTop: 'var(--sp-6)'}}>
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
