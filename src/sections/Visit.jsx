import { motion } from 'framer-motion'
import { CONTACT } from '../data/business'
import './Visit.css'

/* ============================================================
   Visit — the last chapter ends where the real story starts:
   the white building with the blue bookmark on the balcony.
   ============================================================ */

const CARDS = [
  {
    label: 'Address',
    value: CONTACT.address,
    action: 'Open in Maps →',
    href: CONTACT.mapsLink,
    external: true,
  },
  {
    label: 'Call us',
    value: CONTACT.phoneDisplay,
    action: 'Tap to call →',
    href: `tel:${CONTACT.phone}`,
  },
  {
    label: 'Cake enquiries',
    value: CONTACT.email,
    action: 'Send a message →',
    href: `mailto:${CONTACT.email}`,
  },
  {
    label: 'Instagram',
    value: CONTACT.instagramHandle,
    action: 'Follow along →',
    href: CONTACT.instagram,
    external: true,
  },
]

export default function Visit() {
  return (
    <section className="visit section" id="visit" aria-labelledby="visit-heading">
      <div className="container">
        <div className="visit__grid">
          <motion.div
            className="visit__media"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.2, 0, 0, 1] }}
          >
            <img
              src="/images/photo1.jpg"
              alt="The BakeBook Bakery storefront in Rishabh Vihar — white building, blue door, plants out front"
              loading="lazy"
              width="680"
              height="900"
            />
          </motion.div>

          <div className="visit__body">
            <p className="chapter-label">Find us</p>
            <h2 className="display visit__heading" id="visit-heading">
              Look for the<br /><em>blue bookmark.</em>
            </h2>
            <p className="visit__copy">
              A white building in Rishabh Vihar with plants out front and our
              bookmark on the balcony. Come for the pancakes; the coffee will
              talk you into staying.
            </p>

            <div className="visit__cards">
              {CARDS.map((card) => (
                <a
                  key={card.label}
                  href={card.href}
                  className="visit__card"
                  {...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="visit__card-label">{card.label}</span>
                  <span className="visit__card-value">{card.value}</span>
                  <span className="visit__card-action">{card.action}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
