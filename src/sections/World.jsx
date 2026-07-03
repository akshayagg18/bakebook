import { useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { WORLD } from '../data/business'
import './World.css'

/* ============================================================
   World — the index of the book. Everything BakeBook makes
   beyond the pancakes, as an editorial contents list. On
   desktop a photo peeks out and trails the cursor as you
   run down the list.
   ============================================================ */

export default function World() {
  const [active, setActive] = useState(null)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const px = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.4 })
  const py = useSpring(my, { stiffness: 120, damping: 18, mass: 0.4 })

  const onMove = (e) => {
    mx.set(e.clientX)
    my.set(e.clientY)
  }

  const activeItem = WORLD.find((w) => w.id === active)

  return (
    <section
      className="world section"
      id="world"
      aria-labelledby="world-heading"
      onMouseMove={onMove}
    >
      <div className="container">
        <p className="chapter-label">Beyond pancakes</p>
        <h2 className="display world__heading" id="world-heading">
          Pancakes made us famous.<br />
          <em>The rest keeps you here.</em>
        </h2>

        <ul className="world__list">
          {WORLD.map((item, i) => (
            <li
              key={item.id}
              className={`world__row ${active === item.id ? 'is-active' : ''}`}
              onMouseEnter={() => setActive(item.id)}
              onMouseLeave={() => setActive(null)}
            >
              <span className="world__row-no">{String(i + 1).padStart(2, '0')}</span>
              <div className="world__row-body">
                <h3 className="world__row-title display">{item.title}</h3>
                <p className="world__row-note">{item.note}</p>
              </div>
              <img
                className="world__row-thumb"
                src={item.img}
                alt={item.alt}
                loading="lazy"
                width="96"
                height="96"
              />
            </li>
          ))}
        </ul>
      </div>

      {/* cursor-trailing photo peek (desktop only, decorative) */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            key={activeItem.id}
            className="world__peek"
            style={{ x: px, y: py }}
            initial={{ opacity: 0, scale: 0.7, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ type: 'spring', damping: 20, stiffness: 260 }}
            aria-hidden="true"
          >
            <img src={activeItem.img} alt="" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
