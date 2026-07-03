import BookmarkIcon from './ui/BookmarkIcon'
import { CONTACT, NOTICES } from '../data/business'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#story" className="footer__logo" aria-label="BakeBook Bakery — back to top">
              <BookmarkIcon size={18} color="var(--color-brand)" />
              <span>BakeBook <em>Bakery</em></span>
            </a>
            <p className="footer__tagline">
              Small pancakes, big flavour.<br />
              Dutch pancakes, cakes and coffee in Anand Vihar, Delhi.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            <p className="footer__heading">Explore</p>
            <ul>
              <li><a href="#story">Dutch pancakes</a></li>
              <li><a href="#world">What we bake</a></li>
              <li><a href="#cakes">Cakes</a></li>
              <li><a href="#menu">Today's menu</a></li>
              <li><a href="#visit">Visit us</a></li>
            </ul>
          </nav>

          <div className="footer__contact">
            <p className="footer__heading">Get in touch</p>
            <address>
              <a href={CONTACT.mapsLink} target="_blank" rel="noopener noreferrer">{CONTACT.address}</a>
              <a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneDisplay}</a>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">{CONTACT.instagramHandle}</a>
            </address>
          </div>
        </div>

        <div className="footer__bottom">
          <span className="veg-badge veg-badge--night">
            <span className="veg-badge__dot" />
            {NOTICES.eggless} · {NOTICES.vegetarian}
          </span>
          <p className="footer__copy">© {year} BakeBook Bakery</p>
        </div>
      </div>
    </footer>
  )
}
