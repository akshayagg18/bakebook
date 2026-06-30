import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import BookmarkIcon from '../../components/ui/BookmarkIcon'
import { MENU_CATEGORIES, NOTICES, CONTACT } from '../../data/menu'
import './MenuPage.css'

const NAV_ITEMS = MENU_CATEGORIES.map(c => ({ id: c.id, label: c.label }))

/* ── Category rail ── */
function CategoryRail({ active, onSelect }) {
  const railRef = useRef(null)

  useEffect(() => {
    const el = railRef.current?.querySelector(`[data-id="${active}"]`)
    el?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [active])

  return (
    <nav className="menu-rail" ref={railRef} aria-label="Menu categories">
      {NAV_ITEMS.map(item => (
        <button
          key={item.id}
          data-id={item.id}
          className={`menu-rail__btn ${active === item.id ? 'menu-rail__btn--active' : ''}`}
          onClick={() => onSelect(item.id)}
          aria-current={active === item.id ? 'true' : undefined}
        >
          {item.id === 'dutch-pancakes' && (
            <BookmarkIcon size={10} color={active === item.id ? 'var(--color-on-brand)' : 'var(--color-brand)'} />
          )}
          {item.label}
        </button>
      ))}
    </nav>
  )
}

/* ── Item card / row ── */
function MenuItem({ item }) {
  return (
    <div className="menu-item">
      <div className="menu-item__body">
        <div className="menu-item__name-row">
          <span className="menu-item__name">{item.name}</span>
          {item.note && <span className="tag">{item.note}</span>}
          {item.isNew && <span className="tag tag--new">New</span>}
        </div>
        {item.description && (
          <p className="menu-item__desc">{item.description}</p>
        )}
        {/* Variants (e.g. sandwich options, bun options) */}
        {item.variants && item.variants.length > 0 && (
          <ul className="menu-item__variants">
            {item.variants.map(v => (
              <li key={v.name} className="menu-variant">
                <span className="menu-variant__name">
                  {v.isNew && <span className="tag tag--new">New</span>}
                  {v.name}
                </span>
                {v.description && <span className="menu-variant__desc">{v.description}</span>}
                {v.price != null && (
                  <span className="menu-variant__price">₹{v.price}</span>
                )}
              </li>
            ))}
          </ul>
        )}
        {/* Flavours list (pancakes, coffee, shakes) */}
        {item.flavours && Array.isArray(item.flavours) && item.flavours.length > 0 && (
          <div className="menu-item__flavours">
            {item.flavours.map(f => (
              <span key={typeof f === 'string' ? f : f.name} className="menu-item__flavour-chip">
                {typeof f === 'string' ? f : f.name}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="menu-item__price-col">
        {item.price != null && (
          <span className="menu-item__price">₹{item.price}</span>
        )}
        {item.priceRange && (
          <span className="menu-item__price">₹{item.priceRange}</span>
        )}
      </div>
    </div>
  )
}

/* ── Addons block ── */
function AddonsBlock({ addons, label = 'Add-ons' }) {
  if (!addons?.length) return null
  return (
    <div className="menu-addons">
      <p className="menu-addons__label">{label}</p>
      <div className="menu-addons__grid">
        {addons.map(a => (
          <div key={a.name} className="menu-addons__item">
            <span className="menu-addons__name">{a.name}</span>
            <span className="menu-addons__price">+₹{a.price}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Favourites block ── */
function FavouritesBlock({ items }) {
  if (!items?.length) return null
  return (
    <div className="menu-favs">
      <p className="menu-favs__label">Our favourites</p>
      <div className="menu-favs__grid">
        {items.map(f => (
          <div key={f.name} className="menu-favs__item">
            <span>{f.name}</span>
            <span className="menu-favs__price">₹{f.price}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Category section ── */
function CategorySection({ cat, sectionRef }) {
  return (
    <section
      id={cat.id}
      className={`menu-category ${cat.signature ? 'menu-category--signature' : ''}`}
      ref={sectionRef}
      aria-labelledby={`cat-${cat.id}-heading`}
    >
      <div className="menu-category__header">
        <div className="menu-category__label-row">
          {cat.signature && <BookmarkIcon size={14} />}
          <h2 id={`cat-${cat.id}-heading`} className="menu-category__heading">
            {cat.label}
          </h2>
          {cat.signature && <span className="tag tag--brand">Signature</span>}
        </div>
        {cat.description && (
          <p className="menu-category__desc">{cat.description}</p>
        )}
        {cat.note && (
          <p className="menu-category__note">{cat.note}</p>
        )}
        {/* Coffee flavour note */}
        {cat.flavours && !Array.isArray(cat.flavours) && (
          <div className="menu-category__flavours-note">
            <span className="menu-category__flavour-label">
              {cat.flavours.label} — +₹{cat.flavours.price} each
            </span>
            <div className="menu-category__flavour-chips">
              {cat.flavours.options.map(f => (
                <span key={f} className="menu-item__flavour-chip">{f}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="menu-category__items">
        {cat.items.map(item => (
          <MenuItem key={item.name} item={item} />
        ))}
      </div>

      <FavouritesBlock items={cat.favourites} />
      <AddonsBlock addons={cat.addons} />
    </section>
  )
}

/* ── Main page ── */
export default function MenuPage() {
  const [activeId, setActiveId] = useState(MENU_CATEGORIES[0].id)
  const sectionRefs = useRef({})
  const location = useLocation()
  const isScrolling = useRef(false)

  /* scroll-spy */
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        if (isScrolling.current) return
        entries.forEach(e => {
          if (e.isIntersecting && e.intersectionRatio > 0.2) {
            setActiveId(e.target.id)
          }
        })
      },
      { rootMargin: '-10% 0px -60% 0px', threshold: [0.2] }
    )
    Object.values(sectionRefs.current).forEach(el => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])

  /* jump to hash on load */
  useEffect(() => {
    const hash = location.hash.slice(1)
    if (hash && sectionRefs.current[hash]) {
      setTimeout(() => {
        sectionRefs.current[hash]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    }
  }, [location.hash])

  const handleRailSelect = (id) => {
    setActiveId(id)
    isScrolling.current = true
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setTimeout(() => { isScrolling.current = false }, 800)
  }

  return (
    <main id="main-content" className="menu-page">
      {/* Page header */}
      <div className="menu-page__header">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
          >
            <p className="eyebrow">BakeBook Bakery</p>
            <h1 className="menu-page__title">Menu</h1>
            <div className="menu-page__notices">
              <span className="veg-badge">
                <span className="veg-badge__dot" />
                {NOTICES.eggless} · {NOTICES.vegetarian}
              </span>
              <span className="menu-page__notice-sep" aria-hidden="true">·</span>
              <span className="menu-page__notice">{NOTICES.taxes}</span>
              <span className="menu-page__notice-sep" aria-hidden="true">·</span>
              <span className="menu-page__notice">{NOTICES.availability}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Sticky rail */}
      <div className="menu-rail-wrap">
        <div className="container">
          <CategoryRail active={activeId} onSelect={handleRailSelect} />
        </div>
      </div>

      {/* Content */}
      <div className="container">
        <div className="menu-page__body">
          {MENU_CATEGORIES.map(cat => (
            <CategorySection
              key={cat.id}
              cat={cat}
              sectionRef={el => { sectionRefs.current[cat.id] = el }}
            />
          ))}

          {/* Footer note */}
          <div className="menu-page__footer-note">
            <div className="divider" />
            <p>
              ** Subject to availability · * Seasonal · Prices inclusive of all taxes.
              All our products are 100% eggless and vegetarian.
            </p>
            <p>
              For cake enquiries:{' '}
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              {' '}·{' '}
              <a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneDisplay}</a>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
