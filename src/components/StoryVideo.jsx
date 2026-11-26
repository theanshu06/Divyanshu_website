import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../utils/scrollReveal'

/**
 * The 15-second brand film.
 *
 * The clip carries its own on-screen titles, so it is given a section of its
 * own rather than being used as hero wallpaper, where its captions would
 * compete with the hero headline.
 *
 * It plays only while it is on screen — a 5.7 MB loop running behind the
 * footer is wasted bandwidth and battery. There are no native controls
 * (an always-visible control bar sits badly over the end card), so a pause
 * button is provided instead: anything that moves for more than five seconds
 * on its own must be stoppable (WCAG 2.2.2).
 */
export default function StoryVideo() {
  const videoRef = useRef(null)
  const frameRef = useRef(null)
  // Reduced motion: hold on the poster until the visitor chooses to play.
  const [isPlaying, setIsPlaying] = useState(() => !prefersReducedMotion())
  // Set once the visitor presses pause, so scrolling back does not override them.
  const pausedByUser = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    const frame = frameRef.current
    if (!video || !frame) return

    if (prefersReducedMotion()) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (pausedByUser.current) return
          // play() rejects if autoplay is blocked; reflect that in the UI
          // instead of leaving a pause button over a still frame.
          video.play().then(
            () => setIsPlaying(true),
            () => setIsPlaying(false)
          )
        } else {
          video.pause()
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      pausedByUser.current = false
      video.play().then(
        () => setIsPlaying(true),
        () => setIsPlaying(false)
      )
    } else {
      pausedByUser.current = true
      video.pause()
      setIsPlaying(false)
    }
  }

  // The section is deliberately not `on-barn`: the process section above it
  // already is, and two dark bands in a row merge into one. On the light
  // background the film's own dark green frame becomes the focal point.
  return (
    <section className="section story-section">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>Our Story</span>
          <h2>Fifteen Seconds, Farm To Furnace</h2>
          <p>
            From the crop residue we buy off local fields to the boilers our
            fuel keeps running — the whole journey, start to finish.
          </p>
        </div>

        <div className="story-frame" ref={frameRef}>
          <video
            ref={videoRef}
            src="/images/gallery/gayatri-green-energy-15s.mp4"
            poster="/images/gallery/story-poster.jpg"
            // muted + playsInline are what make autoplay permissible at all;
            // the file carries no audio track, so nothing is lost.
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Gayatri Green Energy brand film: farm residue to clean biomass fuel"
          />

          <button
            type="button"
            className="story-toggle"
            onClick={toggle}
            aria-label={isPlaying ? 'Pause the film' : 'Play the film'}
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5l11 7-11 7z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  )
}
