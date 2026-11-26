import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../utils/scrollReveal'

/**
 * The rotating photograph behind the hero.
 *
 * The stylesheet was already written for this — `.hero-scene img` carries
 * `opacity: 0` and a 1.8s opacity transition, and `.is-active` turns it on —
 * but the page only ever rendered a single image with `is-active` hard-coded,
 * so nothing ever crossfaded.
 *
 * The photographs are decorative: the hero's meaning is in its headline, so
 * they carry empty alt text rather than making a screen reader announce four
 * descriptions of wheat.
 */
const HERO_IMAGES = [
  // Kept first so the page's opening frame is unchanged.
  '/images/hero/ear-cereals-infructescence-staple-food-162769.jpeg',
  '/images/hero/harvest-cereals-machines-agriculture-163740.jpeg',
  '/images/hero/pexels-photo-4225118.jpeg',
  '/images/hero/pexels-photo-7385132.jpeg',
]

const SLIDE_MS = 5000

export default function HeroScene() {
  const [active, setActive] = useState(0)

  // How many of the photographs have been put into the DOM so far.
  //
  // Rendering all four up front would mean ~1 MB of images competing for
  // bandwidth with the one the visitor can actually see. Instead each slide
  // mounts the one after it, so every photograph gets a full five seconds to
  // download before its turn.
  const [mounted, setMounted] = useState(2)

  useEffect(() => {
    if (prefersReducedMotion()) return
    if (HERO_IMAGES.length < 2) return

    const timer = setInterval(() => {
      setActive((current) => {
        const next = (current + 1) % HERO_IMAGES.length
        setMounted((count) => Math.max(count, Math.min(next + 2, HERO_IMAGES.length)))
        return next
      })
    }, SLIDE_MS)

    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <div className="hero-scene" aria-hidden="true">
        {HERO_IMAGES.slice(0, mounted).map((src, index) => (
          <img
            key={src}
            src={src}
            alt=""
            className={index === active ? 'is-active' : ''}
            // The opening frame is the page's largest paint; the rest are
            // only ever needed later, so they must not compete with it.
            fetchPriority={index === 0 ? 'high' : 'low'}
            decoding="async"
          />
        ))}
      </div>

      {/* After the photographs, and above them: this is the scrim that keeps
          the headline readable. It used to sit before `.hero-scene` with no
          z-index of its own, which painted it underneath the picture — the
          text was left sitting on bare sunlit wheat. */}
      <div className="scene-overlay"></div>
    </>
  )
}
