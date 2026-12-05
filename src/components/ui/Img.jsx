'use client'

import { imgDims, imgSet, imgSrc } from '../../utils/img'
import manifest from '../../data/imageManifest.json'

// Responsive venue photo. Intrinsic width/height reserve space (no layout shift);
// object-cover + object-position control the crop, never stretching.
export default function Img({ id, alt, sizes = '100vw', pos = '50% 50%', eager = false, className = '' }) {
  const widths = manifest[id].widths
  const mid = widths.includes(1400) ? 1400 : widths[widths.length - 1]
  return (
    <img
      src={imgSrc(id, mid)}
      srcSet={imgSet(id)}
      sizes={sizes}
      {...imgDims(id)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      style={{ objectPosition: pos }}
      className={`h-full w-full object-cover ${className}`}
    />
  )
}
