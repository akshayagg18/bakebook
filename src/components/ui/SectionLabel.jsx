import BookmarkIcon from './BookmarkIcon'
import './SectionLabel.css'

export default function SectionLabel({ children, light = false }) {
  return (
    <div className={`section-label ${light ? 'section-label--light' : ''}`}>
      <BookmarkIcon size={10} color={light ? 'rgba(255,255,255,0.7)' : 'var(--color-brand)'} />
      <span className="section-label__text">{children}</span>
    </div>
  )
}
