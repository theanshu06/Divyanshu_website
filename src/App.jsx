import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ChatBot from './components/ChatBot'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import Pellets from './pages/Pellets'
import Briquettes from './pages/Briquettes'
import Gallery from './pages/Gallery'
import FAQs from './pages/FAQs'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import { createScrollReveal, createCounterAnimation, initParallax, initPointerEffects } from './utils/scrollReveal'
import './styles.css'
import './styles/header.css'
import './styles/footer.css'
import './styles/pages.css'
import './App.css'

const SITE_NAME = 'Shree Kuber Gayatri Green Energy'
const PAGE_TITLES = {
  '/': `${SITE_NAME} | Biomass Pellets & Briquettes`,
  '/about': `About Us | ${SITE_NAME}`,
  '/products': `Products | ${SITE_NAME}`,
  '/pellets': `Biomass Pellets | ${SITE_NAME}`,
  '/briquettes': `Biomass Briquettes | ${SITE_NAME}`,
  '/gallery': `Gallery | ${SITE_NAME}`,
  '/faqs': `FAQs | ${SITE_NAME}`,
  '/contact': `Contact Us | ${SITE_NAME}`,
}

function App() {
  const location = useLocation()
  const revealRef = useRef(null)
  const countersRef = useRef(null)

  // Build the animation controllers once for the life of the app.
  useEffect(() => {
    const reveal = createScrollReveal()
    const counters = createCounterAnimation()
    const cleanupParallax = initParallax()
    const cleanupPointer = initPointerEffects()

    revealRef.current = reveal
    countersRef.current = counters

    return () => {
      reveal.destroy()
      counters.destroy()
      revealRef.current = null
      countersRef.current = null
      if (cleanupParallax) cleanupParallax()
      if (cleanupPointer) cleanupPointer()
    }
  }, [])

  // Re-scan after every route change. A newly rendered page needs its
  // elements tagged and observed; previously this only ever ran on a full
  // page load, so navigating within the site produced no animation at all.
  useEffect(() => {
    // 'instant', not 'auto': 'auto' defers to CSS scroll-behavior, which is
    // `smooth` here — the page would glide up from the previous scroll
    // position and trip every reveal on the way, firing them all at once.
    window.scrollTo({ top: 0, behavior: 'instant' })

    const path = location.pathname.replace(/\/+$/, '') || '/'
    document.title = PAGE_TITLES[path] || `Page Not Found | ${SITE_NAME}`

    const frame = requestAnimationFrame(() => {
      revealRef.current?.refresh()
      countersRef.current?.refresh()
    })

    return () => cancelAnimationFrame(frame)
  }, [location.pathname])

  return (
    <>
      <Header />
      {/* keyed on the path so the entrance animation replays per navigation */}
      <div className="page-shell" key={location.pathname}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/pellets" element={<Pellets />} />
        <Route path="/briquettes" element={<Briquettes />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </div>
      <Footer />
      <ChatBot />
    </>
  )
}

export default App
