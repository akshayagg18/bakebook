import { useScroll, useSpring, useTransform, motion, useReducedMotion } from 'framer-motion'
import './BookmarkRibbon.css'

/* ============================================================
   BookmarkRibbon — the brand's bookmark, reinterpreted as a
   reading ribbon: it grows down the right edge of the screen,
   keeping your place in the story as you scroll.
   ============================================================ */

export default function BookmarkRibbon() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 })
  const height = useTransform(smooth, (v) => `calc(${(v * 100).toFixed(2)}vh)`)

  if (reduced) return null

  return (
    <div className="ribbon" aria-hidden="true">
      <motion.div className="ribbon__fill" style={{ height }} />
    </div>
  )
}
