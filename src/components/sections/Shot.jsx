'use client'

import Img from '../ui/Img'

// Captioned photograph tile used by the outdoor and hall mosaics. Wipe-in reveal, slow hover zoom.
export default function Shot({ p, className = '', sizes }) {
  return (
    <figure className={`shot relative m-0 overflow-hidden bg-ink ${className}`}>
      <div data-img-reveal="" className="absolute inset-0"><div data-img-inner="" className="h-full"><Img id={p.id} alt={p.alt} sizes={sizes} pos={p.pos} /></div></div>
      <figcaption className="shot-cap">{p.caption}</figcaption>
    </figure>
  )
}
