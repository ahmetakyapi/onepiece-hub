'use client'

import { Fragment, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import FilterChip, { FilterRail } from '@/components/related/FilterChip'
import { tidy } from '@/components/related/format'
import { ROSTER, STAT_KEYS, sortRoster, statLabel, statValue, type Fighter, type SortKey } from '@/components/power/roster'
import { getCharacterImage, getCharacterThumb } from '@/lib/constants/images'
import { cn } from '@/lib/utils'

const SORT_KEYS: readonly SortKey[] = ['overall', ...STAT_KEYS]

const TIERS = [
  { min: 92, label: 'İmparator Seviyesi' },
  { min: 80, label: 'Komutan Seviyesi' },
  { min: 65, label: 'Süpernova Seviyesi' },
  { min: 0, label: 'Yükselenler' },
] as const

const tierOf = (overall: number) => TIERS.find((t) => overall >= t.min)?.label ?? ''

/* Podyum: telefonda birinci tam genişlik, ikinci ve üçüncü altında yan yana.
   Geniş ekranda 2 · 1 · 3 dizilir, birinci yüksekte durur. */
const PLACES = [
  { box: 'col-span-2 h-[25rem] md:order-2 md:col-span-1 md:h-[34rem]', rank: 'text-gold', size: 'text-8xl md:text-9xl' },
  { box: 'h-64 md:order-1 md:h-[28rem]', rank: 'text-accent-silver', size: 'text-6xl md:text-8xl' },
  { box: 'h-64 md:order-3 md:h-[25rem]', rank: 'text-accent-bronze', size: 'text-6xl md:text-8xl' },
] as const

function PodiumCard({ fighter, place, value }: { fighter: Fighter; place: number; value: number }) {
  const { character } = fighter
  const look = PLACES[place]
  return (
    <Link
      href={`/characters/${character.slug}`}
      className={cn('scene-dark group relative block self-end overflow-hidden rounded-xl bg-ocean-elevated shadow-card outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold', look.box)}
    >
      <Image src={getCharacterImage(character.slug)} alt="" fill priority={place === 0} sizes="(min-width: 768px) 400px, 100vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.05] motion-reduce:transition-none" />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/20 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-6">
        <span className="min-w-0">
          <span className={cn('block font-extrabold leading-[0.85] tracking-tighter', look.rank, look.size)}>
            {place + 1}<span className="sr-only">. sıra</span>
          </span>
          <span className={cn('mt-3 block font-extrabold leading-tight text-pirate-text', place === 0 ? 'text-2xl md:text-3xl' : 'text-base md:text-2xl')}>
            {character.name.replace(/\s*\(.*\)/, '')}
          </span>
          {character.epithet && <span className={cn('text-sm text-pirate-text/85', place === 0 ? 'block' : 'hidden md:block')}>{tidy(character.epithet)}</span>}
        </span>
        <span className={cn('font-mono font-bold tabular-nums text-pirate-text', place === 0 ? 'text-4xl md:text-5xl' : 'text-2xl md:text-4xl')}>{value}</span>
      </span>
      <span aria-hidden className={cn('absolute inset-0 rounded-[inherit] border-current opacity-60 transition-opacity group-hover:opacity-100', look.rank, place === 0 ? 'border-2' : 'border')} />
    </Link>
  )
}

export default function PowerLeaderboard() {
  const [sort, setSort] = useState<SortKey>('overall')
  const sorted = useMemo(() => sortRoster(sort), [sort])

  return (
    <>
      <FilterRail label="Sıralama ölçütü">
        {SORT_KEYS.map((key) => <FilterChip key={key} active={sort === key} onClick={() => setSort(key)} label={statLabel(key)} />)}
      </FilterRail>
      <p role="status" className="mb-5 mt-6 text-sm text-pirate-muted">
        <strong className="font-bold text-pirate-text">{ROSTER.length}</strong> karakter, {statLabel(sort).toLocaleLowerCase('tr-TR')} puanına göre sıralı
      </p>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {sorted.slice(0, 3).map((f, i) => <PodiumCard key={f.character.slug} fighter={f} place={i} value={statValue(f.power, sort)} />)}
      </div>

      <ol start={4} className="mt-10">
        {sorted.slice(3).map((fighter, i, rows) => {
          const { character, power } = fighter
          const value = statValue(power, sort)
          const tier = tierOf(power.overall)
          /* Kademe başlığı yalnız genel güçte anlamlı; tek özellikte sıra karışır */
          const showTier = sort === 'overall' && (i === 0 || tierOf(rows[i - 1].power.overall) !== tier)
          return (
            <Fragment key={character.slug}>
              {showTier && (
                <li className="list-none pb-3 pt-8 first:pt-0">
                  <h2 className="text-xl font-extrabold text-pirate-text sm:text-2xl">{tier}</h2>
                </li>
              )}
              <li className="border-t border-pirate-border last:border-b">
                <Link
                  href={`/characters/${character.slug}`}
                  className="group grid grid-cols-[1.75rem_3.25rem_minmax(0,1fr)_2.25rem] items-center gap-3 py-2 transition-colors hover:bg-ink/[0.04] sm:grid-cols-[2.5rem_3.5rem_minmax(0,16rem)_minmax(0,1fr)_3rem] sm:gap-5 sm:px-3"
                >
                  <span className="text-right font-mono text-base font-bold tabular-nums text-pirate-muted">{i + 4}</span>
                  <span className="relative block h-[3.25rem] w-[3.25rem] overflow-hidden rounded-lg bg-ocean-elevated sm:h-14 sm:w-14">
                    <Image src={getCharacterThumb(character.slug)} alt="" fill sizes="56px" className="object-cover object-top" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-base font-bold text-pirate-text transition-colors group-hover:text-gold">{character.name.replace(/\s*\(.*\)/, '')}</span>
                    <span className="block truncate text-sm text-pirate-muted">{character.epithet && tidy(character.epithet)}</span>
                    <span aria-hidden className="mt-1.5 block h-1 overflow-hidden rounded-full bg-ink/10 sm:hidden">
                      <span className="block h-full origin-left bg-gold" style={{ transform: `scaleX(${value / 100})` }} />
                    </span>
                  </span>
                  <span aria-hidden className="hidden h-2 overflow-hidden rounded-full bg-ink/10 sm:block">
                    <span className="block h-full origin-left rounded-full bg-gold transition-transform duration-500" style={{ transform: `scaleX(${value / 100})` }} />
                  </span>
                  <span className="text-right font-mono text-lg font-bold tabular-nums text-pirate-text">{value === 0 ? 'Yok' : value}</span>
                </Link>
              </li>
            </Fragment>
          )
        })}
      </ol>
    </>
  )
}
