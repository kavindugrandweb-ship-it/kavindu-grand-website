'use client'

import { useEffect, useMemo, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { categories, galleryItems } from '../data/galleryImages'
import { quotes } from '../data/siteContent'
import Page from '../components/Page'
import InnerPageHero from '../components/InnerPageHero'
import GalleryGrid from '../components/GalleryGrid'
import SectionHeading from '../components/SectionHeading'
import Quote from '../components/Quote'
import CallToAction from '../components/CallToAction'

export default function Gallery() {
  const [cat, setCat] = useState('all')
  const items = useMemo(() => (cat === 'all' ? galleryItems : galleryItems.filter((g) => g.category === cat)), [cat])
  useEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 150); return () => clearTimeout(t) }, [cat])

  return (
    <Page path="/gallery">
      <InnerPageHero eyebrow="Gallery" title="Moments from Kavindu *Grand*" text="Weddings, stages, celebrations and the hall itself, photographed at the venue." img={35} pos="50% 50%" trail={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]} />

      <section className="theme-dark relative bg-charcoal py-24 text-ivory md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <SectionHeading eyebrow="Photography" title="A Look at the *Celebrations*" text="Choose a category, then select any photo to view it larger." />
          <div role="group" aria-label="Filter photos" className="no-scrollbar -mx-6 mt-10 flex gap-2 overflow-x-auto px-6 pb-2 md:mx-0 md:flex-wrap md:px-0">
            {categories.map((c) => (
              <button key={c.key} type="button" aria-pressed={cat === c.key} onClick={() => setCat(c.key)} className={`min-h-11 shrink-0 border px-5 text-[0.78rem] font-semibold tracking-[0.12em] uppercase transition-colors duration-300 ${cat === c.key ? 'border-ruby bg-ruby text-ivory' : 'border-ivory/30 text-ivory hover:border-ivory'}`}>{c.label}</button>
            ))}
          </div>
          <p className="mt-5 text-sm text-ivory/65" aria-live="polite">{items.length} photographs</p>
          <GalleryGrid key={cat} items={items} className="mt-6" />
        </div>
      </section>

      <section className="theme-light bg-ivory py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14"><Quote text={quotes.together} cite="Kavindu Grand" /></div>
      </section>
      <CallToAction />
    </Page>
  )
}