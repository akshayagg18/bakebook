import { useCallback, useEffect, useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValueEvent,
} from 'framer-motion'
import BookmarkIcon from '../components/ui/BookmarkIcon'
import { CONTACT } from '../data/business'
import './Film.css'

/* ============================================================
   Film — the opening of the site is a short film you scrub
   with your own scroll: a BakeBook box slides in, opens,
   and two sauces pour over Dutch mini pancakes.
   148 WebP frames, drawn to a pinned <canvas>.
   ============================================================ */

const FRAME_COUNT = 148
const frameSrc = (i) => `/film/f-${String(i).padStart(3, '0')}.webp`

/* Progressive loader: coarse pass first so scrubbing works almost
   immediately, then finer passes fill the gaps. */
function useFilmFrames(enabled) {
  const imagesRef = useRef([])
  const loadedRef = useRef(new Set())
  const [ready, setReady] = useState(false)
  const [loadedCount, setLoadedCount] = useState(0)

  useEffect(() => {
    if (!enabled) return
    let cancelled = false

    const load = (i) =>
      new Promise((resolve) => {
        if (imagesRef.current[i]) return resolve()
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => {
          if (!cancelled) {
            imagesRef.current[i] = img
            loadedRef.current.add(i)
            setLoadedCount(loadedRef.current.size)
          }
          resolve()
        }
        img.onerror = () => resolve()
        img.src = frameSrc(i)
      })

    const pass = (step) =>
      Promise.all(
        Array.from({ length: FRAME_COUNT }, (_, i) => i)
          .filter((i) => i % step === 0)
          .map(load),
      )

    ;(async () => {
      await pass(8)
      if (cancelled) return
      setReady(true)
      await pass(4)
      if (cancelled) return
      await pass(2)
      if (cancelled) return
      await pass(1)
    })()

    return () => { cancelled = true }
  }, [enabled])

  return { imagesRef, loadedRef, ready, loadedCount }
}

function nearestLoaded(loaded, target) {
  if (loaded.has(target)) return target
  for (let d = 1; d < FRAME_COUNT; d++) {
    if (loaded.has(target - d)) return target - d
    if (loaded.has(target + d)) return target + d
  }
  return null
}

/* A block of story text pinned over the film, alive only inside
   its progress range. */
function Chapter({ progress, range, align = 'left', interactive = false, children }) {
  const ref = useRef(null)
  const [a, b] = range
  const fade = Math.min(0.05, (b - a) / 3)
  const y = useTransform(progress, [a, b], [44, -44])

  /* opacity written manually — see Cover for why */
  const update = useCallback((p) => {
    const el = ref.current
    if (!el) return
    let o = 0
    if (p > a && p < b) {
      if (p < a + fade) o = (p - a) / fade
      else if (p > b - fade) o = (b - p) / fade
      else o = 1
    }
    el.style.opacity = o
    el.style.pointerEvents = interactive && o > 0.4 ? 'auto' : 'none'
    el.style.visibility = o === 0 ? 'hidden' : 'visible'
  }, [a, b, fade, interactive])

  useMotionValueEvent(progress, 'change', update)
  useEffect(() => { update(progress.get()) })

  return (
    <motion.div
      ref={ref}
      className={`film__chapter film__chapter--${align}`}
      style={{ y }}
    >
      {children}
    </motion.div>
  )
}

/* The cover — fades away as the box starts to open. Opacity is
   written to the DOM manually: framer-motion routes scroll-linked
   opacity through a ViewTimeline animation whose progress doesn't
   match our section-based mapping (Chrome), so we bypass it. */
function Cover({ progress, ready, loadedCount }) {
  const ref = useRef(null)
  const y = useTransform(progress, [0, 0.12], [0, -60])

  const update = useCallback((p) => {
    const el = ref.current
    if (!el) return
    const o = p <= 0.01 ? 1 : p >= 0.085 ? 0 : 1 - (p - 0.01) / 0.075
    el.style.opacity = o
    el.style.pointerEvents = o > 0.4 ? 'auto' : 'none'
    el.style.visibility = o === 0 ? 'hidden' : 'visible'
  }, [])

  useMotionValueEvent(progress, 'change', update)
  useEffect(() => { update(progress.get()) })

  return (
    <motion.div ref={ref} className="film__cover" style={{ y }}>
      <motion.p
        className="film__kicker"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.2, 0, 0, 1] }}
      >
        <BookmarkIcon size={12} color="var(--color-brand)" /> A neighbourhood bakery · Anand Vihar, Delhi
      </motion.p>

      <h1 className="film__wordmark display" aria-label="BakeBook Bakery">
        {'BakeBook'.split('').map((ch, i) => (
          <motion.span
            key={i}
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ type: 'spring', damping: 20, stiffness: 160, delay: 0.25 + i * 0.045 }}
          >
            {ch}
          </motion.span>
        ))}
      </h1>

      <motion.p
        className="film__tagline"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.85, ease: [0.2, 0, 0, 1] }}
      >
        small pancakes, <em>big flavour</em>
      </motion.p>

      <motion.div
        className="film__cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.4 }}
      >
        {ready ? (
          <>
            <span className="film__cue-text">scroll to open the box</span>
            <motion.span
              className="film__cue-bookmark"
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            >
              <BookmarkIcon size={14} color="var(--color-brand)" />
            </motion.span>
          </>
        ) : (
          <span className="film__cue-text">
            warming the oven… {Math.min(100, Math.round((loadedCount / (FRAME_COUNT / 8)) * 100))}%
          </span>
        )}
      </motion.div>
    </motion.div>
  )
}

/* Static fallback — reduced motion or no canvas. The story still
   gets told, just without the scrub. */
function StaticHero() {
  return (
    <header className="film-static" id="story">
      <div className="film-static__media">
        <img src="/film/finale.jpg" alt="An open BakeBook box of Dutch mini pancakes finished with chocolate and white chocolate" />
      </div>
      <div className="film-static__body container">
        <p className="film__kicker">
          <BookmarkIcon size={12} color="var(--color-brand)" /> BakeBook Bakery · Anand Vihar, Delhi
        </p>
        <h1 className="display film-static__title">
          Small pancakes.<br /><em>Big flavour.</em>
        </h1>
        <p className="film-static__copy">
          Super-fluffy Dutch mini pancakes, baked to order and finished with any
          two flavours you like — Nutella on one side, white chocolate on the
          other, or whichever pair you dream up.
        </p>
        <div className="film-static__ctas">
          <a href="#world" className="btn btn--primary btn--lg">See what we bake</a>
          <a href={CONTACT.mapsLink} target="_blank" rel="noopener noreferrer" className="btn btn--outline btn--lg">Find us</a>
        </div>
      </div>
    </header>
  )
}

export default function Film() {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) return <StaticHero />
  return <ScrollFilm />
}

function ScrollFilm() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const desiredFrame = useRef(0)
  const drawnFrame = useRef(-1)
  const rafId = useRef(0)

  const { imagesRef, loadedRef, ready, loadedCount } = useFilmFrames(true)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const draw = useCallback(() => {
    rafId.current = 0
    const canvas = canvasRef.current
    if (!canvas) return
    const index = nearestLoaded(loadedRef.current, desiredFrame.current)
    if (index == null || index === drawnFrame.current) return
    const img = imagesRef.current[index]
    if (!img) return
    const ctx = canvas.getContext('2d')
    const { width, height } = canvas
    const scale = Math.max(width / img.width, height / img.height)
    const dw = img.width * scale
    const dh = img.height * scale
    ctx.drawImage(img, (width - dw) / 2, (height - dh) / 2, dw, dh)
    drawnFrame.current = index
  }, [imagesRef, loadedRef])

  const requestDraw = useCallback(() => {
    if (!rafId.current) rafId.current = requestAnimationFrame(draw)
  }, [draw])

  /* scroll → frame index */
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    desiredFrame.current = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(v * (FRAME_COUNT - 1))))
    requestDraw()
  })

  /* redraw when sharper frames arrive */
  useEffect(() => {
    drawnFrame.current = -1
    requestDraw()
  }, [loadedCount, requestDraw])

  /* size the canvas to the viewport (dpr-aware, capped at 2) */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      drawnFrame.current = -1
      requestDraw()
    }
    resize()
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
      if (rafId.current) {
        cancelAnimationFrame(rafId.current)
        rafId.current = 0
      }
    }
  }, [requestDraw])

  return (
    <section className="film" id="story" ref={sectionRef} aria-label="The BakeBook story — a box of Dutch pancakes being opened and finished with chocolate">
      <div className="film__stage">
        <canvas ref={canvasRef} className="film__canvas" aria-hidden="true" />
        <div className="film__scrim" aria-hidden="true" />

        <Cover progress={scrollYProgress} ready={ready} loadedCount={loadedCount} />

        {/* ── Story chapters, timed to the frames ── */}
        <Chapter progress={scrollYProgress} range={[0.13, 0.30]} align="left">
          <h2 className="film__chapter-title display">
            Super-fluffy Dutch<br />mini pancakes.
          </h2>
          <p className="film__chapter-copy">Baked fresh when you order them.</p>
        </Chapter>

        <Chapter progress={scrollYProgress} range={[0.40, 0.64]} align="right">
          <h2 className="film__chapter-title display">
            Pick any<br />two flavours.
          </h2>
          <p className="film__chapter-copy">
            Nutella, white or dark chocolate, caramel, honey, blueberry…
          </p>
        </Chapter>

        <Chapter progress={scrollYProgress} range={[0.74, 0.99]} align="left" interactive>
          <h2 className="film__chapter-title display">
            Warm, loaded,<br />and yours.
          </h2>
          <a href="#world" className="btn btn--paper film__chapter-cta">
            See what else we bake ↓
          </a>
        </Chapter>
      </div>
    </section>
  )
}
