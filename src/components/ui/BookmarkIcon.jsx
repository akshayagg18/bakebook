/* BakeBook's signature bookmark — the brand's visual motif */
export default function BookmarkIcon({ size = 24, color = 'var(--color-brand)', className = '', style = {} }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 1.25)}
      viewBox="0 0 32 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path d="M0 0H32V40L16 30L0 40V0Z" fill={color} />
    </svg>
  )
}
