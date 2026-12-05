'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { MessageCircle, Phone, Plus } from 'lucide-react'
import gsap from 'gsap'
import { faqs, site, tel } from '../data/siteContent'
import { whatsappUrl } from '../utils/contact'
import SectionHeading from './SectionHeading'

function Item({ f, open, onToggle, index }) {
  const panel = useRef(null)
  const icon = useRef(null)
  const first = useRef(true)

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const d = reduce || first.current ? 0 : 0.65
    first.current = false
    gsap.to(panel.current, { height: open ? 'auto' : 0, duration: d, ease: 'expo.out' })
    gsap.to(icon.current, { rotate: open ? 135 : 0, duration: d ? 0.5 : 0, ease: 'power3.out' })
  }, [open])

  return (
    <div data-reveal="" data-delay={Math.min(index, 4) * 0.05} className="border-b border-ink/20">
      <h3>
        <button type="button" id={`faq-q-${index}`} aria-expanded={open} aria-controls={`faq-a-${index}`} onClick={onToggle} className="group flex w-full items-center justify-between gap-6 py-5 text-left md:py-6">
          <span className={`font-display text-[1.45rem] leading-[1.15] transition-colors duration-300 md:text-[1.8rem] ${open ? 'text-ruby' : 'text-ink group-hover:text-ruby'}`}>{f.q}</span>
          <span aria-hidden="true" className="clip-diamond grid size-10 shrink-0 place-items-center bg-ink text-ivory transition-colors duration-300 group-hover:bg-ruby"><span ref={icon} className="grid"><Plus size={18} strokeWidth={1.75} /></span></span>
        </button>
      </h3>
      <div ref={panel} id={`faq-a-${index}`} role="region" aria-labelledby={`faq-q-${index}`} className="h-0 overflow-hidden">
        <p className="max-w-2xl pb-6 text-[1rem] leading-[1.8] text-[color:var(--muted)]">{f.a}</p>
      </div>
    </div>
  )
}

export default function FAQAccordion({ id = 'faq' }) {
  const [open, setOpen] = useState(0)
  return (
    <section id={id} className="theme-light relative bg-ivory py-24 md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:px-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading eyebrow="FAQ" title="Questions, *Answered*" text="Cannot find what you need? Speak to the team directly." />
            <div data-reveal="" className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a href={tel(site.contact.phone)} className="btn btn-dark"><Phone size={16} strokeWidth={1.75} aria-hidden="true" /><span>Call Us</span></a>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark"><MessageCircle size={16} strokeWidth={1.75} aria-hidden="true" /><span>WhatsApp</span></a>
            </div>
          </div>
        </div>
        <div className="border-t border-ink/20 lg:col-span-8">
          {faqs.map((f, i) => <Item key={f.q} f={f} index={i} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />)}
        </div>
      </div>
    </section>
  )
}
