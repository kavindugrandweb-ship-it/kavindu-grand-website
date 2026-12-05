'use client'

// Vector cliparts drawn in currentColor so any section can tint them.

// Horizontal divider: hairline, small lotus and diamonds. Used between a heading and its content.
export function OrnamentDivider({ className = '' }) {
  return (
    <svg viewBox="0 0 320 28" fill="none" aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <path d="M0 14h118" stroke="currentColor" strokeWidth="1" opacity=".7" />
      <path d="M202 14h118" stroke="currentColor" strokeWidth="1" opacity=".7" />
      <path d="M160 3c4 5 6 9 6 13-2-1.6-4-2.4-6-2.4S156 15.4 154 16c0-4 2-8 6-13Z" fill="currentColor" />
      <path d="M160 25c-4-4-6-7-6-10 2 1 4 1.6 6 1.6s4-.6 6-1.6c0 3-2 6-6 10Z" fill="currentColor" opacity=".55" />
      <path d="M139 14l5-5 5 5-5 5-5-5Zm32 0l5-5 5 5-5 5-5-5Z" fill="currentColor" opacity=".85" />
      <circle cx="124" cy="14" r="2" fill="currentColor" />
      <circle cx="196" cy="14" r="2" fill="currentColor" />
    </svg>
  )
}

// Corner flourish: a curled tip that sits in the corner of a frame. Rotate with CSS for other corners.
export function CornerFlourish({ className = '' }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <path d="M2 78V22C2 10 10 2 22 2h56" stroke="currentColor" strokeWidth="1" />
      <path d="M12 78V28c0-9 7-16 16-16h50" stroke="currentColor" strokeWidth=".6" opacity=".55" />
      <path d="M22 22c0-6 4-10 10-10-1 5-5 9-10 10Z" fill="currentColor" />
      <circle cx="2" cy="2" r="2.5" fill="currentColor" />
    </svg>
  )
}

// Eight-petal kolam medallion. A quiet background watermark for dark panels.
export function Medallion({ className = '' }) {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45)
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <circle cx="100" cy="100" r="96" stroke="currentColor" strokeWidth=".8" />
      <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth=".8" />
      <circle cx="100" cy="100" r="14" stroke="currentColor" strokeWidth=".8" />
      {petals.map((a) => (
        <path key={a} transform={`rotate(${a} 100 100)`} d="M100 30c10 14 14 26 0 56-14-30-10-42 0-56Z" stroke="currentColor" strokeWidth=".8" />
      ))}
      {petals.map((a) => (
        <circle key={`d${a}`} transform={`rotate(${a + 22.5} 100 100)`} cx="100" cy="12" r="2" fill="currentColor" />
      ))}
    </svg>
  )
}
