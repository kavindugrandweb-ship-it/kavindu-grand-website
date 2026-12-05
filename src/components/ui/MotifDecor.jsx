'use client'

// Decorative Sri Lankan heritage vector motifs (crown + laurel, lotus bloom, palm frond, sparkles).
// Rendered in currentColor so sections can tint them in gold, gold-ink, or ivory.

export function RoyalCrest({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 180"
      fill="currentColor"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Crown */}
      <path d="M74 66h72l8-34-24 18-20-26-20 26-24-18 8 34Zm2 8h68v10H76V74Z" />
      {/* Left laurel */}
      <path d="M98 156c-34-4-62-28-68-64-3-18 1-35 9-49-1 10 2 19 8 27-6-2-12-7-15-14 0 11 4 21 12 28-6-1-12-5-16-11 2 11 7 20 16 25-7 0-13-3-17-8 4 10 11 18 20 22-6 2-12 0-17-4 6 9 14 15 24 17-5 3-11 3-16 0 7 8 17 12 27 11l13 20Z" />
      {/* Right laurel */}
      <path d="M122 156c34-4 62-28 68-64 3-18-1-35-9-49 1 10-2 19-8 27 6-2 12-7 15-14 0 11-4 21-12 28 6-1 12-5 16-11-2 11-7 20-16 25 7 0 13-3 17-8-4 10-11 18-20 22 6 2 12 0 17-4-6 9-14 15-24 17 5 3 11 3 16 0-7 8-17 12-27 11l-13 20Z" />
      {/* Top lotus accent */}
      <path d="M110 14c4 7 6 13 6 19-3-3-6-5-6-5s-3 2-6 5c0-6 2-12 6-19Z" opacity="0.7" />
    </svg>
  )
}

export function LotusBloom({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 96"
      fill="currentColor"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path d="M60 12c9 14 14 27 14 40 0 12-6 21-14 27-8-6-14-15-14-27 0-13 5-26 14-40Z" />
      <path d="M35 28c11 8 19 19 22 33 2 10-1 19-7 24-11-3-20-11-23-23-3-11 0-23 8-34Z" opacity="0.82" />
      <path d="M85 28c-11 8-19 19-22 33-2 10 1 19 7 24 11-3 20-11 23-23 3-11 0-23-8-34Z" opacity="0.82" />
      <path d="M16 50c12 2 23 8 31 18 5 7 6 14 4 19-11 0-21-5-28-14-6-7-8-15-7-23Z" opacity="0.6" />
      <path d="M104 50c-12 2-23 8-31 18-5 7-6 14-4 19 11 0 21-5 28-14 6-7 8-15 7-23Z" opacity="0.6" />
    </svg>
  )
}

export function PalmFrond({ className = '' }) {
  return (
    <svg
      viewBox="0 0 100 120"
      fill="currentColor"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path d="M46 112c2-24 6-46 12-64-12 3-23 11-31 23 3-14 13-25 27-29-14-3-27 0-38 9 7-12 21-19 37-17-12-9-26-11-40-7 11-9 27-11 42-4-6-12-17-20-31-22 14-4 29 2 38 14 5-12 16-20 30-21-12 7-20 17-23 29 12-5 26-4 37 3-13-1-25 4-34 13 11-1 22 4 30 13-11-4-23-4-33 2 10 4 18 12 23 22-8-6-18-9-28-7-4 17-7 38-8 56h-11Z" />
    </svg>
  )
}

export function SparkleCluster({ className = '' }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="currentColor"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path d="M42 8c2 16 6 20 22 22-16 2-20 6-22 22-2-16-6-20-22-22 16-2 20-6 22-22Z" />
      <path d="M18 48c1 7 3 9 10 10-7 1-9 3-10 10-1-7-3-9-10-10 7-1 9-3 10-10Z" opacity="0.7" />
      <path d="M62 52c1 5 2 6 7 7-5 1-6 2-7 7-1-5-2-6-7-7 5-1 6-2 7-7Z" opacity="0.55" />
    </svg>
  )
}
