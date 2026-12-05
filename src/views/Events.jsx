'use client'

import { Fragment } from 'react'
import { Trees, Briefcase, Cake, CalendarHeart, Check, Gem, Heart, PartyPopper, Sparkles, Users, Wine } from 'lucide-react'
import { events, quotes, site } from '../data/siteContent'
import Link from '../components/ui/AppLink'
import Page from '../components/Page'
import InnerPageHero from '../components/InnerPageHero'
import Img from '../components/ui/Img'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import SplitHeading from '../components/ui/SplitHeading'
import SectionHeading from '../components/SectionHeading'
import Quote from '../components/Quote'
import CallToAction from '../components/CallToAction'
import { CornerFlourish, Medallion, OrnamentDivider } from '../components/ui/Ornament'

const eventIcons = { Heart, Wine, Sparkles, Gem, Cake, Briefcase, CalendarHeart, PartyPopper, Trees }

// Designed panel for occasions without a photograph. It is built to look intentional, not like a missing image:
// wine gradient, lattice, gold chamfered keyline, a large watermark icon and the key facts.
function EventPanel({ Icon, e }) {
  return (
    <div className="gold-frame chamfer">
      <div className="gold-frame__in relative isolate flex aspect-[4/3] flex-col justify-between overflow-hidden bg-garnet p-7 md:p-10">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,rgb(212_175_55/0.25),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgb(142_13_20/0.7),transparent_60%)]" />
        <div aria-hidden="true" className="lattice absolute inset-0 -z-10 opacity-80" />
        <Medallion className="absolute -right-16 -top-16 -z-10 w-72 text-gold/[0.12]" />
        <Icon aria-hidden="true" strokeWidth={0.7} className="pointer-events-none absolute -bottom-10 -left-8 -z-10 size-[17rem] text-gold opacity-[0.09]" />
        <CornerFlourish className="absolute left-4 top-4 w-12 text-champagne/80 md:left-6 md:top-6 md:w-16" />
        <CornerFlourish className="absolute bottom-4 right-4 w-12 rotate-180 text-champagne/80 md:bottom-6 md:right-6 md:w-16" />
        <Badge icon={Icon} bg="var(--color-garnet)" size={26} className="!size-16 md:!size-20" />
        <div>
          <p className="font-display text-[2rem] font-normal italic leading-tight text-champagne md:text-[2.6rem]">{e.title}</p>
          <p className="mt-2 max-w-sm text-[0.95rem] leading-snug text-ivory/80">{e.setup}</p>
        </div>
      </div>
    </div>
  )
}

function EventRow({ e, i }) {
  const dark = i % 2 === 1
  const flip = i % 2 === 1
  const q = new URLSearchParams({ type: e.type })
  const href = `/contact?${q.toString()}#enquiry`
  const Icon = eventIcons[e.icon]
  const hasPhoto = e.photo !== false
  return (
    <section id={e.id} className={`${dark ? 'theme-dark bg-[linear-gradient(135deg,#151515,#2A0409_70%,#151515)] text-ivory' : 'theme-light bg-pearl text-ink'} relative isolate overflow-hidden py-20 md:py-28`}>
      {dark && <Medallion className="absolute -left-28 top-10 -z-10 hidden w-[26rem] text-gold/[0.06] lg:block" />}
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 md:px-14 lg:grid-cols-12 lg:gap-16">
        <div className={`relative ${hasPhoto ? 'pb-10' : ''} lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
          {hasPhoto ? (
            <>
              <span aria-hidden="true" className={`absolute ${flip ? '-left-3' : '-right-3'} -top-3 hidden h-[calc(100%-2.5rem)] w-full border ${dark ? 'border-gold/50' : 'border-gold'} sm:block`} />
              <div data-img-reveal="" className="corners relative aspect-[4/3] overflow-hidden bg-ink">
                <div data-img-inner="" className="h-full"><Img id={e.img} alt={`${e.title} at Kavindu Grand`} sizes="(min-width:1024px) 58vw, 100vw" pos={e.pos} /></div>
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgb(42_4_9/0.35),transparent_40%)]" />
              </div>
              <div data-img-reveal="" className={`absolute bottom-0 ${flip ? 'right-4 md:-right-6' : 'left-4 md:-left-6'} aspect-[4/5] w-[28%] overflow-hidden border-[6px] ${dark ? 'border-[#1d0306]' : 'border-pearl'} shadow-[0_20px_50px_-20px_rgb(11_11_13/0.5)]`}>
                <div data-img-inner="" className="h-full"><Img id={e.inset} alt="" sizes="20vw" pos={e.insetPos} /></div>
              </div>
            </>
          ) : (
            <EventPanel Icon={Icon} e={e} />
          )}
        </div>
        <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
          <div data-reveal="" className="flex items-center gap-4">
            {Icon && <Badge icon={Icon} bg={dark ? 'var(--color-garnet)' : '#EFE8D6'} fg={dark ? undefined : 'var(--color-ruby)'} size={22} className="!size-14" />}
            <span aria-hidden="true" className="hairline w-24" />
          </div>
          <SplitHeading text={e.title} className="mt-4 text-[2.2rem] leading-[1.1] md:text-[3rem]" />
          <div data-reveal="" className={`mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y py-3 text-[0.82rem] ${dark ? 'border-gold/30 text-champagne' : 'border-ink/15 text-ruby'}`}>
            <span className="inline-flex items-center gap-2 font-semibold"><Users size={14} strokeWidth={1.7} aria-hidden="true" />{e.capacity}</span>
            <span aria-hidden="true" className={`clip-diamond size-1.5 ${dark ? 'bg-gold/70' : 'bg-ruby/60'}`} />
            <span className={dark ? 'text-ivory/80' : 'text-ink/75'}>{e.setup}</span>
          </div>
          <p data-reveal="" className="mt-5 max-w-md text-base leading-[1.8] text-[color:var(--muted)] md:text-[1.02rem]">{e.text}</p>
          {e.highlights && (
            <ul data-reveal="" role="list" className="mt-5 grid gap-2.5">
              {e.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-[0.92rem] leading-snug">
                  <span aria-hidden="true" className={`clip-diamond mt-[0.22rem] grid size-4 shrink-0 place-items-center ${dark ? 'bg-gold text-ink' : 'bg-ruby text-ivory'}`}><Check size={10} strokeWidth={3} /></span>
                  <span className={dark ? 'text-ivory/90' : 'text-ink/85'}>{h}</span>
                </li>
              ))}
            </ul>
          )}
          <div data-reveal="" className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={href} variant={dark ? 'ruby' : 'dark'}>Check a date for {e.title.toLowerCase()}</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

// Jump bar: every occasion stays one tap away, photo or not.
function JumpBar() {
  return (
    <nav aria-label="Occasions" className="theme-light border-b border-gold/40 bg-pearl">
      <div className="mx-auto max-w-[1400px] px-6 md:px-14">
        <ul role="list" className="no-scrollbar flex gap-2 overflow-x-auto py-4 md:flex-wrap md:justify-center">
          {[...events, { id: 'outdoor', title: 'Outdoor Functions', icon: 'Trees' }].map((e) => {
            const Icon = eventIcons[e.icon]
            return (
              <li key={e.id} className="shrink-0">
                <Link href={e.id === 'outdoor' ? '/hall#outdoor' : `/events#${e.id}`} className="group inline-flex min-h-11 items-center gap-2 border border-ink/15 bg-ivory px-4 text-[0.88rem] text-ink transition-colors hover:border-ruby hover:bg-ruby hover:text-ivory">
                  {Icon && <Icon size={15} strokeWidth={1.6} className="text-ruby transition-colors group-hover:text-champagne" aria-hidden="true" />}
                  {e.title}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}

export default function Events() {
  return (
    <Page path="/events">
      <InnerPageHero eyebrow="Weddings & events" title="Every Occasion, Beautifully *Held*" text="From the wedding day itself to the gatherings that follow, one grand hall for the celebrations that bring families together." img={33} pos="55% 45%" trail={[{ label: 'Home', to: '/' }, { label: 'Events' }]} />
      <JumpBar />

      <section className="theme-light bg-pearl pb-4 pt-24 md:pt-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <Quote text={quotes.beginning} cite="Kavindu Grand" />
          <OrnamentDivider className="mx-auto mt-10 w-56 text-gold-muted" />
        </div>
      </section>

      {events.map((e, i) => (
        <Fragment key={e.id}>
          <EventRow e={e} i={i} />
          {i === 3 && (
            <section className="theme-dark relative isolate flex min-h-[64svh] items-center overflow-hidden bg-ink py-24 text-ivory">
              <div className="absolute inset-0 -z-20" aria-hidden="true"><div data-parallax="45" className="h-full lg:h-[118%]"><Img id={11} alt="" sizes="100vw" pos="50% 40%" /></div></div>
              <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(42_4_9/0.9),rgb(11_11_13/0.55))]" />
              <div className="mx-auto w-full max-w-[1400px] px-6 md:px-14"><Quote text={quotes.memories} cite="Kavindu Grand" /></div>
            </section>
          )}
        </Fragment>
      ))}

      <section className="theme-light relative isolate overflow-hidden bg-ivory-deep py-20 md:py-28">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_50%,rgb(212_175_55/0.2),transparent_55%)]" />
        <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between md:px-14">
          <SectionHeading title="Planning Something *Different*?" text={`Tell us about your occasion and we will see how Kavindu Grand can hold it, for up to ${site.capacity} guests.`} />
          <div data-reveal=""><Button href="/contact?type=Other#enquiry" variant="ruby">Tell Us Your Plans</Button></div>
        </div>
      </section>

      <CallToAction />
    </Page>
  )
}
