/* Harita düzlemi: 1200 × 860 birim. Red Line ortada dikey, Grand Line yatay.
   Duraklar üç sıraya zikzak dizilir: her adın altında kendi yeri olsun,
   telefonda da parmak komşu noktaya değmesin. */
export const MAP_WIDTH = 1200
export const MAP_HEIGHT = 860

export const MAP_POSITIONS: Record<string, { x: number; y: number }> = {
  // East Blue
  loguetown: { x: 640, y: 690 },
  'arlong-park': { x: 750, y: 765 },
  baratie: { x: 860, y: 690 },
  'shells-town': { x: 970, y: 765 },
  foosha: { x: 1085, y: 690 },

  // Grand Line, Paradise yarısı
  'reverse-mountain': { x: 632, y: 335 },
  alabasta: { x: 690, y: 415 },
  skypiea: { x: 752, y: 490 },
  'water-7': { x: 815, y: 335 },
  'enies-lobby': { x: 885, y: 415 },
  'thriller-bark': { x: 955, y: 490 },
  sabaody: { x: 1025, y: 335 },
  marineford: { x: 1110, y: 415 },

  // Calm Belt
  'amazon-lily': { x: 860, y: 572 },
  'impel-down': { x: 1060, y: 572 },

  // New World
  'fish-man-island': { x: 440, y: 490 },
  'punk-hazard': { x: 418, y: 335 },
  dressrosa: { x: 352, y: 415 },
  zou: { x: 290, y: 490 },
  'whole-cake-island': { x: 236, y: 335 },
  wano: { x: 178, y: 415 },
  egghead: { x: 122, y: 490 },
  'laugh-tale': { x: 72, y: 335 },

  // Red Line
  'mary-geoise': { x: 530, y: 215 },
}

export const TYPE_LABELS: Record<string, string> = {
  island: 'Ada',
  sea: 'Deniz',
  city: 'Şehir',
  fortress: 'Kale',
  ship: 'Gemi',
  other: 'Bölge',
}

export const DANGER_LABELS = ['', 'çok düşük', 'düşük', 'orta', 'yüksek', 'ölümcül'] as const

/** Sunucuda çözülmüş lokasyon: arc ve karakter verisi istemciye taşınmaz. */
export type MapLocation = {
  slug: string
  name: string
  /** Haritadaki kısa ad */
  label: string
  seaName: string
  type: string
  description: string
  events: string[]
  danger: number
  image: string
  arcs: { slug: string; name: string }[]
  characters: { slug: string; name: string }[]
}

/** Hasır Şapkalar'ın yolu. Harita çizgisi ve Önceki / Sonraki bu sırayı izler. */
export const JOURNEY_ORDER = [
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

/** `until`: yalnız o durağa kadar olan parça */
export function generateJourneyPath(until = JOURNEY_ORDER.length): string {
  const points = JOURNEY_ORDER.slice(0, until + 1).map((slug) => MAP_POSITIONS[slug]).filter(Boolean)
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
