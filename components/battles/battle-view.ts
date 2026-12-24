import { BATTLES } from '@/lib/constants/battles'
import { getArcImage, getCharacterImage } from '@/lib/constants/images'
import type { Battle } from '@/types'

/* Verideki taraf listesi bazı savaşlarda eksik (ör. "3 Amiral" yazıp yalnız
   Akainu'yu bağlıyor). Afişte görünecek ek yüzler. */
const EXTRA_CAST: Record<string, { side1?: string[]; side2?: string[] }> = {
  'marineford-war': { side2: ['akainu', 'aokiji', 'kizaru'] },
}

export function battleTitle(battle: Battle): string {
  return battle.name
    .replace(/\s*\(Rematch.*\)/, ' Rövanş')
    .replace(/\s*\((.*)\)/, ' $1')
    .replace(/\s*\+ Ohara Flashback/, '')
}

/** "Edward Newgate / Whitebeard" → "Edward Newgate", "Jabra (CP9)" → "Jabra" */
export function shortName(name: string): string {
  return name.split(' / ')[0].replace(/\s*\(.*\)/, '')
}

/** "Wano (flashback)" → "Wano" */
export function arcName(battle: Battle): string {
  return battle.arc.replace(/\s*\(.*\)/, '')
}

export type Side = 'side1' | 'side2'

/** Tarafın portreleri. Portresi olmayan rakip için savaşın geçtiği arc'ın kapağı. */
export function sideImages(battle: Battle, side: Side): string[] {
  const slugs = EXTRA_CAST[battle.slug]?.[side] ?? battle.participantSlugs?.[side] ?? []
  const images = slugs.map(getCharacterImage).filter(Boolean)
  return images.length > 0 ? images : [getArcImage(battle.arcSlug)].filter(Boolean)
}

export function winnerText(battle: Battle): string {
  if (battle.winner === 'draw') return 'Berabere bitti'
  if (battle.winner === 'interrupted') return 'Yarıda kaldı'
  return `Kazanan: ${shortName(battle.participants[battle.winner][0])}`
}

export const CATEGORY_TONE: Record<Battle['category'], string> = {
  epic: 'text-gold',
  emotional: 'text-sea-light',
  rivalry: 'text-luffy',
  war: 'text-fruit',
  'turning-point': 'text-accent-emerald',
}

export const FEATURED = BATTLES.reduce((best, b) =>
  b.powerLevel + b.emotionalWeight > best.powerLevel + best.emotionalWeight ? b : best,
)

/* Karşılaşmaların yarısı Luffy'nin. Ötekilerle dönüşümlü dizilince aynı
   portre yan yana gelmez. */
function alternate(battles: Battle[]): Battle[] {
  const isLuffy = (b: Battle) => sideImages(b, 'side1')[0] === getCharacterImage('luffy')
  const luffy = battles.filter(isLuffy)
  const others = battles.filter((b) => !isLuffy(b))
  return Array.from({ length: Math.max(luffy.length, others.length) }, (_, i) => [luffy[i], others[i]])
    .flat()
    .filter((b): b is Battle => b !== undefined)
}

export const ORDERED = alternate(BATTLES)
