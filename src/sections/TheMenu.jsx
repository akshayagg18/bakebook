import { motion, useReducedMotion } from 'framer-motion'
import BookmarkIcon from '../components/ui/BookmarkIcon'
import { CONTACT, NOTICES } from '../data/business'
import './TheMenu.css'

/* ============================================================
   TheMenu — deliberately NOT a menu. Prices and specials move
   faster than websites, so the site sends people to the two
   places the menu actually lives: the counter and Instagram.
   Nothing here goes stale.
   ============================================================ */

const WORDS = [
  'dutch pancakes', 'specialty coffee', 'fat shakes', 'cheesecakes',
  'grilled sandwiches', 'belgian waffles', 'coolers', 'tea cakes',
  'korean buns', 'loaded fries', 'tiramisu', 'hot chocolate',
]

function WordDrift() {
  const reduced = useReducedMotion()
  const doubled = [...WORDS, ...WORDS]
  return (
    <div className="themenu__drift" aria-hidden="true">
      <motion.div
        className="themenu__drift-track"
        animate={reduced ? undefined : { x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 46, ease: 'linear' }}
      >
        {doubled.map((w, i) => (
          <span key={i} className="themenu__drift-word">
            {w}
            <BookmarkIcon size={9} color="var(--color-brand)" />
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export default function TheMenu() {
  return (
    <section className="themenu" id="menu" aria-labelledby="themenu-heading">
      <WordDrift />
      <div className="container themenu__inner">
        <p className="chapter-label chapter-label--night">Today's menu</p>
        <h2 className="display themenu__heading" id="themenu-heading">
          Menus change.<br />Ours <em>lives</em> where we do.
        </h2>
        <p className="themenu__copy">
          New bakes, seasonal fruit, weekend specials — our kitchen moves too
          fast for a webpage. For today's full menu and prices, check us on
          Zomato or just ask at the counter. We like that conversation.
        </p>
        <div className="themenu__ctas">
          <a href={CONTACT.zomatoMenu} target="_blank" rel="noopener noreferrer" className="btn btn--paper btn--lg">
            See the menu on Zomato
          </a>
          <a href={`tel:${CONTACT.phone}`} className="btn btn--outline btn--lg themenu__call">
            Or call {CONTACT.phoneDisplay}
          </a>
        </div>
        <div className="themenu__badges">
          <span className="veg-badge veg-badge--night">
            <span className="veg-badge__dot" />
            {NOTICES.eggless} · {NOTICES.vegetarian}
          </span>
        </div>
      </div>
      <WordDrift />
    </section>
  )
}
