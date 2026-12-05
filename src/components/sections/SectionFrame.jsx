'use client'

import Img from '../ui/Img'
import { Medallion } from '../ui/Ornament'

// Shared dark "night" frame: faint blurred photograph, wine and gold glow, medallion watermark.
// `flip` mirrors the glow so neighbouring sections do not look identical.
export default function SectionFrame({ id, bgId, flip = false, tone = 'midnight', children }) {
  // Full literal class strings so Tailwind can see them (never build these from fragments).
  const glow = flip
    ? 'absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,rgb(142_13_20/0.45),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgb(212_175_55/0.14),transparent_50%),linear-gradient(180deg,rgb(15_10_11/0.9),rgb(15_10_11/0.96))]'
    : 'absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_0%,rgb(142_13_20/0.45),transparent_55%),radial-gradient(ellipse_at_100%_100%,rgb(212_175_55/0.14),transparent_50%),linear-gradient(180deg,rgb(15_10_11/0.9),rgb(15_10_11/0.96))]'
  return (
    <section id={id} className={`theme-dark relative isolate overflow-hidden border-t border-gold/20 ${tone === 'charcoal' ? 'bg-charcoal' : 'bg-midnight'} py-24 text-ivory md:py-36`}>
      {bgId != null && <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden"><Img id={bgId} alt="" sizes="100vw" pos="50% 50%" className="scale-110 opacity-[0.14] blur-[2px]" /></div>}
      <div aria-hidden="true" className={glow} />
      <Medallion className={`pointer-events-none absolute -top-24 -z-10 w-[28rem] text-gold/[0.07] ${flip ? '-left-28' : '-right-28'}`} />
      <div className="mx-auto max-w-[1400px] px-6 md:px-14">{children}</div>
    </section>
  )
}
