import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main>
      <header className="page-header">
        <div className="container">
          <h1>Page Not Found</h1>
          <p>The page you are looking for doesn't exist or has moved.</p>
        </div>
      </header>

      <section className="section">
        <div className="container" style={{textAlign: 'center', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto'}}>
          <p style={{fontSize: 'var(--text-lg)'}}>
            Try one of these instead:
          </p>
          <div className="btn-row" style={{justifyContent: 'center', marginTop: 'var(--sp-6)', flexWrap: 'wrap'}}>
            <Link to="/" className="btn btn-primary">Go to Home</Link>
            <Link to="/products" className="btn btn-outline">Our Products</Link>
            <Link to="/contact" className="btn btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
