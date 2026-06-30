import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import BookmarkIcon from './ui/BookmarkIcon'
import { CONTACT } from '../data/menu'
import './Nav.css'

const NAV_LINKS = [
  { label: 'Menu',           to: '/menu' },
  { label: 'Dutch Pancakes', to: '/#dutch-pancakes' },
  { label: 'Cakes',          to: '/#cakes' },
  { label: 'Visit Us',       to: '/#visit' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleHashLink = (e, to) => {
    if (to.startsWith('/#')) {
      e.preventDefault()
      const id = to.slice(2)
      if (location.pathname !== '/') {
        window.location.href = to
        return
      }
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`} role="banner">
        <div className="nav__inner container">
          {/* Logo */}
          <Link to="/" className="nav__logo" aria-label="BakeBook Bakery — home">
            <BookmarkIcon size={20} />
            <span className="nav__wordmark">
              <span className="nav__wordmark-main">BakeBook</span>
              <span className="nav__wordmark-sub">Bakery</span>
            </span>
          </Link>

          {/* Desktop links */}
          <nav className="nav__links" aria-label="Main navigation">
            {NAV_LINKS.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className={`nav__link ${location.pathname === to ? 'nav__link--active' : ''}`}
                onClick={(e) => handleHashLink(e, to)}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <a
            href={`tel:${CONTACT.phone}`}
            className="btn btn--primary nav__cta"
            aria-label={`Call BakeBook Bakery at ${CONTACT.phoneDisplay}`}
          >
            Call BakeBook
          </a>

          {/* Mobile hamburger */}
          <button
            className={`nav__hamburger ${menuOpen ? 'nav__hamburger--open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="nav__mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <nav className="nav__mobile-links" aria-label="Mobile navigation">
              {NAV_LINKS.map(({ label, to }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.18 }}
                >
                  <Link
                    to={to}
                    className="nav__mobile-link"
                    onClick={(e) => { handleHashLink(e, to); setMenuOpen(false) }}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.04, duration: 0.18 }}
              >
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="btn btn--primary nav__mobile-cta"
                  onClick={() => setMenuOpen(false)}
                >
                  Call BakeBook
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
