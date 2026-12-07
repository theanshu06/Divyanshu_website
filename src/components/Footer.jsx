import { Link as RouterLink } from 'react-router-dom'
import { CONTACT_EMAILS } from '../config/contact'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Company Info */}
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-text">Gayatri</span>
              <span className="logo-subtext">Green Energy</span>
            </div>
            <p>We turn leftover crop residue from local farms into clean-burning biomass pellets and briquettes — reliable fuel for industry, fair value for the farmer.</p>
          </div>

          {/* Explore Links */}
          <div className="footer-section">
            <h4>Explore</h4>
            <nav className="footer-nav">
              <RouterLink to="/about">About Us</RouterLink>
              <RouterLink to="/products">Products</RouterLink>
              <RouterLink to="/gallery">Gallery</RouterLink>
              <RouterLink to="/faqs">FAQs</RouterLink>
            </nav>
          </div>

          {/* Products Links */}
          <div className="footer-section">
            <h4>Products</h4>
            <nav className="footer-nav">
              <RouterLink to="/pellets">Biomass Pellets</RouterLink>
              <RouterLink to="/briquettes">Biomass Briquettes</RouterLink>
              <RouterLink to="/contact">Request a Quote</RouterLink>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4>Contact</h4>
            <div className="footer-contact">
              <p><strong>Factory:</strong><br />Kumarbagh Industrial Area,<br />West Champaran, Bihar 845438</p>
              <p><strong>Office:</strong><br />Harsidhi, East Champaran,<br />Bihar 845422</p>
              <a href="tel:+917257081803">+91 72570 81803</a>
              {CONTACT_EMAILS.map((email) => (
                <a key={email} href={`mailto:${email}`} style={{overflowWrap: 'anywhere'}}>{email}</a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>© {CURRENT_YEAR} Shree Kuber Gayatri Green Energy Private Limited. All rights reserved.</p>
          <p>Built for cleaner air and stronger farms.</p>
        </div>
      </div>
    </footer>
  )
}
