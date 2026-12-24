import { ARCS } from '@/lib/constants/arcs'
import { BATTLES } from '@/lib/constants/battles'
import { getArcImage, getCharacterImage } from '@/lib/constants/images'
import type { Battle } from '@/types'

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

/** Arc adı sitenin geri kalanıyla aynı yazılır; kaynak veri "Wano (flashback)" diyebiliyor. */
export function arcName(battle: Battle): string {
  return ARCS.find((a) => a.slug === battle.arcSlug)?.name ?? battle.arc.replace(/\s*\(.*\)/, '')
}

export type Side = 'side1' | 'side2'

/** Tarafın yüzü. Portresi olmayan rakip için savaşın geçtiği arc'ın kapağı. */
export function sideImage(battle: Battle, side: Side): string {
  const [slug] = battle.participantSlugs?.[side] ?? []
  return (slug && getCharacterImage(slug)) || getArcImage(battle.arcSlug)
}

export function winnerText(battle: Battle): string {
  if (battle.winner === 'draw') return 'Berabere bitti'
  if (battle.winner === 'interrupted') return 'Yarıda kaldı'
  return `Kazanan: ${shortName(battle.participants[battle.winner][0])}`
}

/** Hikâye sırası: savaşın geçtiği arc'ın yeri, aynı arc içinde bölüm numarası. */
const ARC_ORDER = new Map(ARCS.map((a, i) => [a.slug, i]))
const firstEpisode = (b: Battle) => Number(b.episodes?.match(/\d+/)?.[0] ?? 0)

export const ORDERED = [...BATTLES].sort(
  (a, b) => (ARC_ORDER.get(a.arcSlug) ?? 99) - (ARC_ORDER.get(b.arcSlug) ?? 99) || firstEpisode(a) - firstEpisode(b),
)
