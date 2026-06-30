import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionLabel from '../../components/ui/SectionLabel'
import BookmarkIcon from '../../components/ui/BookmarkIcon'
import { CONTACT } from '../../data/menu'
import './Contact.css'

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay, ease: [0.2, 0, 0, 1] }}
    >{children}</motion.div>
  )
}

export default function Contact() {
  return (
    <section className="contact section" id="visit" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact__layout">
          {/* Left: Text */}
          <div className="contact__copy">
            <FadeIn>
              <SectionLabel>Find us</SectionLabel>
            </FadeIn>
            <FadeIn delay={0.06}>
              <h2 className="contact__heading" id="contact-heading">
                Drop in for pancakes.<br />Stay for coffee.
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="contact__desc">
                We're in Rishabh Vihar, Anand Vihar, Delhi. Come find us —
                we'll have something warm waiting.
              </p>
            </FadeIn>

            <FadeIn delay={0.14}>
              <div className="contact__cards">
                {/* Address */}
                <a
                  href={CONTACT.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card"
                >
                  <div className="contact-card__icon">
                    <MapPinIcon />
                  </div>
                  <div>
                    <p className="contact-card__label">Address</p>
                    <p className="contact-card__value">{CONTACT.address}</p>
                    <p className="contact-card__action">Open in Maps →</p>
                  </div>
                </a>

                {/* Phone */}
                <a href={`tel:${CONTACT.phone}`} className="contact-card">
                  <div className="contact-card__icon">
                    <PhoneIcon />
                  </div>
                  <div>
                    <p className="contact-card__label">Call us</p>
                    <p className="contact-card__value">{CONTACT.phoneDisplay}</p>
                    <p className="contact-card__action">Tap to call →</p>
                  </div>
                </a>

                {/* Email */}
                <a href={`mailto:${CONTACT.email}`} className="contact-card">
                  <div className="contact-card__icon">
                    <MailIcon />
                  </div>
                  <div>
                    <p className="contact-card__label">Email (cake enquiries)</p>
                    <p className="contact-card__value">{CONTACT.email}</p>
                    <p className="contact-card__action">Send a message →</p>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card"
                >
                  <div className="contact-card__icon">
                    <InstagramIcon />
                  </div>
                  <div>
                    <p className="contact-card__label">Instagram</p>
                    <p className="contact-card__value">{CONTACT.instagramHandle}</p>
                    <p className="contact-card__action">Follow us →</p>
                  </div>
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Right: Map-like card */}
          <FadeIn delay={0.15}>
            <div className="contact__map-card" aria-hidden="true">
              {/* Stylised location card */}
              <div className="contact__map-bg">
                <div className="contact__map-lines">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="contact__map-line contact__map-line--h" style={{ top: `${16 + i * 14}%` }} />
                  ))}
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="contact__map-line contact__map-line--v" style={{ left: `${10 + i * 20}%` }} />
                  ))}
                </div>

                {/* Pin */}
                <div className="contact__pin">
                  <div className="contact__pin-inner">
                    <BookmarkIcon size={28} />
                  </div>
                  <div className="contact__pin-shadow" />
                </div>

                {/* Label */}
                <div className="contact__map-label">
                  <strong>BakeBook Bakery</strong>
                  <span>Rishabh Vihar, Delhi</span>
                </div>
              </div>

              <a
                href={CONTACT.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary contact__directions-btn"
              >
                Get directions
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

function MapPinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
    </svg>
  )
}
