import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionLabel from '../../components/ui/SectionLabel'
import BookmarkIcon from '../../components/ui/BookmarkIcon'
import { MENU_CATEGORIES, CONTACT } from '../../data/menu'
import './CakesSection.css'

const cakesData = MENU_CATEGORIES.find(c => c.id === 'cakes')

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay, ease: [0.2, 0, 0, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function CakesSection() {
  return (
    <section className="cakes section" id="cakes" aria-labelledby="cakes-heading">
      <div className="container">
        <div className="cakes__layout">
          {/* Left column */}
          <div className="cakes__intro">
            <FadeIn>
              <SectionLabel>Celebration cakes</SectionLabel>
            </FadeIn>
            <FadeIn delay={0.06}>
              <h2 className="cakes__heading" id="cakes-heading">
                Cakes worth<br />celebrating.
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="cakes__desc">
                Handcrafted whole cakes for birthdays, anniversaries, and every reason
                in between. All our cakes are 100% eggless and vegetarian — made fresh to order.
              </p>
            </FadeIn>
            <FadeIn delay={0.14}>
              <div className="cakes__enquiry">
                <div className="cakes__enquiry-bookmark">
                  <BookmarkIcon size={20} />
                </div>
                <div>
                  <p className="cakes__enquiry-label">Want a custom cake?</p>
                  <p className="cakes__enquiry-text">
                    Reach us at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                    {' '}or call us to discuss flavours, sizes, and designs.
                  </p>
                  <div className="cakes__enquiry-actions">
                    <a href={`tel:${CONTACT.phone}`} className="btn btn--primary">
                      Call us
                    </a>
                    <a href={`mailto:${CONTACT.email}`} className="btn btn--secondary">
                      Email enquiry
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right: cake list */}
          <div className="cakes__list">
            {cakesData.items.map((cake, i) => (
              <FadeIn key={cake.name} delay={0.04 * i}>
                <div className="cake-row">
                  <div className="cake-row__body">
                    <div className="cake-row__name">
                      {cake.name}
                      {cake.note && <span className="tag tag--new">{cake.note}</span>}
                    </div>
                    <p className="cake-row__desc">{cake.description}</p>
                  </div>
                  <div className="cake-row__price">₹{cake.price}</div>
                </div>
              </FadeIn>
            ))}
            <FadeIn delay={0.3}>
              <p className="cakes__note">
                Prices are for whole cakes. Subject to availability. Advance order recommended.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
