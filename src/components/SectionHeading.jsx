'use client'

import SplitHeading from './ui/SplitHeading'

// Eyebrow (ornament) + headline + short supporting text. `theme` lives on the parent section.
export default function SectionHeading({ eyebrow, title, text, align = 'left', as = 'h2', size = 'lg', className = '' }) {
  const center = align === 'center'
  const sizes = size === 'xl'
    ? 'text-[2.3rem] leading-[1.08] md:text-[3.4rem] lg:text-[3.9rem]'
    : 'text-[2.1rem] leading-[1.1] md:text-[2.9rem] lg:text-[3.3rem]'
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && (
        <p data-reveal="" className={`ornament mb-6 !gap-3  ${center ? 'justify-center' : ''}`}>
          <i aria-hidden="true" /><span>{eyebrow}</span>
        </p>
      )}
      <SplitHeading as={as} text={title} className={`${center ? 'mx-auto' : ''} max-w-3xl ${sizes}`} />
      {text && <p data-reveal="" className={`mt-6 max-w-[38rem] text-base leading-[1.8] text-[color:var(--muted)] md:text-[1.05rem] ${center ? 'mx-auto' : ''}`}>{text}</p>}
    </div>
  )
}
