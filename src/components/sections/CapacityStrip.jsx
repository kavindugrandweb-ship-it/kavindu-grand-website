'use client'

// Big gold guest count with a one-line label. Used on the hall (600) and the outdoor garden (100).
export default function CapacityStrip({ n, label, note }) {
  return (
    <div data-reveal="" className="mt-12 flex flex-wrap items-end gap-x-6 gap-y-2 border-y border-gold/25 py-6">
      <span className="text-gold-grad font-display text-[4.5rem] font-normal leading-[0.85] md:text-[6.5rem]">{n}</span>
      <span className="pb-1">
        <span className="block text-[0.72rem] font-semibold tracking-[0.26em] text-gold uppercase">{note}</span>
        <span className="mt-1 block font-display text-[1.6rem] italic leading-tight md:text-[2.1rem]">{label}</span>
      </span>
    </div>
  )
}
