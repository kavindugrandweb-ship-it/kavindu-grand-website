'use client'

// Word-by-word heading. The heading keeps an unsplit accessible name; the split
// words are decorative (aria-hidden). Wrap a word in *asterisks* for italic gold emphasis.
export default function SplitHeading({ as: Tag = 'h2', text, className = '', hero = false }) {
  const words = text.split(' ').map((w) => ({ w: w.replace(/\*/g, ''), em: w.startsWith('*') || w.endsWith('*') }))
  return (
    <Tag aria-label={text.replace(/\*/g, '')} data-split="" data-hero={hero ? '' : undefined} className={`font-display ${className}`}>
      {words.map((p, i) => (
        <span key={i} aria-hidden="true">
          <span className="inline-block overflow-hidden align-bottom pb-[0.16em] -mb-[0.16em] pr-[0.04em]">
            <span data-word="" className={`inline-block ${p.em ? 'italic text-[color:var(--em)]' : ''}`}>{p.w}</span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
