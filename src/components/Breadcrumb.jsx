'use client'

import Link from '../components/ui/AppLink'

export default function Breadcrumb({ trail }) {
  return (
    <nav aria-label="Breadcrumb" data-hero-crumb="" className="text-[0.74rem] font-semibold tracking-[0.18em] text-ivory/80 uppercase">
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-1">
        {trail.map((t, i) => (
          <li key={t.label} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden="true" className="clip-diamond size-1.5 bg-gold" />}
            {t.to ? <Link href={t.to} className="link-line py-1 hover:text-ivory">{t.label}</Link> : <span aria-current="page" className="py-1 text-gold">{t.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
