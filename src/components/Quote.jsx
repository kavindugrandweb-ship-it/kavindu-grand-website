'use client'

// Editorial pull-quote. Used sparingly (once or twice a page).
export default function Quote({ text, cite, align = 'center', className = '' }) {
  const center = align === 'center'
  return (
    <figure data-reveal="" className={`${center ? 'mx-auto text-center' : ''} max-w-4xl ${className}`}>
      <span aria-hidden="true" className={`divider mb-8 ${center ? 'mx-auto max-w-[14rem]' : 'max-w-[10rem]'}`}><i /></span>
      <blockquote className="font-display text-[1.8rem] font-normal italic leading-[1.22] text-[color:var(--em)] sm:text-[2.6rem] lg:text-[3.1rem]">
        <span aria-hidden="true">&ldquo;</span>{text}<span aria-hidden="true">&rdquo;</span>
      </blockquote>
      {cite && <figcaption className="mt-6 text-[0.74rem] font-semibold tracking-[0.24em] text-[color:var(--muted)] uppercase">{cite}</figcaption>}
    </figure>
  )
}
