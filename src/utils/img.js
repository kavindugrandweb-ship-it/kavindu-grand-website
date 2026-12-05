import manifest from '../data/imageManifest.json'

const base = '/'
export const pad = (n) => String(n).padStart(2, '0')
export const ratio = (id) => manifest[id].w / manifest[id].h
export const imgSrc = (id, w) => `${base}images/k${pad(id)}-${w}.webp`
export const imgSet = (id) =>
  manifest[id].widths.map((w) => `${imgSrc(id, w)} ${w}w`).join(', ')
export const imgDims = (id) => ({ width: manifest[id].w, height: manifest[id].h })
export const asset = (name) => `${base}images/${name}`
