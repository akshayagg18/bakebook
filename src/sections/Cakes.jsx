import { motion } from 'framer-motion'
import BookmarkIcon from '../components/ui/BookmarkIcon'
import { CONTACT } from '../data/business'
import './Cakes.css'

/* ============================================================
   Cakes — made-to-order celebration cakes. The business here
   is the conversation (flavours, sizes, designs), so the
   section drives calls and emails, not price tables.
   ============================================================ */

export default function Cakes() {
  return (
    <section className="cakes section" id="cakes" aria-labelledby="cakes-heading">
      <div className="container">
        <div className="cakes__grid">
          <motion.div
            className="cakes__media"
            initial={{ opacity: 0, y: 40, rotate: -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring', damping: 22, stiffness: 120 }}
          >
            <img
              src="/images/cakes-hero.jpg"
              alt="A chocolate celebration cake topped with strawberries, blueberries and gold chocolate spheres"
              loading="lazy"
              width="640"
              height="480"
            />
            <div className="cakes__media-tab" aria-hidden="true">
              <BookmarkIcon size={16} color="#fff" />
              <span>eggless, always</span>
            </div>
          </motion.div>

          <div className="cakes__body">
            <p className="chapter-label">Made to order</p>
            <h2 className="display cakes__heading" id="cakes-heading">
              Cakes worth<br /><em>celebrating.</em>
            </h2>
            <p className="cakes__copy">
              Whole cakes, made to order for birthdays, anniversaries and
              every excuse in between. Classic chocolate, Biscoff cream,
              fresh fruit, triple mousse — and custom designs when you have
              something particular in mind.
            </p>
            <p className="cakes__copy cakes__copy--dim">
              Tell us the occasion, the flavours you love and how many people
              you're feeding — we'll take it from there. Advance orders
              recommended.
            </p>
            <div className="cakes__ctas">
              <a href={`tel:${CONTACT.phone}`} className="btn btn--primary btn--lg">Call about a cake</a>
              <a href={`mailto:${CONTACT.email}?subject=Cake%20enquiry`} className="btn btn--outline btn--lg">Email an enquiry</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
