import { useEffect, useState } from 'react'
import BookmarkIcon from './ui/BookmarkIcon'
import { CONTACT } from '../data/business'
import './Nav.css'

const LINKS = [
  { label: 'What we bake', href: '#world' },
  { label: 'Cakes', href: '#cakes' },
  { label: 'Menu', href: '#menu' },
  { label: 'Visit', href: '#visit' },
]

export default function Nav() {
  /* the nav floats transparent over the dark film, then settles
     onto paper once the story has been scrolled through */
  const [overFilm, setOverFilm] = useState(true)

  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      const story = document.getElementById('story')
      setOverFilm(story ? story.getBoundingClientRect().bottom > 64 : false)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check) }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <header className={`nav ${overFilm ? 'nav--film' : 'nav--paper'}`} role="banner">
      <div className="nav__inner container container--wide">
        <a href="#story" className="nav__logo" aria-label="BakeBook Bakery — back to top">
          <BookmarkIcon size={18} color="var(--color-brand)" />
          <span className="nav__wordmark">BakeBook <em>Bakery</em></span>
        </a>

        <nav className="nav__links" aria-label="Main navigation">
          {LINKS.map(({ label, href }) => (
            <a key={href} href={href} className="nav__link">{label}</a>
          ))}
        </nav>

        <a
          href={`tel:${CONTACT.phone}`}
          className={`btn nav__cta ${overFilm ? 'btn--paper' : 'btn--ink'}`}
          aria-label={`Call BakeBook Bakery at ${CONTACT.phoneDisplay}`}
        >
          Call us
        </a>
      </div>
    </header>
  )
}
