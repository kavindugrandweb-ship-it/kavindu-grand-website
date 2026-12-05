'use client'

import { MessageCircle } from 'lucide-react'
import { asset } from '../utils/img'
import { whatsappUrl } from '../utils/contact'
import Button from './ui/Button'
import SplitHeading from './ui/SplitHeading'

// Full-width image call to action that closes most pages.
export default function CallToAction({
  title = 'Reserve Your Date at Kavindu *Grand*',
  text = 'Dates for weddings and receptions are chosen early. Tell us yours and your guest count, and we will reply with availability and a personal quote.',
  primary = { label: 'Check Your Date', to: '/contact#enquiry' },
}) {
  return (
    <section className="theme-dark relative isolate flex min-h-[78svh] items-center overflow-hidden bg-ink py-28 text-ivory">
      <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet={asset('cta-mobile.webp')} />
          <img data-parallax="50" src={asset('cta-1400.webp')} srcSet={`${asset('cta-1400.webp')} 1400w, ${asset('cta-2000.webp')} 2000w`} sizes="100vw" width="1761" height="1263" alt="" loading="lazy" className="h-full w-full object-cover object-[50%_45%] lg:h-[118%]" />
        </picture>
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(46_4_8/0.94),rgb(74_7_12/0.62)_55%,rgb(11_11_13/0.45))]" />
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-14">
        <SplitHeading text={title} className="max-w-4xl text-[2.5rem] leading-[1.06] md:text-6xl lg:text-[4.2rem]" />
        <p data-reveal="" className="mt-6 max-w-[32rem] text-base leading-relaxed text-ivory/85 md:text-lg">{text}</p>
        <div data-reveal="" className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href={primary.to} variant="ruby">{primary.label}</Button>
          <Button href={whatsappUrl()} variant="outline-light" arrow={false} external>
            <span className="inline-flex items-center gap-2"><MessageCircle size={17} strokeWidth={1.75} aria-hidden="true" />WhatsApp Us</span>
          </Button>
        </div>
      </div>
    </section>
  )
}
