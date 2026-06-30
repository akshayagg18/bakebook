import { Link } from 'react-router-dom'
import BookmarkIcon from './ui/BookmarkIcon'
import { CONTACT, NOTICES } from '../data/menu'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo" aria-label="BakeBook Bakery">
              <BookmarkIcon size={18} />
              <span className="footer__wordmark">BakeBook Bakery</span>
            </Link>
            <p className="footer__tagline">
              Dutch pancakes, celebration cakes, and great coffee —<br />
              made with care in Delhi.
            </p>
            <a
              href={CONTACT.instagram}
              className="footer__instagram"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow BakeBook Bakery on Instagram"
            >
              <InstagramIcon />
              {CONTACT.instagramHandle}
            </a>
          </div>

          {/* Links */}
          <nav className="footer__nav" aria-label="Footer navigation">
            <p className="footer__nav-heading">Explore</p>
            <ul>
              <li><Link to="/menu">Full Menu</Link></li>
              <li><Link to="/#dutch-pancakes">Dutch Pancakes</Link></li>
              <li><Link to="/#cakes">Celebration Cakes</Link></li>
              <li><Link to="/#visit">Visit Us</Link></li>
            </ul>
          </nav>

          {/* Contact */}
          <div className="footer__contact">
            <p className="footer__nav-heading">Get in touch</p>
            <address>
              <a href={CONTACT.mapsLink} target="_blank" rel="noopener noreferrer" className="footer__address">
                {CONTACT.address}
              </a>
              <a href={`tel:${CONTACT.phone}`} className="footer__phone">
                {CONTACT.phoneDisplay}
              </a>
              <a href={`mailto:${CONTACT.email}`} className="footer__email">
                {CONTACT.email}
              </a>
            </address>
          </div>
        </div>

        <div className="divider" />

        <div className="footer__bottom">
          <div className="footer__notices">
            <span className="veg-badge">
              <span className="veg-badge__dot" />
              {NOTICES.eggless} · {NOTICES.vegetarian}
            </span>
            <span className="footer__notice-text">
              {NOTICES.taxes} · {NOTICES.availability} · {NOTICES.seasonal}
            </span>
          </div>
          <p className="footer__copy">
            © {year} BakeBook Bakery
          </p>
        </div>
      </div>
    </footer>
  )
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
    </svg>
  )
}
