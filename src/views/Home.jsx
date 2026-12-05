'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Link from '../components/ui/AppLink'
import { useReady } from '../components/ReadyContext'
import { Snowflake, ArrowLeft, ArrowRight, Briefcase, BriefcaseBusiness, Cake, CalendarCheck, CalendarHeart, Car, Check, FileText, Flower2, Gem, Heart, Lamp, Landmark, Music, PartyPopper, Phone, Sparkles, Trees, Users, UtensilsCrossed, Wine } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { bookingPerks, events, eventsShowcase, packages, quotes, site, steps, tel } from '../data/siteContent'
import { asset, imgSrc } from '../utils/img'
import Page from '../components/Page'
import Img from '../components/ui/Img'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import ScrubText from '../components/ui/ScrubText'
import CountUp from '../components/ui/CountUp'
import SplitHeading from '../components/ui/SplitHeading'
import { CornerFlourish, Medallion, OrnamentDivider } from '../components/ui/Ornament'
import SectionHeading from '../components/SectionHeading'
import Quote from '../components/Quote'
import BookingBar from '../components/BookingBar'
import GoogleReviews from '../components/GoogleReviews'
import CallToAction from '../components/CallToAction'
import Facilities from '../components/sections/Facilities'
import OutdoorTeaser from '../components/sections/OutdoorTeaser'
import DiningCatering from '../components/sections/DiningCatering'

gsap.registerPlugin(ScrollTrigger)
const eventIcons = { Heart, Wine, Sparkles, Gem, Cake, Briefcase, CalendarHeart, PartyPopper, Trees }
// Occasions shown in the ticker: the events, with outdoor functions added after the wedding receptions.
const tickerItems = [...events.slice(0, 2), { id: 'outdoor', title: 'Outdoor Functions', icon: 'Trees' }, ...events.slice(2)]
const moreIcons = { Cake, CalendarHeart, BriefcaseBusiness, PartyPopper }
const perkIcons = { CalendarCheck, Landmark, FileText }

/* ───────────────────────── Hero ───────────────────────── */
function Hero({ ready }) {
  const root = useRef(null)
  const tlRef = useRef(null)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, paused: true })
        tlRef.current = tl
        tl.fromTo(
          '[data-hero-img]',
          { scale: 1.32, filter: 'brightness(0.78)', transformOrigin: '50% 42%' },
          { scale: 1, filter: 'brightness(1)', duration: 4.5, ease: 'power3.out', force3D: true, clearProps: 'filter' },
          0,
        )
          .from('[data-hero-frame]', { opacity: 0, scale: 0.97, duration: 1.6 }, 0.3)
          .from('[data-hero-eyebrow]', { opacity: 0, y: 16, duration: 1 }, 0.5)
          .from('[data-hero] [data-word]', { yPercent: 115, duration: 1.2, stagger: 0.08 }, 0.65)
          .from('[data-hero-sub]', { opacity: 0, y: 20, duration: 1.1 }, 1.3)
          .from('[data-hero-cta] > *', { opacity: 0, y: 24, duration: 1, stagger: 0.12 }, 1.5)
      }, root)
      return () => ctx.revert()
    })
    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const ctx = gsap.context(() => {
        gsap.to('[data-hero-parallax]', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.4 } })
      }, root)
      return () => ctx.revert()
    })
    return () => mm.revert()
  }, [])
  useEffect(() => { if (ready) tlRef.current?.play() }, [ready])

  return (
    <section ref={root} className="theme-dark relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-ivory">
      <div data-hero-parallax="" className="absolute inset-0 -z-20">
        <picture>
          <source media="(max-width: 767px)" srcSet={asset('hero-mobile.webp')} width="941" height="1672" />
          <img data-hero-img="" src={asset('hero-1400.webp')} srcSet={`${asset('hero-1400.webp')} 1400w, ${asset('hero-1672.webp')} 1672w`} sizes="100vw" width="1672" height="941" alt="Wedding stage with white drapery, pastel flowers and a gold chandelier, lit in warm light" fetchPriority="high" className="h-full w-full object-cover object-[50%_50%] lg:h-[112%]" />
        </picture>
      </div>
      {/* Gradient stack: dark base for legibility, wine glow for warmth, soft gold bloom top right */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(11_11_13/0.96)_0%,rgb(11_11_13/0.82)_42%,rgb(11_11_13/0.4)_72%,rgb(11_11_13/0.6)_100%)] md:bg-[linear-gradient(100deg,rgb(11_11_13/0.9)_0%,rgb(11_11_13/0.62)_40%,rgb(11_11_13/0.08)_74%),linear-gradient(to_top,rgb(11_11_13/0.85),transparent_46%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_100%,rgb(142_13_20/0.55),transparent_58%),radial-gradient(ellipse_at_100%_0%,rgb(212_175_55/0.18),transparent_45%)]" aria-hidden="true" />
      <div data-hero-frame="" aria-hidden="true" className="corners pointer-events-none absolute inset-3 -z-10 border border-gold/30 md:inset-6" />
      <CornerFlourish className="pointer-events-none absolute left-6 top-24 -z-10 hidden w-16 text-champagne/70 md:block" />

      <div className="mx-auto w-full max-w-[1400px] px-5 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 md:px-14 md:pb-14">
        <p data-hero-eyebrow="" className="ornament hero-eyebrow mb-4 !gap-3 sm:mb-5">
          <i aria-hidden="true" /><span>Banquet hall for weddings &amp; celebrations in Kuliyapitiya</span>
        </p>
        <SplitHeading as="h1" hero text="Where Beautiful Beginnings Become *Timeless* *Memories*" className="max-w-[18ch] text-[clamp(2rem,4.2vw+0.9rem,4.35rem)] font-normal leading-[1.08] sm:max-w-[20ch] lg:max-w-[22ch]" />
        <p data-hero-sub="" className="mt-4 max-w-[34rem] text-[0.98rem] leading-relaxed text-ivory/85 sm:mt-6 sm:text-[1.05rem] md:text-lg">One grand hall for up to {site.capacity} guests, dressed in flowers, chandelier light and Sri Lankan tradition. Tell us your date and we will tell you if it is free.</p>
        <div data-hero-cta="" className="mt-6 max-w-4xl sm:mt-8 md:mt-10">
          <BookingBar />
          <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.86rem] text-ivory/80">
            <a href={tel(site.contact.phone)} className="link-line inline-flex min-h-11 items-center gap-2 hover:text-gold"><Phone size={15} strokeWidth={1.6} className="text-gold" aria-hidden="true" />Prefer to talk? {site.contact.phone}</a>
            <span aria-hidden="true" className="clip-diamond hidden size-1.5 bg-gold/70 sm:block" />
            <span className="inline-flex items-center gap-2"><Users size={15} strokeWidth={1.6} className="text-gold" aria-hidden="true" />Up to {site.capacity} guests</span>
          </p>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Occasion ticker ───────────────────────── */
function Strip() {
  const loop = [...tickerItems, ...tickerItems]
  return (
    <section aria-label="Events we host" className="theme-dark marquee-wrap relative overflow-hidden border-y border-gold/30 bg-[linear-gradient(90deg,#1d0306,#4A070C_50%,#1d0306)] py-5 text-ivory">
      <div className="marquee-track items-center">
        {loop.map((ev, idx) => {
          const Icon = eventIcons[ev.icon]
          const dup = idx >= tickerItems.length
          return (
            <Link key={`${ev.id}-${idx}`} href={ev.id === 'outdoor' ? '/hall#outdoor' : `/events#${ev.id}`} tabIndex={dup ? -1 : undefined} aria-hidden={dup || undefined} className="group inline-flex shrink-0 items-center gap-3.5 px-6 font-display text-[1.25rem] italic text-ivory/90 transition-colors hover:text-champagne md:px-9 md:text-[1.4rem]">
              <span aria-hidden="true" className="clip-diamond size-2 shrink-0 bg-gold transition-transform duration-500 group-hover:rotate-45" />
              {Icon && <Icon size={16} strokeWidth={1.5} className="shrink-0 text-gold" aria-hidden="true" />}
              <span className="whitespace-nowrap">{ev.title}</span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

/* ───────────────────────── Welcome ───────────────────────── */
const welcomeFeatures = [
  { icon: Landmark, title: 'White columns at the entrance', text: 'Guests arrive to a grand frontage, a landscaped lawn and a garden fountain.' },
  { icon: Lamp, title: 'Chandeliers and warm gold walls', text: 'An evening glow that flatters every table, every stage and every photograph.' },
  { icon: Flower2, title: 'Stages dressed for your day', text: 'Fresh florals, soft light and a set-back backdrop shaped around your families.' },
]
const welcomeStats = [
  { to: 15, suffix: '+', label: 'Years of Experience', note: 'Trusted hospitality in Kuliyapitiya' },
  { to: 1000, suffix: '+', label: 'Happy Clients', note: 'Families who celebrated with us' },
  { to: 2000, suffix: '+', label: 'Events Hosted', note: 'Weddings, receptions and gatherings' },
  { to: 5000, suffix: '+', label: 'Beautiful Memories Created', note: 'Timeless moments under one roof' },
]

function Welcome() {
  return (
    <section id="welcome" className="theme-light relative isolate overflow-hidden bg-pearl py-24 md:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,rgb(212_175_55/0.2),transparent_52%),radial-gradient(ellipse_at_0%_100%,rgb(201_17_27/0.08),transparent_50%)]" />
      <Medallion className="absolute -left-32 top-24 -z-10 hidden w-[30rem] text-gold-muted/[0.14] lg:block" />

      <div className="mx-auto grid max-w-[1400px] items-center gap-16 px-6 md:px-14 lg:grid-cols-12 lg:gap-14">
        <div className="relative isolate lg:col-span-5">
          <p data-reveal="" className="ornament mb-6 !gap-3"><i aria-hidden="true" /><span>Welcome to Kavindu Grand</span></p>
          <SplitHeading text="A Grand Setting for Days You Will *Remember*" className="text-[2.2rem] leading-[1.1] md:text-[2.9rem] lg:text-[3.1rem]" />
          <ScrubText className="mt-7 max-w-[34rem] text-[1.05rem] leading-[1.85] text-ink md:text-[1.12rem]" text="Kavindu Grand Banquet Hall is a venue for weddings and celebrations in Kuliyapitiya. White columns greet you at the entrance, and inside, chandeliers, warm gold walls and dressed stages set the scene for your family’s day." />
          <p data-reveal="" className="mt-5 max-w-[34rem] text-[0.98rem] leading-[1.85] text-[color:var(--muted)]">Outside, a landscaped lawn and a garden fountain give families a place to arrive, greet one another and take the first photographs. Inside, one hall holds the ceremony, the feast and the dancing, so nobody has to leave the celebration.</p>
          <ul role="list" className="mt-8 grid gap-1">
            {welcomeFeatures.map((f, i) => (
              <li key={f.title} data-reveal="" data-delay={i * 0.1} className="feat-row flex items-start gap-4 py-4">
                <Badge icon={f.icon} bg="#EFE8D6" fg="var(--color-ruby)" size={20} className="!size-11" />
                <div>
                  <h3 className="font-display text-[1.3rem] leading-tight">{f.title}</h3>
                  <p className="mt-1 text-[0.92rem] leading-relaxed text-[color:var(--muted)]">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div data-reveal="" className="mt-8"><Button href="/about" variant="dark">Our Story</Button></div>
        </div>

        <div className="relative lg:col-span-7">
          <div className="relative mx-auto w-[92%] lg:ml-auto lg:mr-0 lg:w-[88%]">
            <span aria-hidden="true" className="absolute -right-3 -top-3 hidden h-full w-full border border-gold sm:block" />
            <span aria-hidden="true" className="absolute -bottom-3 -left-3 hidden h-24 w-24 border-b border-l border-ruby sm:block" />
            <div data-img-reveal="" className="relative aspect-[4/5] overflow-hidden bg-ink shadow-[0_30px_70px_-24px_rgb(11_11_13/0.45)] sm:aspect-[5/6]">
              <div data-img-inner="" className="relative h-full w-full">
                <video src="/video/welcome.mp4" poster={imgSrc(2, 1400)} autoPlay loop muted playsInline preload="metadata" aria-label="Kavindu Grand Banquet Hall welcome showcase video" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-24 max-w-[1400px] px-6 md:mt-36 md:px-14">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-10">
          {welcomeStats.map((st, i) => (
            <div key={st.label} data-reveal="" data-delay={i * 0.08} className="stat">
              <dt className="sr-only">{st.label}</dt>
              <dd>
                <span aria-hidden="true" className="text-gold-grad block font-display text-[3.4rem] font-normal leading-none md:text-[4.6rem]"><CountUp to={st.to} suffix={st.suffix} /></span>
                <span className="mt-3 block font-display text-[1.2rem] leading-tight">{st.label}</span>
                <span className="mt-1.5 block text-[0.88rem] leading-snug text-[color:var(--muted)]">{st.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ───────────────────────── Occasions ───────────────────────── */
function PhotoCard({ c, className = '', big = false }) {
  return (
    <Link href={`/events#${c.id}`} className={`occ theme-dark corners group flex flex-col justify-end text-ivory ${className}`}>
      <div className="occ-img absolute inset-0"><Img id={c.img} alt={c.alt} sizes={big ? '(min-width:1024px) 58vw, 100vw' : '(min-width:1024px) 40vw, 100vw'} pos={c.pos} /></div>
      <div aria-hidden="true" className="occ-veil absolute inset-0" />
      <div className="relative p-6 md:p-9">
        <h3 className={`font-display font-normal leading-[1.05] ${big ? 'max-w-[14ch] text-[2.5rem] md:text-[3.4rem]' : 'text-[1.9rem] md:text-[2.2rem]'}`}>{c.title}</h3>
        <p className={`mt-3 text-ivory/85 ${big ? 'max-w-[30rem] text-[1rem] leading-relaxed' : 'max-w-[22rem] text-[0.92rem] leading-snug'}`}>{c.text}</p>
        {c.chips && (
          <ul role="list" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.84rem] text-champagne">
            {c.chips.map((chip, i) => (
              <li key={chip} className="inline-flex items-center gap-2">
                {i === 0 ? <Users size={14} strokeWidth={1.7} aria-hidden="true" /> : <span aria-hidden="true" className="clip-diamond size-1.5 bg-gold" />}{chip}
              </li>
            ))}
          </ul>
        )}
        <span className="occ-more mt-5 inline-flex items-center gap-2.5 border-b border-gold/60 pb-1 text-[0.74rem] font-semibold tracking-[0.2em] text-champagne uppercase">{c.cta || 'See details'}<ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" /></span>
      </div>
      <span aria-hidden="true" className="occ-line" />
    </Link>
  )
}

function Panel({ c }) {
  const Icon = moreIcons[c.icon]
  return (
    <Link href={`/events#${c.id}`} className="occ-panel theme-dark group text-ivory">
      <div className="gold-frame chamfer h-full">
        <div className="gold-frame__in relative isolate flex h-full flex-col overflow-hidden bg-garnet p-7 md:p-8">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,rgb(212_175_55/0.22),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgb(142_13_20/0.6),transparent_62%)]" />
          <div aria-hidden="true" className="lattice absolute inset-0 -z-10 opacity-80" />
          <Icon aria-hidden="true" strokeWidth={0.8} className="occ-glyph pointer-events-none absolute -bottom-8 -right-8 -z-10 size-48 text-gold opacity-[0.1]" />
          <Badge icon={Icon} bg="var(--color-garnet)" size={22} />
          <h3 className="mt-6 font-display text-[1.65rem] font-normal leading-[1.1]">{c.title}</h3>
          <p className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-ivory/80">{c.text}</p>
          <span className="occ-more mt-6 inline-flex items-center gap-2 text-[0.72rem] font-semibold tracking-[0.2em] text-champagne uppercase">Details<ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" /></span>
        </div>
      </div>
    </Link>
  )
}

function Occasions() {
  const { feature, photos, more } = eventsShowcase
  const trackRef = useRef(null)
  const [slide, setSlide] = useState(0)

  const goTo = (idx) => {
    const clamped = Math.max(0, Math.min(more.length - 1, idx))
    setSlide(clamped)
    const item = trackRef.current?.children?.[clamped]
    if (item && trackRef.current) {
      trackRef.current.scrollTo({ left: item.offsetLeft, behavior: 'smooth' })
    }
  }

  const onTrackScroll = () => {
    const el = trackRef.current
    if (!el) return
    let best = 0
    let bestDist = Infinity
    for (let i = 0; i < el.children.length; i++) {
      const dist = Math.abs(el.children[i].offsetLeft - el.scrollLeft)
      if (dist < bestDist) {
        bestDist = dist
        best = i
      }
    }
    setSlide(best)
  }

  return (
    <section id="events-showcase" className="theme-light relative isolate overflow-hidden bg-ivory py-24 md:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Img id={22} alt="" sizes="100vw" pos="50% 50%" className="opacity-[0.07] sepia-[0.4]" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(248_244_234/0.94),rgb(239_232_214/0.97)),radial-gradient(ellipse_at_100%_0%,rgb(212_175_55/0.16),transparent_55%)]" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p data-reveal="" className="ornament mb-6 !gap-3"><i aria-hidden="true" /><span>Weddings &amp; events</span></p>
            <SplitHeading text="A Setting for Every *Celebration*" className="max-w-3xl text-[2.2rem] leading-[1.1] md:text-[3rem] lg:text-[3.4rem]" />
            <p data-reveal="" className="mt-6 flex items-center gap-4 font-display text-[1.3rem] italic leading-snug text-[color:var(--em)] md:text-[1.7rem]">
              <span aria-hidden="true" className="clip-diamond size-2.5 shrink-0 bg-gold" />
              {quotes.gathering}
            </p>
          </div>
          <div data-reveal="" className="hidden lg:block"><Button href="/events" variant="dark">View All Events</Button></div>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-12 lg:gap-5">
          <PhotoCard c={feature} big className="min-h-[30rem] lg:col-span-7 lg:row-span-2 lg:min-h-[44rem]" />
          {photos.map((p) => <PhotoCard key={p.id} c={p} className="min-h-[19rem] lg:col-span-5" />)}
        </div>

        <div className="mt-16 md:mt-20">
          <div data-reveal="" className="mb-8 flex items-center gap-5">
            <h3 className="font-display text-[1.6rem] font-normal italic md:text-[2rem]">Also celebrated at Kavindu Grand</h3>
            <span aria-hidden="true" className="hairline hidden flex-1 sm:block" />
          </div>
          <ul ref={trackRef} onScroll={onTrackScroll} role="list" className="snap-row sm:grid sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {more.map((c, i) => (
              <li key={c.id} data-reveal="" data-delay={i * 0.08} className="w-[86%] shrink-0 snap-start sm:w-auto"><Panel c={c} /></li>
            ))}
          </ul>
          <div className="mt-5 flex items-center justify-between gap-4 sm:hidden">
            <div className="flex items-center gap-2" role="tablist" aria-label="Celebration types">
              {more.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={slide === i}
                  aria-label={`Show ${c.title}`}
                  onClick={() => goTo(i)}
                  className={`h-2.5 transition-all duration-300 ${slide === i ? 'w-7 bg-ruby' : 'w-2.5 bg-ink/25 hover:bg-ink/50'}`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(slide - 1)}
                disabled={slide === 0}
                aria-label="Previous celebration"
                className="grid size-10 place-items-center border border-ink/25 bg-pearl text-ink transition-colors hover:border-ruby hover:bg-ruby hover:text-ivory disabled:opacity-35"
              >
                <ArrowLeft size={16} strokeWidth={1.7} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(slide + 1)}
                disabled={slide === more.length - 1}
                aria-label="Next celebration"
                className="grid size-10 place-items-center border border-ink/25 bg-pearl text-ink transition-colors hover:border-ruby hover:bg-ruby hover:text-ivory disabled:opacity-35"
              >
                <ArrowRight size={16} strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        <div data-reveal="" className="mt-10 flex justify-center lg:hidden"><Button href="/events" variant="dark">View All Events</Button></div>
      </div>
    </section>
  )
}

/* ───────────────────────── The hall ───────────────────────── */
const hallFacts = [
  { icon: Snowflake, text: 'Fully air-conditioned banquet hall' },
  { icon: Lamp, text: 'Chandeliers and cool architectural ceiling light' },
  { icon: Flower2, text: 'Floral stage with a set-back backdrop' },
  { icon: Music, text: 'LED dance floor with DJ or live band stage' },
  { icon: UtensilsCrossed, text: 'Buffet and dessert counters for large tables' },
  { icon: Trees, text: 'Landscaped lawn and garden fountain entrance' },
  { icon: Car, text: 'Spacious on-site parking for arriving guests' },
]

function HallPreview() {
  return (
    <section className="theme-dark relative isolate overflow-hidden bg-charcoal py-24 text-ivory md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <Img id={16} alt="" sizes="100vw" pos="50% 45%" className="scale-105 opacity-[0.18]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgb(21_21_21/0.55)_0%,rgb(21_21_21/0.95)_75%)]" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_100%,rgb(142_13_20/0.4),transparent_55%)]" />
      <Medallion className="absolute -right-24 -top-24 -z-10 w-[28rem] text-gold/[0.08]" />
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 md:px-14 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:order-2 lg:col-span-7">
          <div data-img-reveal="" className="corners relative aspect-[4/3] overflow-hidden bg-ink">
            <div data-img-inner="" className="h-full"><Img id={23} alt="Banquet hall interior with chandeliers and blue ceiling lighting" sizes="(min-width:1024px) 58vw, 100vw" pos="30% 50%" /></div>
          </div>
          <div data-img-reveal="" className="absolute -bottom-8 -left-2 hidden aspect-[4/5] w-[28%] overflow-hidden border-[6px] border-charcoal sm:block md:-left-8">
            <div data-img-inner="" className="h-full"><Img id={45} alt="Round tables dressed with flowers and gold chair covers" sizes="20vw" pos="45% 50%" /></div>
          </div>
        </div>
        <div className="lg:order-1 lg:col-span-5">
          <p data-reveal="" className="ornament mb-5 !gap-3"><i aria-hidden="true" /><span>The banquet hall</span></p>
          <p data-reveal="" className="text-gold-grad font-display text-[6rem] font-normal leading-[0.9] md:text-[8.5rem]">{site.capacity}</p>
          <SplitHeading text="Guests, One Grand *Hall*" className="mt-3 text-[2.1rem] leading-[1.1] md:text-[2.9rem]" />
          <p data-reveal="" className="mt-5 max-w-md text-base leading-[1.8] text-[color:var(--muted)]">From the first guest through the doors to the last dance, one warm, glowing hall holds your whole celebration.</p>
          <ul role="list" className="mt-7 grid gap-3.5">
            {hallFacts.map((f, i) => (
              <li key={f.text} data-reveal="" data-delay={i * 0.05} className="flex items-center gap-3.5 text-[0.95rem] text-ivory/90">
                <span className="grid size-9 shrink-0 place-items-center border border-gold/40 bg-garnet/70 text-gold"><f.icon size={17} strokeWidth={1.5} aria-hidden="true" /></span>
                {f.text}
              </li>
            ))}
          </ul>
          <div data-reveal="" className="mt-9"><Button href="/hall" variant="outline-light">Discover the Hall</Button></div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Quote band ───────────────────────── */
function QuoteBand() {
  return (
    <section className="theme-dark relative isolate flex min-h-[64svh] items-center overflow-hidden bg-ink py-24 text-ivory">
      <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden="true"><div data-parallax="50" className="h-full lg:h-[118%]"><Img id={20} alt="" sizes="100vw" pos="50% 55%" /></div></div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(42_4_9/0.9),rgb(11_11_13/0.62))]" />
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-14"><Quote text={quotes.beginning} cite="Kavindu Grand" /></div>
    </section>
  )
}

/* ───────────────────────── Package ───────────────────────── */
function PackagesPreview() {
  const pkg = packages[0]
  return (
    <section className="theme-light relative isolate overflow-hidden bg-ivory-deep py-24 md:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_0%,rgb(212_175_55/0.18),transparent_50%),radial-gradient(ellipse_at_100%_100%,rgb(142_13_20/0.1),transparent_55%)]" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Our package" title="The Complete *Wedding* Package" text="All-inclusive for weddings, homecomings and large events of 200+ guests, with a clear starting rate and a personal quote for your guest count." />
          <div data-reveal=""><Button href="/packages" variant="dark">Show More Packages</Button></div>
        </div>
        <article data-reveal="" className="theme-dark mt-14 grid overflow-hidden bg-[linear-gradient(135deg,#2A0409,#4A070C_55%,#1d0306)] text-ivory shadow-[0_40px_80px_-34px_rgb(11_11_13/0.6)] lg:grid-cols-12">
          <div className="group relative aspect-[4/3] overflow-hidden bg-ink lg:col-span-6 lg:aspect-auto lg:min-h-[30rem]">
            <Img id={pkg.img} alt={pkg.title} sizes="(min-width:1024px) 50vw, 100vw" pos={pkg.pos} className="transition-transform duration-[900ms] ease-lux group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgb(42_4_9/0.5),transparent_50%)]" />
            <div className="absolute left-4 top-4 border border-gold/60 bg-garnet/90 px-3.5 py-1.5 text-[0.7rem] font-semibold tracking-[0.2em] text-champagne uppercase backdrop-blur-sm">{pkg.subtitle}</div>
          </div>
          <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:col-span-6 lg:p-12">
            <Medallion className="pointer-events-none absolute -right-16 -top-16 w-64 text-gold/[0.08]" />
            <div className="relative flex flex-wrap items-baseline justify-between gap-4 border-b border-gold/30 pb-6">
              <div>
                <p className="ornament mb-3 !gap-3"><i aria-hidden="true" /><span>Signature package</span></p>
                <h3 className="font-display text-[2rem] font-normal leading-none sm:text-[2.5rem]">{pkg.title}</h3>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-gold-grad font-display text-[2.2rem] font-normal sm:text-[2.7rem]">{pkg.price}</p>
                <p className="mt-1 text-xs tracking-[0.12em] text-ivory/70 uppercase">{pkg.priceNote}</p>
              </div>
            </div>
            <p className="relative mt-5 text-[0.98rem] leading-relaxed text-ivory/85">{pkg.lead}</p>
            <ul role="list" className="relative mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {pkg.points.slice(0, 8).map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-[0.9rem] leading-snug text-ivory/90">
                  <span aria-hidden="true" className="clip-diamond mt-[0.2rem] grid size-4 shrink-0 place-items-center bg-gold text-ink"><Check size={10} strokeWidth={3} /></span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="relative mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href={`/contact?type=${encodeURIComponent(pkg.type)}&package=${encodeURIComponent(pkg.title)}#enquiry`} variant="ruby">Enquire About This Package</Button>
              <Button href="/packages" variant="outline-light" arrow={false}>Show More Packages</Button>
            </div>
          </div>
        </article>
        <p data-reveal="" className="mt-8 max-w-3xl text-[0.98rem] leading-relaxed text-[color:var(--muted)]">Planning a smaller event? Birthdays, engagements, anniversaries and other functions get a custom package based on your request. <Link href="/packages#custom" className="link-line font-semibold text-ruby">See custom packages</Link></p>
      </div>
    </section>
  )
}

/* ───────────────────────── How booking works ───────────────────────── */
function HowItWorks() {
  return (
    <section className="theme-dark relative isolate overflow-hidden bg-garnet py-24 text-ivory md:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-20"><Img id={22} alt="" sizes="100vw" pos="50% 50%" className="opacity-[0.16]" /></div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgb(142_13_20/0.55),transparent_60%),linear-gradient(180deg,rgb(42_4_9/0.88),rgb(29_3_6/0.96))]" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-14">
        <div className="text-center">
          <SectionHeading align="center" eyebrow="Booking made simple" title="Three Steps to Secure Your *Date*" text="No payment is taken on this website. You enquire, we reply, and you decide." />
          <OrnamentDivider className="mx-auto mt-8 w-56 text-gold" />
        </div>
        <ol role="list" className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal="" data-delay={i * 0.1} className="gold-frame chamfer">
              <div className="gold-frame__in relative h-full overflow-hidden bg-midnight/90 p-8">
                <span aria-hidden="true" className="text-gold-grad absolute -right-1 -top-4 font-display text-[7rem] font-normal leading-none opacity-30">{i + 1}</span>
                <h3 className="relative font-display text-[1.6rem] font-normal leading-tight">{s.title}</h3>
                <p className="relative mt-3 text-[0.95rem] leading-relaxed text-ivory/80">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <ul role="list" className="mt-12 grid gap-x-10 gap-y-8 border-t border-gold/25 pt-10 md:grid-cols-3">
          {bookingPerks.map((p) => {
            const Icon = perkIcons[p.icon]
            return (
              <li key={p.title} data-reveal="" className="flex items-start gap-4">
                <Badge icon={Icon} bg="var(--color-garnet)" size={20} className="!size-12" />
                <div>
                  <h3 className="font-display text-[1.25rem] font-normal">{p.title}</h3>
                  <p className="mt-1 text-[0.9rem] leading-relaxed text-ivory/75">{p.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
        <div data-reveal="" className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/contact#enquiry" variant="ruby">Check Your Date</Button>
          <Button href={`tel:${site.contact.phone.replace(/\s/g, '')}`} variant="outline-light" arrow={false}>Call {site.contact.phone}</Button>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Gallery ───────────────────────── */
function GalleryPreview() {
  const tiles = [
    { id: 41, pos: '50% 50%', cls: 'col-span-2 aspect-[16/10] lg:col-span-6 lg:row-span-2 lg:aspect-auto', alt: 'White floral wedding stage with chaise and gold balustrades' },
    { id: 50, pos: '50% 45%', cls: 'lg:col-span-3', alt: 'Traditional Kandyan bridal party in front of the illuminated entrance' },
    { id: 3, pos: '50% 40%', cls: 'lg:col-span-3', alt: 'Couple in red led by traditional drummers' },
    { id: 46, pos: '50% 50%', cls: 'lg:col-span-3', alt: 'Round banquet tables with black cloths and gold chairs' },
    { id: 48, pos: '50% 45%', cls: 'lg:col-span-3', alt: 'Guests celebrating on an illuminated LED dance floor' },
  ]
  return (
    <section className="theme-dark relative isolate overflow-hidden bg-charcoal py-24 text-ivory md:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,rgb(142_13_20/0.35),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgb(212_175_55/0.1),transparent_50%)]" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-14">
        <SectionHeading eyebrow="Gallery" title="Moments from Kavindu *Grand*" />
        <ul role="list" className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-12 lg:grid-rows-[minmax(0,22rem)_minmax(0,22rem)] lg:gap-4">
          {tiles.map((t) => (
            <li key={t.id} className={`relative aspect-[4/5] overflow-hidden bg-ink lg:aspect-auto ${t.cls}`}>
              <div data-img-reveal="" className="absolute inset-0"><div data-img-inner="" className="h-full"><Img id={t.id} alt={t.alt} sizes="(min-width:1024px) 40vw, 50vw" pos={t.pos} /></div></div>
            </li>
          ))}
        </ul>
        <div data-reveal="" className="mt-12 flex justify-center"><Button href="/gallery" variant="outline-light">Open the Gallery</Button></div>
      </div>
    </section>
  )
}

export default function Home() {
  const ready = useReady()
  return (
    <Page path="/">
      <Hero ready={ready} />
      <Strip />
      <Welcome />
      <Occasions />
      <HallPreview />
      <Facilities />
      <OutdoorTeaser />
      <DiningCatering />
      <QuoteBand />
      <PackagesPreview />
      <HowItWorks />
      <GalleryPreview />
      <GoogleReviews pick={[1, 4, 0]} moreLink />
      <CallToAction />
    </Page>
  )
}
