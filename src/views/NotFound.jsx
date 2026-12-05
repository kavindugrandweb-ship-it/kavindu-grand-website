'use client'

import Page from '../components/Page'
import Button from '../components/ui/Button'
import Quote from '../components/Quote'
import { LotusBloom, RoyalCrest } from '../components/ui/MotifDecor'

export default function NotFound() {
  return (
    <Page path="/404" missing>
      <section className="theme-dark relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[radial-gradient(ellipse_at_80%_0%,#8E0D14_0%,#4A070C_45%,#0F0A0B_100%)] px-6 pb-20 pt-40 text-ivory md:px-14">
        <div aria-hidden="true" className="motif-pattern motif-fade-br absolute inset-0 -z-10 opacity-80" />
        <RoyalCrest className="kg-sway absolute -bottom-8 -right-6 -z-10 w-[20rem] text-gold/[0.1] md:right-10 md:w-[26rem]" />
        <LotusBloom className="kg-drift absolute right-[16%] top-28 -z-10 hidden w-28 text-gold/[0.12] md:block" />
        <div className="mx-auto w-full max-w-[1400px]">
          <p className="ornament mb-4 !gap-3 text-[0.72rem] font-semibold tracking-[0.28em] uppercase"><i aria-hidden="true" /><span>Error 404</span></p>
          <h1 className="font-display text-[3rem] font-medium leading-[1.05] sm:text-6xl lg:text-[5rem]">This page has gone <em className="text-gold">astray</em></h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ivory/85 md:text-lg">The page you are looking for does not exist or may have moved. Let us guide you back.</p>
          <Quote text="Not every path leads to a celebration, but we can help you find yours." align="left" className="mt-12 [&_blockquote]:!text-[1.8rem] sm:[&_blockquote]:!text-[2.4rem]" />
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/" variant="ruby">Back to Home</Button>
            <Button href="/contact" variant="outline-light" arrow={false}>Contact Us</Button>
          </div>
        </div>
      </section>
    </Page>
  )
}
