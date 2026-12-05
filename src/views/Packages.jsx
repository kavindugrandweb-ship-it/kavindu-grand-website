'use client'

import { useState } from 'react'
import { Check, Eye, X } from 'lucide-react'
import { packages, quotes, site, steps } from '../data/siteContent'
import { asset } from '../utils/img'
import Page from '../components/Page'
import InnerPageHero from '../components/InnerPageHero'
import Img from '../components/ui/Img'
import Button from '../components/ui/Button'
import SectionHeading from '../components/SectionHeading'
import Quote from '../components/Quote'
import CallToAction from '../components/CallToAction'
import PackageBreakdown from '../components/sections/PackageBreakdown'
import CustomPackages from '../components/sections/CustomPackages'

const Point = ({ children, light }) => (
  <li className="flex items-start gap-3 text-[0.95rem] leading-snug">
    <span aria-hidden="true" className={`clip-diamond mt-[0.2rem] grid size-4 shrink-0 place-items-center ${light ? 'bg-gold text-ink' : 'bg-ruby text-ivory'}`}><Check size={10} strokeWidth={3} /></span>
    <span>{children}</span>
  </li>
)
const enquire = (p) => `/contact?type=${encodeURIComponent(p.type)}&package=${encodeURIComponent(p.title)}#enquiry`

export default function Packages() {
  const pkg = packages[0]
  const [flyerOpen, setFlyerOpen] = useState(false)

  return (
    <Page path="/packages">
      <InnerPageHero eyebrow="Wedding package" title="The Signature *Wedding* Package" text="All-inclusive hospitality for your wedding, hosted in our grand air-conditioned banquet hall for up to 600 guests." img={41} pos="50% 50%" trail={[{ label: 'Home', to: '/' }, { label: 'Packages' }]} />

      <section className="theme-light bg-ivory py-24 md:py-36">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Special offer" title="Everything Included for Your *Day*" text={`Our all-inclusive package for weddings, homecomings and large events of 200+ guests, with full access to Kavindu Grand’s ${site.capacity}-guest banquet hall.`} />
            {pkg.flyer && (
              <div data-reveal="">
                <button
                  type="button"
                  onClick={() => setFlyerOpen(true)}
                  className="btn btn-outline-dark"
                >
                  <Eye size={16} strokeWidth={1.6} aria-hidden="true" />
                  View Original Flyer
                </button>
              </div>
            )}
          </div>

          <article data-reveal="" className="theme-dark mt-14 grid overflow-hidden bg-charcoal text-ivory shadow-[0_30px_70px_-30px_rgb(11_11_13/0.45)] lg:grid-cols-12">
            <div className="group relative aspect-[4/3] overflow-hidden bg-ink lg:col-span-6 lg:aspect-auto lg:min-h-[34rem]">
              <Img id={pkg.img} alt={pkg.title} sizes="(min-width:1024px) 50vw, 100vw" pos={pkg.pos} className="transition-transform duration-[900ms] ease-lux group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
              <div className="absolute left-4 top-4 border border-gold/70 bg-midnight/90 px-3.5 py-1.5 text-[0.7rem] font-semibold tracking-[0.2em] text-gold uppercase backdrop-blur-sm">
                {pkg.subtitle}
              </div>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6 lg:p-12">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-gold/25 pb-6">
                <div>
                  <p className="ornament mb-3 !gap-3 text-[0.72rem] font-semibold tracking-[0.28em] uppercase"><i aria-hidden="true" /><span>All-inclusive package</span></p>
                  <h3 className="font-display text-[2.5rem] leading-none sm:text-5xl">{pkg.title}</h3>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-display text-3xl font-medium text-gold sm:text-4xl">{pkg.price}</p>
                  <p className="mt-1 text-xs tracking-[0.14em] text-ivory/70 uppercase">{pkg.priceNote}</p>
                </div>
              </div>
              <p className="mt-5 text-base leading-relaxed text-ivory/85">{pkg.lead}</p>
              <ul role="list" className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {pkg.points.map((pt) => <Point key={pt} light>{pt}</Point>)}
              </ul>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href={enquire(pkg)} variant="ruby">Enquire About This Package</Button>
                {pkg.flyer && (
                  <button
                    type="button"
                    onClick={() => setFlyerOpen(true)}
                    className="btn btn-outline-light"
                  >
                    <Eye size={16} strokeWidth={1.6} aria-hidden="true" />
                    View Package Flyer
                  </button>
                )}
              </div>
            </div>
          </article>
        </div>
      </section>

      {flyerOpen && pkg.flyer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Special Wedding Package Flyer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setFlyerOpen(false)}
        >
          <div className="relative max-h-[92vh] max-w-3xl overflow-auto border border-gold/40 bg-midnight p-2 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setFlyerOpen(false)}
              aria-label="Close flyer"
              className="absolute right-4 top-4 z-10 grid size-10 place-items-center border border-gold/50 bg-midnight/90 text-ivory transition-colors hover:bg-gold hover:text-ink"
            >
              <X size={20} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <img src={asset(pkg.flyer)} alt="Kavindu Grand Banquet Hall Special Wedding Package flyer" className="block h-auto max-h-[85vh] w-auto object-contain" />
          </div>
        </div>
      )}

      <PackageBreakdown />
      <CustomPackages />

      <section className="theme-dark bg-charcoal py-24 text-ivory md:py-36">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <SectionHeading eyebrow="How to enquire" title="From First Hello to *Your* Quote" />
          <ol role="list" className="mt-14 grid gap-10 md:grid-cols-3 md:gap-0">
            {steps.map((s, i) => (
              <li key={s.title} data-reveal="" data-delay={i * 0.1} className={`md:px-10 ${i ? 'md:border-l md:border-gold/30' : 'md:pl-0'}`}>
                <span aria-hidden="true" className="font-display text-[4.5rem] font-medium italic leading-none text-gold">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-display text-[1.9rem] leading-tight">{s.title}</h3>
                <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-[color:var(--muted)]">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="theme-light bg-ivory py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14"><Quote text={quotes.story} cite="Kavindu Grand" /></div>
      </section>

      <CallToAction title="Let Us Shape Your Package Around *You*" text="Tell us your date, your guests and your plans, and we will prepare a personal quote." />
    </Page>
  )
}
