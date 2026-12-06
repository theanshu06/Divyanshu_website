import { useState, useEffect, useRef } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import '../styles/header.css'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const headerRef = useRef(null)
  const location = useLocation()

  // Publish the header's real height as --header-h so the hero can pull itself
  // up by exactly that much (no gap above it) at any breakpoint.
  useEffect(() => {
    const headerEl = headerRef.current
    if (!headerEl) return

    const syncHeight = () => {
      const h = headerEl.getBoundingClientRect().height
      if (h > 0) {
        document.documentElement.style.setProperty('--header-h', `${h}px`)
      }
    }

    syncHeight()

    const observer = new ResizeObserver(syncHeight)
    observer.observe(headerEl)
    window.addEventListener('resize', syncHeight)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', syncHeight)
    }
  }, [])

  useEffect(() => {
    const headerEl = headerRef.current
    if (!headerEl) return

    const handleScroll = () => {
      const scrollPosition = window.scrollY || document.documentElement.scrollTop
      const isHome = location.pathname === '/'

      // reading progress along the bottom edge of the header
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? (scrollPosition / scrollable) * 100 : 0
      headerEl.style.setProperty('--progress', `${Math.min(progress, 100)}%`)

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
                {/* The colours come from .logo-text/.logo-subtext, which already
                    flip from pale (over the hero photo) to dark (once the header
                    gains its cream background). `color: inherit` bypassed that
                    and resolved to the body's dark ink in both states, leaving
                    the wordmark unreadable against the hero. The sizes stay
                    inline so the header keeps its current proportions. */}
                <span className="logo-text" style={{fontSize: '14px', fontWeight: 600}}>Shree Kuber Gayatri</span>
                <span className="logo-subtext" style={{fontSize: '11px', opacity: 0.9}}>GREEN ENERGY PVT. LTD.</span>
              </div>
            </RouterLink>
          </div>

          <button 
            className="mobile-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="site-nav"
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

          <nav id="site-nav" className={`nav ${isOpen ? 'is-open' : ''}`}>
            <RouterLink to="/" className="nav-link" onClick={() => setIsOpen(false)}>Home</RouterLink>
            <RouterLink to="/about" className="nav-link" onClick={() => setIsOpen(false)}>About Us</RouterLink>
            <RouterLink to="/products" className="nav-link" onClick={() => setIsOpen(false)}>Products</RouterLink>
            <RouterLink to="/gallery" className="nav-link" onClick={() => setIsOpen(false)}>Gallery</RouterLink>
            <RouterLink to="/faqs" className="nav-link" onClick={() => setIsOpen(false)}>FAQs</RouterLink>
            <RouterLink to="/contact" className="nav-link" onClick={() => setIsOpen(false)}>Contact Us</RouterLink>
            <RouterLink to="/contact" className="nav-link btn btn-primary" onClick={() => setIsOpen(false)}>
              Get a Quote
            </RouterLink>
            <a href="tel:+917257081803" className="nav-link phone-btn" aria-label="Call +91 72570 81803" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '50%', border: '2px solid currentColor'}}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </a>
          </nav>
        </div>
      </div>
      <div className="scroll-progress"><span /></div>
    </header>
  )
}
