/* Harita düzlemi: 1200 × 700 birim. Red Line ortada dikey, Grand Line
   yatay. Komşu iğneler dokunulabilir kalsın diye zikzak dizilir. */
export const MAP_WIDTH = 1200
export const MAP_HEIGHT = 700

export const MAP_POSITIONS: Record<string, { x: number; y: number }> = {
  // East Blue
  loguetown: { x: 650, y: 505 },
  'arlong-park': { x: 755, y: 590 },
  baratie: { x: 860, y: 520 },
  'shells-town': { x: 965, y: 605 },
  foosha: { x: 1075, y: 535 },

  // Grand Line, Paradise yarısı
  'reverse-mountain': { x: 580, y: 350 },
  alabasta: { x: 655, y: 385 },
  skypiea: { x: 725, y: 305 },
  'water-7': { x: 800, y: 380 },
  'enies-lobby': { x: 875, y: 315 },
  'thriller-bark': { x: 950, y: 382 },
  sabaody: { x: 1035, y: 325 },
  marineford: { x: 1115, y: 378 },

  // Calm Belt
  'amazon-lily': { x: 880, y: 445 },
  'impel-down': { x: 1020, y: 445 },

  // New World
  'fish-man-island': { x: 460, y: 382 },
  'punk-hazard': { x: 402, y: 312 },
  dressrosa: { x: 345, y: 382 },
  zou: { x: 288, y: 312 },
  'whole-cake-island': { x: 230, y: 382 },
  wano: { x: 172, y: 312 },
  egghead: { x: 114, y: 382 },
  'laugh-tale': { x: 58, y: 312 },

  // Red Line
  'mary-geoise': { x: 510, y: 225 },
}

/** Kamera: bakılan nokta ve büyütme (telefon / sm ve üstü). */
export type Camera = { x: number; y: number; mobile: number; desktop: number }

export const CAMERAS: Record<string, Camera> = {
  '': { x: 600, y: 350, mobile: 0.56, desktop: 0.83 },
  'east-blue': { x: 862, y: 550, mobile: 1.1, desktop: 1.7 },
  'grand-line': { x: 848, y: 350, mobile: 1, desktop: 1.4 },
  'calm-belt': { x: 950, y: 430, mobile: 1.9, desktop: 2.2 },
  'new-world': { x: 259, y: 350, mobile: 1.25, desktop: 1.75 },
  'red-line': { x: 510, y: 270, mobile: 1.6, desktop: 1.9 },
}

export type SeaTone = { text: string; border: string; bar: string }

export const SEA_TONE: Record<string, SeaTone> = {
  'east-blue': { text: 'text-sea', border: 'border-sea', bar: 'bg-sea' },
  'west-blue': { text: 'text-accent-orange', border: 'border-accent-orange', bar: 'bg-accent-orange' },
  'north-blue': { text: 'text-accent-cyan', border: 'border-accent-cyan', bar: 'bg-accent-cyan' },
  'south-blue': { text: 'text-accent-lime', border: 'border-accent-lime', bar: 'bg-accent-lime' },
  'grand-line': { text: 'text-gold', border: 'border-gold', bar: 'bg-gold' },
  'new-world': { text: 'text-luffy', border: 'border-luffy', bar: 'bg-luffy' },
  'calm-belt': { text: 'text-accent-silver', border: 'border-accent-silver', bar: 'bg-accent-silver' },
  'red-line': { text: 'text-luffy', border: 'border-luffy', bar: 'bg-luffy' },
}

/** Denizi temsil eden, orada doğmuş ya da oraya hükmeden karakter */
export const SEA_FACE: Record<string, string> = {
  'east-blue': 'luffy',
  'west-blue': 'robin',
  'north-blue': 'law',
  'south-blue': 'kid',
  'grand-line': 'vivi',
  'new-world': 'kaido',
  'calm-belt': 'hancock',
  'red-line': 'kuma',
}

export const TYPE_LABELS: Record<string, string> = {
  island: 'Ada',
  sea: 'Deniz',
  city: 'Şehir',
  fortress: 'Kale',
  ship: 'Gemi',
  other: 'Bölge',
}

export const DANGER_LABELS = ['', 'Güvenli', 'Düşük', 'Orta', 'Yüksek', 'Ölümcül'] as const

/** Sunucuda çözülmüş lokasyon: arc ve karakter verisi istemciye taşınmaz. */
export type MapLocation = {
  slug: string
  name: string
  sea: string
  seaName: string
  type: string
  description: string
  events: string[]
  danger: number
  image: string
  arcs: { slug: string; name: string }[]
  characters: { slug: string; name: string }[]
}

const JOURNEY_ORDER = [
  'foosha',
  'shells-town',
  'baratie',
  'arlong-park',
  'loguetown',
  'reverse-mountain',
  'alabasta',
  'skypiea',
  'water-7',
  'enies-lobby',
  'thriller-bark',
  'sabaody',
  'amazon-lily',
  'impel-down',
  'marineford',
  'fish-man-island',
  'punk-hazard',
  'dressrosa',
  'zou',
  'whole-cake-island',
  'wano',
  'egghead',
]

export function generateJourneyPath(): string {
  const points = JOURNEY_ORDER.map((slug) => MAP_POSITIONS[slug]).filter(Boolean)
  if (points.length < 2) return ''

  let d = `M ${points[0].x},${points[0].y}`

  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1]
    const curr = points[i]
    const cpx = (prev.x + curr.x) / 2
    const cpy1 = prev.y
    const cpy2 = curr.y
    d += ` C ${cpx},${cpy1} ${cpx},${cpy2} ${curr.x},${curr.y}`
  }

  return d
}
