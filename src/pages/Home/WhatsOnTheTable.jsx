import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import SectionLabel from '../../components/ui/SectionLabel'
import './WhatsOnTheTable.css'

const CATEGORIES = [
  {
    id: 'hot-coffee',
    label: 'Hot Coffee',
    tagline: 'India\'s finest specialty beans',
    detail: 'Espresso · Latte · Flat White · Cappuccino',
    from: 120,
    icon: <CoffeeIcon />,
    color: '#7C4A2D',
    bg: '#FDF6EF',
  },
  {
    id: 'cold-coffee',
    label: 'Cold Coffee',
    tagline: 'Thick, creamy, and very caffeinated',
    detail: 'Frappé · Thick Cold Coffee · Vietnamese Coffee',
    from: 140,
    icon: <ColdDrinkIcon />,
    color: '#1A6980',
    bg: '#EBF7FA',
  },
  {
    id: 'fat-shakes',
    label: 'Fat Shakes',
    tagline: 'A pint of ice cream per shake',
    detail: 'Nutella · Biscoff · Chocolate · Caramel · more',
    from: 220,
    icon: <ShakeIcon />,
    color: '#6B3FA0',
    bg: '#F4EEFB',
  },
  {
    id: 'desserts',
    label: 'Desserts',
    tagline: 'Cheesecakes, mousse, and jars',
    detail: 'Biscoff Cheesecake · Tiramisu · Banoffee Jar',
    from: 150,
    icon: <DessertIcon />,
    color: '#A0522D',
    bg: '#FDF0E9',
  },
  {
    id: 'savoury',
    label: 'Savoury',
    tagline: 'Freshly baked breads daily',
    detail: 'Pan Grilled Sandwiches · Burritos · Cream Cheese Buns · Fries',
    from: 120,
    icon: <SandwichIcon />,
    color: '#2D6B3F',
    bg: '#EBF5EE',
  },
  {
    id: 'waffles',
    label: 'Belgian Waffles',
    tagline: 'Crispy outside, fluffy inside',
    detail: 'Nutella · Caramel · Salted Caramel · Blueberry',
    from: 180,
    icon: <WaffleIcon />,
    color: '#8C6914',
    bg: '#FBF5E6',
  },
]

function CategoryCard({ cat, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: (index % 3) * 0.07, ease: [0.2, 0, 0, 1] }}
    >
      <Link to={`/menu#${cat.id}`} className="table-card" style={{ '--card-bg': cat.bg, '--card-color': cat.color }}>
        <div className="table-card__icon" aria-hidden="true">
          {cat.icon}
        </div>
        <div className="table-card__body">
          <p className="table-card__label">{cat.label}</p>
          <p className="table-card__tagline">{cat.tagline}</p>
          <p className="table-card__detail">{cat.detail}</p>
        </div>
        <div className="table-card__footer">
          <span className="table-card__from">from ₹{cat.from}</span>
          <span className="table-card__arrow" aria-hidden="true">→</span>
        </div>
      </Link>
    </motion.div>
  )
}

export default function WhatsOnTheTable() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <section className="table-section section" aria-labelledby="table-heading">
      <div className="container">
        <div className="table-section__header" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
          >
            <SectionLabel>What we serve</SectionLabel>
          </motion.div>
          <motion.h2
            id="table-heading"
            className="table-section__heading"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.2, 0, 0, 1] }}
          >
            What's on the table
          </motion.h2>
          <motion.p
            className="table-section__sub"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.2, 0, 0, 1] }}
          >
            From your morning espresso to a late-afternoon waffle — there's always something good.
          </motion.p>
        </div>

        <div className="table-grid">
          {CATEGORIES.map((cat, i) => (
            <CategoryCard key={cat.id} cat={cat} index={i} />
          ))}
        </div>

        <div className="table-section__cta">
          <Link to="/menu" className="btn btn--secondary">
            See the full menu
          </Link>
        </div>
      </div>
    </section>
  )
}

/* SVG icons */
function CoffeeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
      <line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>
    </svg>
  )
}

function ColdDrinkIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 2h8l1 4H7L8 2z"/><path d="M7 6l1 16h8l1-16"/><line x1="10" y1="12" x2="14" y2="12"/>
    </svg>
  )
}

function ShakeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2C8 2 5 5 5 9v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9c0-4-3-7-7-7z"/>
      <path d="M9 2s0 2 1 3M15 2s0 2-1 3M12 14v4"/>
    </svg>
  )
}

function DessertIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/>
      <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2 1 2 1"/>
      <path d="M2 21h20"/>
      <path d="M7 8V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3"/>
    </svg>
  )
}

function SandwichIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 11l19-9-9 19-2-8-8-2z"/>
    </svg>
  )
}

function WaffleIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/>
    </svg>
  )
}
