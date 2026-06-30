import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SectionLabel from '../../components/ui/SectionLabel'
import BookmarkIcon from '../../components/ui/BookmarkIcon'
import { CONTACT } from '../../data/menu'
import './Hero.css'

const stagger = {
  container: { animate: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } },
  item: {
    initial:  { opacity: 0, y: 16 },
    animate:  { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.2, 0, 0, 1] } },
  },
}

export default function Hero() {
  return (
    <section className="hero section--lg" aria-label="Hero">
      {/* Decorative bookmark accents */}
      <div className="hero__bookmark hero__bookmark--1" aria-hidden="true">
        <BookmarkIcon size={48} color="var(--color-brand-soft)" />
      </div>
      <div className="hero__bookmark hero__bookmark--2" aria-hidden="true">
        <BookmarkIcon size={28} color="var(--color-brand-medium)" style={{ opacity: 0.5 }} />
      </div>

      <div className="container">
        <div className="hero__layout">
          {/* Left: Content */}
          <motion.div
            className="hero__content"
            variants={stagger.container}
            initial="initial"
            animate="animate"
          >
            <motion.div variants={stagger.item}>
              <SectionLabel>Delhi's favourite Dutch Pancakes</SectionLabel>
            </motion.div>

            <motion.h1 className="hero__headline" variants={stagger.item}>
              Small pancakes.<br />
              <em className="hero__headline-em">Big flavour.</em>
            </motion.h1>

            <motion.p className="hero__desc" variants={stagger.item}>
              Super fluffy Dutch mini-pancakes served with any two flavours
              you like — Nutella, chocolate, caramel, and more.
              Starting at just{' '}
              <strong className="hero__price">₹200</strong>.
            </motion.p>

            <motion.div className="hero__flavour-line" variants={stagger.item}>
              <span className="hero__flavour-chip hero__flavour-chip--highlight">Nutella</span>
              <span className="hero__flavour-chip">White Chocolate</span>
              <span className="hero__flavour-chip">Salted Caramel</span>
              <span className="hero__flavour-chip">Dark Chocolate</span>
              <span className="hero__flavour-chip hero__flavour-chip--more">+ more</span>
            </motion.div>

            <motion.div className="hero__ctas" variants={stagger.item}>
              <Link to="/menu" className="btn btn--primary btn--lg">
                Explore the menu
              </Link>
              <a
                href={CONTACT.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--lg"
              >
                Find us
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Visual composition */}
          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.2, 0, 0, 1] }}
            aria-hidden="true"
          >
            <div className="hero__plate">
              {/* Stylised pancake stack illustration using CSS */}
              <div className="hero__stack">
                <div className="pancake pancake--shadow" />
                <div className="pancake pancake--1">
                  <div className="pancake__drizzle pancake__drizzle--n" />
                </div>
                <div className="pancake pancake--2">
                  <div className="pancake__drizzle pancake__drizzle--w" />
                </div>
                <div className="pancake pancake--3">
                  <div className="pancake__topping pancake__topping--dot" />
                  <div className="pancake__topping pancake__topping--dot pancake__topping--r" />
                </div>
                <div className="pancake pancake--4">
                  <div className="pancake__drizzle pancake__drizzle--e" />
                </div>
                <div className="pancake pancake--5" />
              </div>

              {/* Price tag */}
              <div className="hero__price-tag">
                <span className="hero__price-tag-label">from</span>
                <span className="hero__price-tag-value">₹200</span>
                <span className="hero__price-tag-note">any 2 flavours</span>
              </div>

              {/* Floating bookmark */}
              <div className="hero__float-bookmark">
                <BookmarkIcon size={32} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="hero__strip" aria-hidden="true">
        <div className="container">
          <div className="hero__strip-inner">
            {['100% Eggless', 'All Vegetarian', 'India-sourced Coffee Beans', 'Freshly Baked Daily'].map(item => (
              <span key={item} className="hero__strip-item">
                <BookmarkIcon size={8} />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
