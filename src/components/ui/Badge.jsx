'use client'

// Octagonal clip-path icon badge with a gold keyline. `bg` sets the inner fill.
export default function Badge({ icon: Icon, bg = 'var(--color-midnight)', fg, size = 22, className = '' }) {
  return (
    <span className={`badge-oct ${className}`} style={{ '--badge-bg': bg, ...(fg ? { '--badge-fg': fg } : {}) }} aria-hidden="true">
      <Icon size={size} strokeWidth={1.4} />
    </span>
  )
}
