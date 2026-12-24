'use client'

import { useDeferredValue, useMemo, useState } from 'react'
import { FilterTabs, NoResults, SearchField, ShowMore } from '@/components/lore/ListControls'
import { CREW_FILTERS } from '@/lib/constants/bounties'
import { cn, matchesSearch } from '@/lib/utils'
import BountyRow from './BountyRow'
import WantedPoster from './WantedPoster'
import type { BountyTier, RankedBounty } from './types'

const PAGE_SIZE = 24

/* Masaüstünde ikinci, birinci, üçüncü sırası; telefonda birinci tam satır. */
const PODIUM = [
  { place: 'order-1 col-span-2 mx-auto w-full max-w-[24rem] lg:order-2 lg:col-span-1', tilt: '' },
  { place: 'order-2 lg:order-1 lg:px-6', tilt: '-rotate-1' },
  { place: 'order-3 lg:px-6', tilt: 'rotate-1' },
]

export default function BountyBoard({ entries, tiers }: { entries: RankedBounty[]; tiers: BountyTier[] }) {
  const [crew, setCrew] = useState('')
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(PAGE_SIZE)
  const search = useDeferredValue(query)
  const filtering = crew !== '' || search.trim() !== ''

  const crewOptions = useMemo(
    () =>
      CREW_FILTERS.map((c) => ({
        value: c.value,
        label: c.label,
        count: c.value ? entries.filter((e) => e.crew.includes(c.value)).length : entries.length,
      })),
    [entries],
  )

  const list = useMemo(
    () =>
      entries.filter(
        (e) => (filtering || e.rank > 3) && (!crew || e.crew.includes(crew)) && matchesSearch(search, e.name, e.epithet, e.crew),
      ),
    [entries, crew, search, filtering],
  )

  const visible = list.slice(0, limit)
  const groups = tiers
    .map((tier, i) => ({
      tier,
      rows: visible.filter((e) => e.amount >= tier.min && (i === 0 || e.amount < tiers[i - 1].min)),
    }))
    .filter((g) => g.rows.length > 0)

  const reset = () => {
    setCrew('')
    setQuery('')
  }

  return (
    <>
      <section aria-labelledby="top-bounties">
        <h2 id="top-bounties" className="mb-8 text-3xl font-extrabold text-pirate-text sm:text-4xl">En Pahalı Üç Baş</h2>
        <ol className="grid grid-cols-2 items-start gap-x-4 gap-y-8 lg:grid-cols-3 lg:items-end">
          {entries.slice(0, 3).map((e, i) => (
            <WantedPoster key={e.name} entry={e} priority={i === 0} className={PODIUM[i].place} tilt={PODIUM[i].tilt} />
          ))}
        </ol>
      </section>

      <section aria-labelledby="all-bounties" className="mt-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 id="all-bounties" className="text-3xl font-extrabold text-pirate-text sm:text-4xl">Ödül Sıralaması</h2>
          <p aria-live="polite" className="text-sm tabular-nums text-pirate-muted">
            {filtering ? `${list.length} korsan bulundu` : 'Ödüller berry cinsinden'}
          </p>
        </div>
        <div className="mb-8 space-y-3">
          <SearchField value={query} onChange={setQuery} label="Karakter, lakap ya da mürettebat ara" />
          <FilterTabs options={crewOptions} value={crew} onChange={setCrew} label="Mürettebat" />
        </div>

        {list.length === 0 ? (
          <NoResults title="Bu İsimde Aranan Yok" onReset={reset} />
        ) : (
          <div className="space-y-8">
            {groups.map(({ tier, rows }) => (
              <div key={tier.id}>
                <h3 className="mb-3 flex items-center gap-3 text-xl font-extrabold text-pirate-text">
                  <span aria-hidden className={cn('h-5 w-2 -skew-x-12', tier.bar)} />
                  {tier.label}
                </h3>
                <ol className="overflow-hidden rounded-2xl bg-ocean-surface shadow-card">
                  {rows.map((e) => (
                    <BountyRow key={e.name} entry={e} top={entries[0].amount} bar={tier.bar} />
                  ))}
                </ol>
              </div>
            ))}
          </div>
        )}
        <ShowMore shown={visible.length} total={list.length} noun="korsan" onClick={() => setLimit(list.length)} />
      </section>
    </>
  )
}
