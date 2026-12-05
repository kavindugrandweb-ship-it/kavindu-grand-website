'use client'

// Paragraph whose words brighten one by one as it scrolls into view (see useReveals, [data-scrub]).
// The full sentence stays in the DOM, so it reads normally for assistive tech and without JavaScript.
export default function ScrubText({ text, className = '' }) {
  return (
    <p data-scrub="" className={className}>
      {text.split(' ').map((w, i, a) => (
        <span key={i}><span data-sw="">{w}</span>{i < a.length - 1 ? ' ' : ''}</span>
      ))}
    </p>
  )
}
