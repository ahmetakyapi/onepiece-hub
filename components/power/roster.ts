import { CHARACTERS } from '@/lib/constants/characters'
import { POWER_LEVELS, STAT_LABELS, type PowerStats } from '@/lib/constants/power-levels'
import type { Character } from '@/types'

/* Güç verisi olan karakterler: /power, /power-ranking ve /vs aynı listeyi okur. */

export type StatKey = keyof PowerStats['stats']
export type SortKey = 'overall' | StatKey
export type Fighter = { character: Character; power: PowerStats }

export const STAT_KEYS: readonly StatKey[] = ['strength', 'speed', 'haki', 'devilFruit', 'intelligence', 'endurance']
export const SORT_KEYS: readonly SortKey[] = ['overall', ...STAT_KEYS]

export const statLabel = (key: SortKey) => (key === 'overall' ? 'Genel Güç' : STAT_LABELS[key].label)

/** "Edward Newgate (Beyaz Sakal)" → "Edward Newgate" */
export const shortName = (c: Character) => c.name.replace(/\s*\(.*\)/, '')

export const statValue = (power: PowerStats, key: SortKey) => (key === 'overall' ? power.overall : power.stats[key])

const bySlug = new Map(CHARACTERS.map((c) => [c.slug, c]))

export const ROSTER: readonly Fighter[] = POWER_LEVELS
  .flatMap((power) => {
    const character = bySlug.get(power.slug)
    return character ? [{ character, power }] : []
  })
  .sort((a, b) => b.power.overall - a.power.overall)

export const getFighter = (slug: string) => ROSTER.find((f) => f.character.slug === slug)

/** Eşitlikte genel güç belirler, sıra süzgeçten süzgece zıplamaz. */
export function sortRoster(key: SortKey): Fighter[] {
  return [...ROSTER].sort((a, b) => statValue(b.power, key) - statValue(a.power, key) || b.power.overall - a.power.overall)
}
