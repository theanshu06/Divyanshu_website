import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import Pellets from './pages/Pellets'
import Briquettes from './pages/Briquettes'
import Gallery from './pages/Gallery'
import FAQs from './pages/FAQs'
import Contact from './pages/Contact'
import { initScrollReveal, initCounterAnimation, initParallax } from './utils/scrollReveal'
import './styles.css'
import './styles/header.css'
import './styles/footer.css'
import './styles/pages.css'
import './App.css'

function App() {
  useEffect(() => {
    // Initialize scroll reveal animations
    initScrollReveal()
    initCounterAnimation()
    
    // Initialize parallax effects for hero section
    const cleanupParallax = initParallax()

    // Add reveal class to elements that should animate
    const addRevealClass = () => {
      // Add to value items
      document.querySelectorAll('.value-item').forEach((el, index) => {
        el.classList.add('reveal', 'reveal-up')
        el.style.transitionDelay = `${index * 0.08}s`
      })

      // Add to advantage rows
      document.querySelectorAll('.advantage-row').forEach((el, index) => {
        el.classList.add('reveal', 'reveal-up')
        el.style.transitionDelay = `${index * 0.08}s`
      })

      // Add to process steps
      document.querySelectorAll('.process-step').forEach((el, index) => {
        el.classList.add('reveal', 'reveal-up')
        el.style.transitionDelay = `${index * 0.08}s`
      })

      // Add to gallery items
      document.querySelectorAll('.gallery-item, .gallery-card').forEach((el, index) => {
        el.classList.add('reveal', 'reveal-scale')
        el.style.transitionDelay = `${index * 0.08}s`
      })

      // Add to product cards
      document.querySelectorAll('.product-card, .art-frame').forEach((el) => {
        el.classList.add('reveal')
      })

      // Add to industry cells
      document.querySelectorAll('.industry-cell').forEach((el, index) => {
        el.classList.add('reveal', 'reveal-scale')
        el.style.transitionDelay = `${index * 0.08}s`
      })

      // Add to stats
      document.querySelectorAll('.stat').forEach((el, index) => {
        el.classList.add('reveal', 'reveal-up')
        el.style.transitionDelay = `${index * 0.08}s`
      })
    }

    // Run on initial load
    addRevealClass()

    // Also run on route changes
    const timer = setTimeout(addRevealClass, 100)
    return () => {
      clearTimeout(timer)
      if (cleanupParallax) {
        cleanupParallax()
      }
    }
  }, [])

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/pellets" element={<Pellets />} />
        <Route path="/briquettes" element={<Briquettes />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
