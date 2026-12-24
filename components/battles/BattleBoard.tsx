'use client'

import { memo, useCallback, useDeferredValue, useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import { ArrowRight } from 'lucide-react'
import Meter from '@/components/lore/Meter'
import { FilterTabs, NoResults, SearchField, ShowMore } from '@/components/lore/ListControls'
import { tidy } from '@/components/lore/text'
import { BATTLES, BATTLE_CATEGORIES } from '@/lib/constants/battles'
import { cn, matchesSearch } from '@/lib/utils'
import type { Battle } from '@/types'
import VersusPoster from './VersusPoster'
import { arcName, battleTitle, CATEGORY_TONE, FEATURED, ORDERED } from './battle-view'

const BattleSheet = dynamic(() => import('./BattleSheet'), { ssr: false })

const PAGE_SIZE = 12

type SortKey = 'story' | 'power' | 'emotion'

const SORTS: { value: SortKey; label: string }[] = [
  { value: 'story', label: 'Öne çıkanlar' },
  { value: 'power', label: 'En güçlü' },
  { value: 'emotion', label: 'En duygusal' },
]

const CATEGORY_OPTIONS = [
  { value: '', label: 'Hepsi', count: BATTLES.length },
  ...Object.entries(BATTLE_CATEGORIES).map(([value, { label }]) => ({
    value,
    label,
    count: BATTLES.filter((b) => b.category === value).length,
  })),
]

const BattleCard = memo(function BattleCard({ battle, onOpen }: { battle: Battle; onOpen: (b: Battle) => void }) {
  return (
    <li className="reveal group relative flex flex-col overflow-hidden rounded-2xl bg-ocean-surface shadow-card transition-shadow focus-within:ring-2 focus-within:ring-gold hover:shadow-card-hover">
      <h3 className="sr-only">{battleTitle(battle)}</h3>
      <VersusPoster battle={battle} className="aspect-[2/1] w-full sm:aspect-[16/11]" />
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="flex items-baseline justify-between gap-3 text-sm">
          <span className="font-bold text-pirate-text">{arcName(battle)}</span>
          <span className={cn('font-semibold', CATEGORY_TONE[battle.category])}>{BATTLE_CATEGORIES[battle.category].label}</span>
        </p>
        <p className="mt-2 line-clamp-2 text-sm text-pirate-muted">{tidy(battle.significance)}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-sm">
          <span className="flex items-center gap-2 text-pirate-muted">
            Güç <Meter label="Güç" value={battle.powerLevel} />
          </span>
          <button
            type="button"
            onClick={() => onOpen(battle)}
            className="flex items-center gap-1.5 font-semibold text-pirate-text outline-none transition-colors after:absolute after:inset-0 group-hover:text-gold"
          >
            Ayrıntılar
            <span className="sr-only">: {battleTitle(battle)}</span>
            <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </li>
  )
})

export default function BattleBoard() {
  const [category, setCategory] = useState('')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortKey>('story')
  const [limit, setLimit] = useState(PAGE_SIZE)
  const [open, setOpen] = useState<Battle | null>(null)
  const search = useDeferredValue(query)

  const filtering = category !== '' || search.trim() !== ''

  const battles = useMemo(() => {
    const list = ORDERED.filter(
      (b) =>
        (filtering || b !== FEATURED) &&
        (!category || b.category === category) &&
        matchesSearch(search, b.name, b.arc, ...b.participants.side1, ...b.participants.side2),
    )
    if (sort === 'power') list.sort((a, b) => b.powerLevel - a.powerLevel)
    if (sort === 'emotion') list.sort((a, b) => b.emotionalWeight - a.emotionalWeight)
    return list
  }, [category, search, sort, filtering])

  const openBattle = useCallback((b: Battle) => setOpen(b), [])
  const reset = () => {
    setCategory('')
    setQuery('')
  }

  return (
    <>
      <section
        aria-labelledby="featured-battle"
        className="group overflow-hidden rounded-3xl bg-ocean-surface shadow-card"
      >
        <VersusPoster battle={FEATURED} size="stage" className="h-72 sm:h-[26rem]" />
        <div className="grid gap-5 p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-10 sm:p-8">
          <div>
            <h2 id="featured-battle" className="text-2xl font-extrabold text-pirate-text sm:text-4xl">{battleTitle(FEATURED)}</h2>
            <p className="mt-2 max-w-3xl text-base text-pirate-muted">{tidy(FEATURED.significance)}</p>
          </div>
          <button type="button" onClick={() => setOpen(FEATURED)} className="btn-gold">
            Savaşı Anlat
            <ArrowRight aria-hidden className="h-4 w-4" />
          </button>
        </div>
      </section>

      <section aria-labelledby="all-battles" className="mt-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 id="all-battles" className="text-3xl font-extrabold text-pirate-text sm:text-4xl">Bütün Karşılaşmalar</h2>
          <p aria-live="polite" className="text-sm tabular-nums text-pirate-muted">{battles.length} savaş</p>
        </div>
        <div className="mb-6 space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row">
            <SearchField value={query} onChange={setQuery} label="Savaş, karakter ya da arc ara" className="sm:flex-1" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label="Sıralama"
              className="h-12 w-full rounded-xl border border-ink/15 bg-ocean-surface px-3 text-sm font-semibold text-pirate-text focus:border-gold focus:outline-none sm:w-44"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
          <FilterTabs options={CATEGORY_OPTIONS} value={category} onChange={setCategory} label="Savaş türü" />
        </div>

        {battles.length === 0 ? (
          <NoResults title="Böyle Bir Savaş Yok" onReset={reset} />
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {battles.slice(0, limit).map((b) => (
              <BattleCard key={b.slug} battle={b} onOpen={openBattle} />
            ))}
          </ul>
        )}
        <ShowMore shown={Math.min(limit, battles.length)} total={battles.length} noun="savaş" onClick={() => setLimit(battles.length)} />
      </section>

      {open && <BattleSheet battle={open} onClose={() => setOpen(null)} />}
    </>
  )
}
