'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, BadgeCheck, ExternalLink, Star } from 'lucide-react'
import { SiGoogle } from 'react-icons/si'
import { reviews, site } from '../data/siteContent'
import Button from './ui/Button'
import SectionHeading from './SectionHeading'

function VerifiedSummary({ className = '' }) {
  return (
    <div data-reveal="" className={`gold-frame chamfer shrink-0 ${className}`}>
      <div className="gold-frame__in flex items-center gap-5 bg-midnight/95 px-6 py-4">
        <div className="grid size-12 shrink-0 place-items-center border border-gold/40 bg-garnet/80 text-gold">
          <SiGoogle size={22} aria-hidden="true" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 border border-gold/40 bg-gold/10 px-2.5 py-0.5 text-[0.68rem] font-semibold tracking-[0.14em] text-champagne uppercase">
              <BadgeCheck size={13} strokeWidth={2} className="text-gold" aria-hidden="true" />
              Google Verified
            </span>
          </div>
          <div className="mt-2 flex items-baseline gap-3">
            <span className="text-gold-grad font-display text-[2.3rem] font-normal leading-none">4.1</span>
            <div>
              <div className="flex items-center gap-0.5 text-gold" aria-label="4.1 out of 5 stars">
                {[0, 1, 2, 3].map((n) => (
                  <Star key={n} size={14} className="fill-gold text-gold" aria-hidden="true" />
                ))}
                <Star size={14} className="text-gold/45" aria-hidden="true" />
              </div>
              <p className="mt-1 text-xs tracking-[0.08em] text-ivory/75">Based on 65 reviews</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ReviewCard({ r }) {
  return (
    <figure className="gold-frame__in relative flex h-full flex-col justify-between overflow-hidden bg-midnight/90 p-7 md:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-gold/[0.06] blur-2xl" />
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1 text-gold" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((n) => (
              <Star key={n} size={13} className="fill-gold text-gold" />
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold tracking-[0.14em] text-champagne/85 uppercase">
            <SiGoogle size={12} className="text-gold" aria-hidden="true" />
            <BadgeCheck size={13} className="text-gold" aria-hidden="true" />
            Verified
          </span>
        </div>

        <blockquote className="mt-5 font-display text-[1.45rem] font-normal italic leading-[1.35] text-ivory md:text-[1.6rem]">
          <span aria-hidden="true" className="text-gold">&ldquo;</span>
          {r.text}
          <span aria-hidden="true" className="text-gold">&rdquo;</span>
        </blockquote>
      </div>

      <figcaption className="mt-7 flex items-end justify-between gap-4 border-t border-gold/25 pt-5">
        <div className="min-w-0">
          <span className="block truncate text-[0.98rem] font-semibold text-ivory">{r.name}</span>
          <span className="mt-0.5 block text-xs text-ivory/65">{r.meta} &middot; {r.when}</span>
        </div>
        <a
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className="link-line inline-flex shrink-0 items-center gap-1.5 py-1 text-[0.7rem] font-semibold tracking-[0.14em] text-gold uppercase"
        >
          Google <ExternalLink size={12} strokeWidth={1.75} aria-hidden="true" />
          <span className="sr-only">View review on Google Maps (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  )
}

// Genuine Google Maps reviews supplied by the venue owner (see data/siteContent.js).
// `pick` (array of indexes) shows a short selection for the homepage.
// `split` renders a 2-column layout with Google Verified summary on the left and a review carousel on the right.
export default function GoogleReviews({ pick, id = 'reviews', moreLink = false, split = false }) {
  const list = pick ? pick.map((i) => reviews[i]) : reviews
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  const goTo = (idx) => {
    setSlide((idx + list.length) % list.length)
  }

  useEffect(() => {
    if (!split || paused || list.length <= 1) return
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => {
      setSlide((s) => (s + 1) % list.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [split, paused, list.length])

  if (split) {
    return (
      <section id={id} className="theme-dark relative isolate overflow-hidden bg-garnet py-24 text-ivory md:py-32">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_0%,rgb(212_175_55/0.14),transparent_55%),radial-gradient(ellipse_at_85%_100%,rgb(142_13_20/0.45),transparent_60%),linear-gradient(180deg,rgb(42_4_9/0.92),rgb(29_3_6/0.98))]" />
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 md:px-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Guest reviews"
              title="Loved by the Guests Who *Celebrated* Here"
              text="Real reviews shared on Google Maps by families and guests who have celebrated at Kavindu Grand."
            />
            <div className="mt-8 inline-block">
              <VerifiedSummary />
            </div>
            {site.googleReviewUrl && (
              <div data-reveal="" className="mt-8">
                <Button href={site.googleReviewUrl} variant="gold" external>Write a Google Review</Button>
              </div>
            )}
          </div>

          <div
            className="min-w-0 lg:col-span-7"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div className="overflow-hidden">
              <ul
                role="list"
                aria-label="Guest reviews carousel"
                className="flex transition-transform duration-700 ease-lux"
                style={{ transform: `translateX(-${slide * 100}%)` }}
              >
                {list.map((r, i) => (
                  <li key={r.name} aria-hidden={slide !== i} className="gold-frame chamfer w-full shrink-0">
                    <ReviewCard r={r} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2" role="tablist" aria-label="Review slides">
                {list.map((r, i) => (
                  <button
                    key={r.name}
                    type="button"
                    role="tab"
                    aria-selected={slide === i}
                    aria-label={`Show review by ${r.name}`}
                    onClick={() => goTo(i)}
                    className={`h-2.5 transition-all duration-300 ${slide === i ? 'w-8 bg-gold' : 'w-2.5 bg-ivory/25 hover:bg-ivory/55'}`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <span className="font-display text-lg tracking-wider text-gold">
                  {String(slide + 1).padStart(2, '0')} <span className="text-ivory/40">/ {String(list.length).padStart(2, '0')}</span>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goTo(slide - 1)}
                    aria-label="Previous review"
                    className="grid size-11 place-items-center border border-gold/40 bg-midnight/70 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                  >
                    <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(slide + 1)}
                    aria-label="Next review"
                    className="grid size-11 place-items-center border border-gold/40 bg-midnight/70 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                  >
                    <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id={id} className="theme-dark relative isolate overflow-hidden bg-garnet py-24 text-ivory md:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_0%,rgb(212_175_55/0.14),transparent_55%),radial-gradient(ellipse_at_85%_100%,rgb(142_13_20/0.45),transparent_60%),linear-gradient(180deg,rgb(42_4_9/0.92),rgb(29_3_6/0.98))]" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Guest reviews"
            title="Loved by the Guests Who *Celebrated* Here"
            text="Real reviews shared on Google Maps by families and guests who have celebrated at Kavindu Grand."
          />
          <VerifiedSummary />
        </div>

        <ul role="list" className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((r, i) => (
            <li key={r.name} data-reveal="" data-delay={(i % 3) * 0.08} className="gold-frame chamfer">
              <ReviewCard r={r} />
            </li>
          ))}
        </ul>

        <div data-reveal="" className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {site.googleReviewUrl && <Button href={site.googleReviewUrl} variant="gold" external>Write a Google Review</Button>}
          {moreLink && <Button href="/contact#reviews" variant="outline-light">Read All Reviews</Button>}
        </div>
      </div>
    </section>
  )
}
