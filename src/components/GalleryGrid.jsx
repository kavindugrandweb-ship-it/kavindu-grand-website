'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { imgDims, imgSet, imgSrc, ratio } from '../utils/img'
import { getLenis } from '../utils/scroll'

function Lightbox({ items, index, onClose, onStep }) {
  const closeRef = useRef(null)
  const it = items[index]

  useEffect(() => {
    const prev = document.activeElement
    closeRef.current?.focus()
    getLenis()?.stop()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
      if (e.key === 'Tab') { e.preventDefault(); closeRef.current?.focus() } // minimal focus trap: close button is the sole stop
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      getLenis()?.start()
      prev?.focus?.()
    }
  }, [onClose, onStep])

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[65] flex items-center justify-center bg-ink/95 p-3 md:p-10" onClick={onClose}>
      <button
        ref={closeRef}
        type="button"
        onClick={(e) => { e.stopPropagation(); onClose() }}
        aria-label="Close photo viewer"
        className="absolute right-3 top-3 z-20 inline-flex min-h-11 items-center gap-2 border border-ruby bg-ruby px-4 text-[0.74rem] font-semibold tracking-[0.14em] uppercase text-ivory transition-colors duration-200 hover:border-ruby-deep hover:bg-ruby-deep md:right-6 md:top-6"
      >
        <X size={18} strokeWidth={1.75} aria-hidden="true" />
        <span>Close</span>
      </button>
      <button type="button" onClick={(e) => { e.stopPropagation(); onStep(-1) }} aria-label="Previous photo" className="absolute left-2 top-1/2 z-20 grid size-12 -translate-y-1/2 place-items-center text-ivory hover:text-gold md:left-6">
        <ChevronLeft size={34} strokeWidth={1.25} />
      </button>
      <button type="button" onClick={(e) => { e.stopPropagation(); onStep(1) }} aria-label="Next photo" className="absolute right-2 top-1/2 z-20 grid size-12 -translate-y-1/2 place-items-center text-ivory hover:text-gold md:right-6">
        <ChevronRight size={34} strokeWidth={1.25} />
      </button>
      <figure className="flex max-h-full max-w-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <img
          key={it.id}
          src={imgSrc(it.id, 1400 <= imgDims(it.id).width ? 1400 : imgDims(it.id).width)}
          srcSet={imgSet(it.id)}
          sizes="90vw"
          {...imgDims(it.id)}
          alt={it.alt}
          className="max-h-[78dvh] w-auto max-w-[92vw] object-contain"
        />
        <figcaption className="mt-4 text-center text-sm text-ivory/80">{it.alt} <span className="text-ivory/50">({index + 1} / {items.length})</span></figcaption>
      </figure>
    </div>,
    document.body
  )
}

// Masonry-style grid of rectangular photos that opens in a lightbox. `items` = [{ id, alt }].
export default function GalleryGrid({ items, className = '' }) {
  const [open, setOpen] = useState(null)
  const step = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length])
  const close = useCallback(() => setOpen(null), [])
  return (
    <>
      <ul role="list" className={`columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4 ${className}`}>
        {items.map((g, i) => (
          <li key={g.id} className="mb-3 break-inside-avoid md:mb-4">
            <button type="button" onClick={() => setOpen(i)} aria-label={`View photo: ${g.alt}`} className="group relative block w-full overflow-hidden bg-ink">
              <img
                src={imgSrc(g.id, 700)}
                {...imgDims(g.id)}
                alt={g.alt}
                loading="lazy"
                decoding="async"
                style={{ aspectRatio: ratio(g.id) }}
                className="block h-auto w-full object-cover transition-[transform,filter] duration-[900ms] ease-lux group-hover:scale-[1.07] group-hover:brightness-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-wine/75 via-transparent to-transparent opacity-0 ring-1 ring-inset ring-gold/0 transition-all duration-500 group-hover:opacity-100 group-hover:ring-gold/45" />
              <span aria-hidden="true" className="absolute bottom-3 right-3 grid size-10 translate-y-2 place-items-center bg-ruby text-ivory opacity-0 transition-[transform,opacity] duration-500 ease-lux group-hover:translate-y-0 group-hover:opacity-100"><Expand size={17} strokeWidth={1.6} /></span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox items={items} index={open} onClose={close} onStep={step} />}
    </>
  )
}
