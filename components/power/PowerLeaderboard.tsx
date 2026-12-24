'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { FilterSelect } from '@/components/related/FilterChip'
import { tidy } from '@/components/related/format'
import { SORT_KEYS, shortName, sortRoster, statLabel, statValue, type Fighter, type SortKey } from '@/components/power/roster'
import { getCharacterThumb } from '@/lib/constants/images'

const TIERS = [
  { min: 92, label: 'İmparator Seviyesi' },
  { min: 80, label: 'Komutan Seviyesi' },
  { min: 65, label: 'Süpernova Seviyesi' },
  { min: 0, label: 'Yükselenler' },
] as const

const OPTIONS = SORT_KEYS.map((key) => ({ value: key, label: statLabel(key) }))

type Group = { label: string; rows: { fighter: Fighter; rank: number }[] }

/* Kademe yalnız genel güçte anlamlı; tek özellikte liste tek parça kalır. */
function groupBy(sort: SortKey): Group[] {
  const ranked = sortRoster(sort).map((fighter, i) => ({ fighter, rank: i + 1 }))
  if (sort !== 'overall') return [{ label: statLabel(sort), rows: ranked }]
  const tierOf = (overall: number) => TIERS.find((t) => overall >= t.min)?.label
  return TIERS.map(({ label }) => ({ label, rows: ranked.filter((r) => tierOf(r.fighter.power.overall) === label) })).filter((g) => g.rows.length > 0)
}

export default function PowerLeaderboard() {
  const [sort, setSort] = useState<SortKey>('overall')
  const groups = useMemo(() => groupBy(sort), [sort])

  return (
    <>
      <FilterSelect label="Sıralama ölçütü" value={sort} onChange={(v) => setSort(v as SortKey)} options={OPTIONS} />

      <div className="mt-12 space-y-14 sm:mt-16 sm:space-y-20">
        {groups.map((group) => (
          <section key={group.label} aria-label={group.label} className="grid gap-4 lg:grid-cols-[15rem_1fr] lg:gap-12">
            <h2 className="self-start text-2xl font-bold leading-tight text-pirate-text lg:sticky lg:top-24">{group.label}</h2>
            <ol className="min-w-0">
              {group.rows.map(({ fighter, rank }) => {
                const { character, power } = fighter
                const value = statValue(power, sort)
                return (
                  <li key={character.slug} value={rank} className="border-t border-ink/10">
                    <Link href={`/characters/${character.slug}`} className="row-link flex items-center gap-4 py-3 sm:gap-6">
                      <span className="w-6 flex-shrink-0 text-base tabular-nums text-pirate-muted">{rank}</span>
                      <Image src={getCharacterThumb(character.slug)} alt="" width={56} height={56} className="h-14 w-14 flex-shrink-0 rounded-full object-cover object-top" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-lg font-semibold leading-snug">{shortName(character)}</span>
                        {character.epithet && <span className="block truncate text-sm text-pirate-muted">{tidy(character.epithet)}</span>}
                      </span>
                      <span className="w-10 flex-shrink-0 text-right text-lg font-semibold tabular-nums">{value || 'Yok'}</span>
                    </Link>
                  </li>
                )
              })}
            </ol>
          </section>
        ))}
      </div>
    </>
  )
}
