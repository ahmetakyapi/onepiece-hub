'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { Plus, X } from 'lucide-react'
import Link from '@/components/ui/Link'
import RadarChart from '@/components/power-ranking/RadarChart'
import { ROSTER, STAT_KEYS, getFighter, sortRoster, statLabel, statValue, type Fighter, type SortKey } from '@/components/power/roster'
import { tidy } from '@/components/related/format'
import { getCharacterImage, getCharacterThumb } from '@/lib/constants/images'
import { cn } from '@/lib/utils'

type Slot = 'main' | 'rival'

const SORT_KEYS: readonly SortKey[] = ['overall', ...STAT_KEYS]
const COLORS = { main: 'rgb(var(--gold))', rival: 'rgb(var(--sea-light))' } as const

const shortName = (f: Fighter) => f.character.name.replace(/\s*\(.*\)/, '')

function Portrait({ fighter, slot, compact }: { fighter: Fighter; slot: Slot; compact: boolean }) {
  return (
    <div className="relative h-full flex-1 overflow-hidden">
      <Image key={fighter.character.slug} src={getCharacterImage(fighter.character.slug)} alt={fighter.character.name} fill priority={slot === 'main'} sizes="(min-width: 1024px) 460px, 100vw" className="animate-fade-in object-cover object-top" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
        <p className={cn('stat-number font-extrabold leading-none', slot === 'main' ? 'text-gold' : 'text-sea-light', compact ? 'text-5xl' : 'text-7xl')}>{fighter.power.overall}</p>
        <h2 className={cn('mt-2 font-extrabold leading-tight text-pirate-text', compact ? 'text-lg sm:text-xl' : 'text-2xl sm:text-3xl')}>
          <Link href={`/characters/${fighter.character.slug}`} className="hover:underline">{shortName(fighter)}</Link>
        </h2>
        {!compact && fighter.character.epithet && <p className="text-base text-pirate-text/85">{tidy(fighter.character.epithet)}</p>}
      </div>
    </div>
  )
}

export default function PowerRankingClient() {
  const [mainSlug, setMainSlug] = useState(ROSTER[0].character.slug)
  const [rivalSlug, setRivalSlug] = useState<string | null>(null)
  const [slot, setSlot] = useState<Slot>('main')
  const [sort, setSort] = useState<SortKey>('overall')

  const main = getFighter(mainSlug) ?? ROSTER[0]
  const rival = rivalSlug ? getFighter(rivalSlug) : undefined
  const rows = useMemo(() => sortRoster(sort), [sort])

  const pick = (slug: string) => {
    if (slot === 'main') {
      if (slug === rivalSlug) setRivalSlug(mainSlug)
      setMainSlug(slug)
    } else if (slug !== mainSlug) {
      setRivalSlug(slug)
    }
  }

  const clearRival = () => { setRivalSlug(null); setSlot('main') }

  return (
    <>
      {/* ─── Sahne: portre + radar ─── */}
      <section aria-label="Seçili karakter" className="scene-dark overflow-hidden rounded-2xl bg-ocean-surface shadow-card lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex h-[24rem] gap-1 bg-ocean-deep lg:h-auto lg:min-h-[36rem]">
          <Portrait fighter={main} slot="main" compact={Boolean(rival)} />
          {rival && <Portrait fighter={rival} slot="rival" compact />}
        </div>
        <div className="flex flex-col justify-center gap-4 p-4 sm:p-8">
          <RadarChart
            series={[
              { name: shortName(main), stats: main.power.stats, color: COLORS.main },
              ...(rival ? [{ name: shortName(rival), stats: rival.power.stats, color: COLORS.rival }] : []),
            ]}
          />
          <dl className="grid grid-cols-3 gap-x-4 gap-y-4 border-t border-pirate-border pt-5 sm:gap-x-8">
            {STAT_KEYS.map((key) => {
              const a = main.power.stats[key]
              const b = rival?.power.stats[key]
              return (
                <div key={key}>
                  <dt className="text-xs text-pirate-text/80 sm:text-sm">{statLabel(key)}</dt>
                  <dd className="mt-0.5 flex items-baseline gap-2 font-mono text-xl font-bold tabular-nums sm:text-2xl">
                    <span className={b !== undefined && b > a ? 'text-gold/70' : 'text-gold'}>{a || 'Yok'}</span>
                    {b !== undefined && <span className={a > b ? 'text-sea-light/70' : 'text-sea-light'}>{b || 'Yok'}</span>}
                  </dd>
                </div>
              )
            })}
          </dl>
        </div>
      </section>

      {/* ─── Kadro seçici ─── */}
      <section aria-label="Karakter seç" className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" aria-pressed={slot === 'main'} onClick={() => setSlot('main')} className={cn('h-11 rounded-full border px-4 text-sm font-bold transition-colors', slot === 'main' ? 'border-gold bg-gold/15 text-pirate-text' : 'border-pirate-border bg-ocean-surface text-pirate-text')}>
            {shortName(main)}
          </button>
          <button type="button" aria-pressed={slot === 'rival'} onClick={() => setSlot('rival')} className={cn('inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-bold transition-colors', slot === 'rival' ? 'border-sea bg-sea/15 text-pirate-text' : 'border-pirate-border bg-ocean-surface text-pirate-text')}>
            {rival ? shortName(rival) : <><Plus aria-hidden className="h-4 w-4" />Rakip ekle</>}
          </button>
          {rival && (
            <button type="button" onClick={clearRival} aria-label="Rakibi kaldır" className="flex h-11 w-11 items-center justify-center rounded-full text-pirate-muted transition-colors hover:text-pirate-text">
              <X aria-hidden className="h-5 w-5" />
            </button>
          )}
          <p className="w-full text-sm text-pirate-muted sm:ml-2 sm:w-auto">
            {slot === 'main' ? 'İncelemek istediğin karaktere dokun.' : 'Grafiğin üstüne binecek rakibi seç.'}
          </p>
        </div>
        <ul className="scrollbar-thin -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:px-6">
          {ROSTER.map((f) => {
            const { slug } = f.character
            const isMain = slug === mainSlug
            const isRival = slug === rivalSlug
            return (
              <li key={slug} className="flex-shrink-0">
                <button type="button" onClick={() => pick(slug)} aria-pressed={isMain || isRival} disabled={slot === 'rival' && isMain} className="group w-20 text-center disabled:cursor-not-allowed">
                  <span className={cn('relative block h-24 w-20 overflow-hidden rounded-lg bg-ocean-elevated ring-inset transition-opacity', isMain || isRival ? 'opacity-100' : 'opacity-80 group-hover:opacity-100')}>
                    <Image src={getCharacterThumb(slug)} alt="" fill sizes="80px" className="object-cover object-top" />
                    {(isMain || isRival) && <span aria-hidden className={cn('absolute inset-0 rounded-[inherit] ring-[3px] ring-inset', isMain ? 'ring-gold' : 'ring-sea')} />}
                  </span>
                  <span className="mt-1.5 block truncate text-xs font-semibold text-pirate-text">{shortName(f)}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </section>

      {/* ─── Bütün puanlar ─── */}
      <section className="mt-14 sm:mt-20">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-2xl font-extrabold text-pirate-text sm:text-3xl">Bütün Puanlar</h2>
          <select
            aria-label="Tabloyu sırala"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-12 rounded-xl border border-pirate-border bg-ocean-surface px-4 text-base font-semibold text-pirate-text focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
          >
            {SORT_KEYS.map((key) => <option key={key} value={key}>{statLabel(key)}</option>)}
          </select>
        </div>
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-pirate-border text-sm text-pirate-muted">
              <th scope="col" className="py-3 pr-3 font-semibold">Karakter</th>
              {SORT_KEYS.map((key) => (
                <th key={key} scope="col" aria-sort={sort === key ? 'descending' : undefined} className={cn('px-2 py-3 text-right font-semibold', sort === key ? 'text-pirate-text' : 'hidden md:table-cell')}>
                  {statLabel(key)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((f) => (
              <tr key={f.character.slug} className="border-b border-pirate-border/60 transition-colors hover:bg-ink/[0.04]">
                <th scope="row" className="py-1.5 pr-3 font-normal">
                  <Link href={`/characters/${f.character.slug}`} className="flex min-h-11 items-center gap-3 text-base font-bold text-pirate-text hover:text-gold">
                    <span className="relative block h-11 w-11 flex-shrink-0 overflow-hidden rounded-lg bg-ocean-elevated">
                      <Image src={getCharacterThumb(f.character.slug)} alt="" fill sizes="44px" className="object-cover object-top" />
                    </span>
                    {shortName(f)}
                  </Link>
                </th>
                {SORT_KEYS.map((key) => {
                  const value = statValue(f.power, key)
                  return (
                    <td key={key} className={cn('px-2 text-right font-mono text-base tabular-nums', sort === key ? 'font-bold text-gold' : 'hidden text-pirate-text md:table-cell', value === 0 && 'text-pirate-muted')}>
                      {value || 'Yok'}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  )
}
