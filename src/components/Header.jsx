import { useState, useEffect, useRef } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import '../styles/header.css'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const headerRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const headerEl = headerRef.current
    if (!headerEl) return

    const handleScroll = () => {
      const scrollPosition = window.scrollY || document.documentElement.scrollTop
      const isHome = location.pathname === '/'
      
      if (isHome && scrollPosition > 100) {
        headerEl.classList.add('scrolled')
      } else if (isHome && scrollPosition <= 100) {
        headerEl.classList.remove('scrolled')
      } else if (!isHome) {
        headerEl.classList.add('scrolled')
      }
    }

    // Add event listener directly
    window.addEventListener('scroll', handleScroll, false)
    
    // Check initial scroll position
    handleScroll()
    
    return () => {
      window.removeEventListener('scroll', handleScroll, false)
    }
  }, [location.pathname])

  return (
    <header ref={headerRef} className="header">
      <div className="container">
        <div className="header-inner">
          <div className="logo">
            <RouterLink to="/" style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
              <img 
                src="/logo.png" 
                alt="Gayatri Green Energy"
                style={{height: '50px', objectFit: 'contain'}}
              />
              <div style={{display: 'flex', flexDirection: 'column', lineHeight: 1}}>
                <span style={{fontSize: '14px', fontWeight: 600, color: 'inherit'}}>Shree Kuber Gayatri</span>
                <span style={{fontSize: '11px', color: 'inherit', opacity: 0.9}}>GREEN ENERGY PVT. LTD.</span>
              </div>
            </RouterLink>
          </div>

          <button 
            className="mobile-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {isOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </>
              )}
            </svg>
          </button>

          <nav className={`nav ${isOpen ? 'is-open' : ''}`}>
            <RouterLink to="/" className="nav-link" onClick={() => setIsOpen(false)}>Home</RouterLink>
            <RouterLink to="/about" className="nav-link" onClick={() => setIsOpen(false)}>About Us</RouterLink>
            <RouterLink to="/products" className="nav-link" onClick={() => setIsOpen(false)}>Products</RouterLink>
            <RouterLink to="/gallery" className="nav-link" onClick={() => setIsOpen(false)}>Gallery</RouterLink>
            <RouterLink to="/faqs" className="nav-link" onClick={() => setIsOpen(false)}>FAQs</RouterLink>
            <RouterLink to="/contact" className="nav-link" onClick={() => setIsOpen(false)}>Contact Us</RouterLink>
            <RouterLink to="/contact" className="nav-link btn btn-primary" onClick={() => setIsOpen(false)}>
              Get a Quote
            </RouterLink>
            <a href="tel:+917257081803" className="nav-link phone-btn" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '50%', border: '2px solid currentColor'}}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
