import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import SectionLabel from '../../components/ui/SectionLabel'
import { FEATURED_ITEMS } from '../../data/menu'
import './FeaturedStrip.css'

function StripItem({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      className="strip-item"
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.2, 0, 0, 1] }}
    >
      <div className="strip-item__cat">{item.category}</div>
      <div className="strip-item__name">{item.name}</div>
      {item.note && <div className="strip-item__note">{item.note}</div>}
      <div className="strip-item__price">₹{item.price}</div>
    </motion.div>
  )
}

export default function FeaturedStrip() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <section className="featured section--sm" aria-labelledby="featured-heading">
      <div className="container">
        <div className="featured__header" ref={ref}>
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
            >
              <SectionLabel>A few favourites</SectionLabel>
            </motion.div>
            <motion.h2
              id="featured-heading"
              className="featured__heading"
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.06, ease: [0.2, 0, 0, 1] }}
            >
              People keep coming back for
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <Link to="/menu" className="btn btn--ghost">
              Full menu →
            </Link>
          </motion.div>
        </div>

        <div className="strip-grid">
          {FEATURED_ITEMS.map((item, i) => (
            <StripItem key={item.name} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
