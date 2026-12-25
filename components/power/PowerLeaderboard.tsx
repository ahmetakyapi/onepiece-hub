'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import GroupHead from '@/components/related/GroupHead'
import Link from '@/components/ui/Link'
import { FilterSelect } from '@/components/related/FilterChip'
import { tidy } from '@/components/related/format'
import { SORT_KEYS, shortName, sortRoster, statLabel, statValue, type Fighter, type SortKey } from '@/components/power/roster'
import { getCharacterImage, getCharacterThumb } from '@/lib/constants/images'
import { cn } from '@/lib/utils'
import { EASE } from '@/lib/variants'

const TIERS = [
  { min: 92, label: 'İmparator Seviyesi' },
  { min: 80, label: 'Komutan Seviyesi' },
  { min: 65, label: 'Süpernova Seviyesi' },
  { min: 0, label: 'Yükselenler' },
] as const

const OPTIONS = SORT_KEYS.map((key) => ({ value: key, label: statLabel(key) }))

type Group = { label: string; rows: { fighter: Fighter; rank: number }[] }

/** Podyum: ortada birinci, solunda ikinci, sağında üçüncü. Okuma sırası 1, 2, 3 kalır. */
const PODIUM = ['order-2 pb-0', 'order-1 pt-10 sm:pt-20', 'order-3 pt-16 sm:pt-32']

/* Ölçüt değişince satırlar yeni sırasına kayar (Framer `layout`).
   Kademe yalnız genel güçte anlamlı; tek özellikte liste tek parça kalır. */
function groupBy(sort: SortKey): Group[] {
  const ranked = sortRoster(sort).map((fighter, i) => ({ fighter, rank: i + 1 })).slice(3)
  if (sort !== 'overall') return [{ label: statLabel(sort), rows: ranked }]
  const tierOf = (overall: number) => TIERS.find((t) => overall >= t.min)?.label
  return TIERS.map(({ label }) => ({ label, rows: ranked.filter((r) => tierOf(r.fighter.power.overall) === label) })).filter((g) => g.rows.length > 0)
}

export default function PowerLeaderboard() {
  const [sort, setSort] = useState<SortKey>('overall')
  const groups = useMemo(() => groupBy(sort), [sort])
  const top = useMemo(() => sortRoster(sort).slice(0, 3), [sort])

  return (
    <>
      <FilterSelect label="Sıralama ölçütü" value={sort} onChange={(v) => setSort(v as SortKey)} options={OPTIONS} />

      <ol key={sort} aria-label="İlk üç" className="flip-in mt-10 flex items-end gap-3 [perspective:70rem] sm:gap-5">
        {top.map(({ character, power }, i) => (
          <li key={character.slug} className={cn('min-w-0 flex-1', PODIUM[i])} style={{ '--i': i } as React.CSSProperties}>
            <Link href={`/characters/${character.slug}`} className={cn('card tilt', i === 0 && 'shine')}>
              <span className={cn('still block', i === 0 ? 'aspect-[3/4] sm:aspect-square' : i === 1 ? 'aspect-[4/5] sm:aspect-[6/5]' : 'aspect-square sm:aspect-[3/2]')}>
                <Image src={getCharacterImage(character.slug)} alt="" fill priority sizes="(min-width: 1024px) 400px, 33vw" className="object-top" />
              </span>
              <span className="block p-3 sm:p-6">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-bold leading-tight [overflow-wrap:anywhere] sm:truncate sm:text-2xl">{shortName(character)}</span>
                  <span className="hidden text-2xl font-bold tabular-nums text-gold sm:block">{statValue(power, sort)}</span>
                </span>
                <span className="mt-0.5 block text-sm text-pirate-muted sm:text-base">{i + 1}. sırada</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="mt-16 space-y-16 sm:mt-24 sm:space-y-24">
        {groups.map((group) => (
          <section key={group.label} aria-label={group.label} className="grid gap-4 lg:grid-cols-[15rem_1fr] lg:gap-12">
            <div className="self-start lg:sticky lg:top-24"><GroupHead title={group.label} note={`${group.rows.length} karakter`} /></div>
            <ol className="min-w-0 space-y-2.5">
              {group.rows.map(({ fighter, rank }) => {
                const { character, power } = fighter
                const value = statValue(power, sort)
                return (
                  <motion.li key={character.slug} layout="position" transition={{ duration: 0.6, ease: EASE }} value={rank}>
                    <Link href={`/characters/${character.slug}`} className="card flex items-center gap-3 p-3 pr-5 sm:gap-5">
                      <span className="w-7 flex-shrink-0 text-center text-base font-semibold tabular-nums text-pirate-muted">{rank}</span>
                      <Image src={getCharacterThumb(character.slug)} alt="" width={56} height={56} className="h-14 w-14 flex-shrink-0 rounded-xl object-cover object-top" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-lg font-semibold leading-snug">{shortName(character)}</span>
                        {character.epithet && <span className="block truncate text-sm text-pirate-muted">{tidy(character.epithet)}</span>}
                        <span aria-hidden className="mt-2 block h-1.5 rounded-full bg-ink/10">
                          <span className="fx-bar block h-full rounded-full bg-sun transition-[width] duration-700" style={{ width: `${value}%` }} />
                        </span>
                      </span>
                      <span className="w-10 flex-shrink-0 text-right text-lg font-semibold tabular-nums">{value || 'Yok'}</span>
                    </Link>
                  </motion.li>
                )
              })}
            </ol>
          </section>
        ))}
      </div>
    </>
  )
}
