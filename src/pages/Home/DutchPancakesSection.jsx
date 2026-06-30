import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from '../../components/ui/SectionLabel'
import BookmarkIcon from '../../components/ui/BookmarkIcon'
import { PANCAKE_FLAVOURS, PANCAKE_ADDONS, CONTACT } from '../../data/menu'
import './DutchPancakesSection.css'

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.2, 0, 0, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function DutchPancakesSection() {
  const [selected, setSelected] = useState([])

  const toggleFlavour = (name) => {
    setSelected(prev => {
      if (prev.includes(name)) return prev.filter(f => f !== name)
      if (prev.length >= 2) return [prev[1], name]
      return [...prev, name]
    })
  }

  return (
    <section className="pancakes section" id="dutch-pancakes" aria-labelledby="pancakes-heading">
      <div className="container">
        <div className="pancakes__layout">
          {/* Left: Info */}
          <div className="pancakes__info">
            <FadeIn>
              <SectionLabel>Signature dish</SectionLabel>
            </FadeIn>
            <FadeIn delay={0.05}>
              <h2 className="pancakes__heading" id="pancakes-heading">
                Dutch<br />Pancakes
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="pancakes__price-row">
                <span className="pancakes__price">₹200</span>
                <span className="pancakes__price-note">
                  <BookmarkIcon size={10} />
                  Pick any two flavours
                </span>
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <p className="pancakes__desc">
                Super fluffy mini pancakes — served with your favourite
                flavours and toppings. Pair them up however you like.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="pancakes__addons">
                <p className="pancakes__addons-label">Add-ons</p>
                <div className="pancakes__addons-grid">
                  {PANCAKE_ADDONS.map(a => (
                    <div key={a.name} className="pancakes__addon-item">
                      <span>{a.name}</span>
                      <span className="pancakes__addon-price">+₹{a.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.25}>
              <a
                href={`tel:${CONTACT.phone}`}
                className="btn btn--primary"
                aria-label="Call to visit BakeBook and try Dutch Pancakes"
              >
                Call & Visit Us
              </a>
            </FadeIn>
          </div>

          {/* Right: Flavour picker */}
          <div className="pancakes__picker">
            <FadeIn delay={0.1}>
              <div className="pancakes__picker-header">
                <p className="pancakes__picker-title">Browse flavours</p>
                {selected.length > 0 ? (
                  <p className="pancakes__picker-selection">
                    {selected.join(' + ')}
                    {selected.length < 2 && <span className="pancakes__picker-hint"> — pick one more</span>}
                  </p>
                ) : (
                  <p className="pancakes__picker-hint-standalone">Tap to pick up to two</p>
                )}
              </div>
            </FadeIn>

            <div className="pancakes__flavours" role="group" aria-label="Dutch pancake flavours — select up to two">
              {PANCAKE_FLAVOURS.map((f, i) => (
                <FadeIn key={f.name} delay={0.08 + i * 0.03}>
                  <button
                    className={`pancake-chip ${selected.includes(f.name) ? 'pancake-chip--selected' : ''}`}
                    onClick={() => toggleFlavour(f.name)}
                    aria-pressed={selected.includes(f.name)}
                  >
                    <span className="pancake-chip__name">{f.name}</span>
                    <span className="pancake-chip__toppings">{f.toppings}</span>
                  </button>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.4}>
              <p className="pancakes__picker-note">
                Informational only — order at the counter. Subject to availability.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
