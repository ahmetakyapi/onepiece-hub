'use client'

import { memo, useCallback, useDeferredValue, useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import Sift from '@/components/motion/Sift'
import { FilterSelect } from '@/components/related/FilterChip'
import NoResults from '@/components/related/NoResults'
import SearchField from '@/components/related/SearchField'
import { tidy } from '@/components/related/format'
import { BATTLE_CATEGORIES } from '@/lib/constants/battles'
import { matchesSearch } from '@/lib/utils'
import type { Battle } from '@/types'
import { arcName, battleTitle, ORDERED } from './battle-view'
import Clash from './Clash'

const BattleSheet = dynamic(() => import('./BattleSheet'), { ssr: false })

const SORTS = [
  { value: 'story', label: 'Hikâye Sırası' },
  { value: 'power', label: 'En Güçlü' },
  { value: 'emotion', label: 'En Duygusal' },
] as const

const CATEGORIES = [
  { value: '', label: 'Bütün Savaşlar' },
  ...Object.entries(BATTLE_CATEGORIES).map(([value, { label }]) => ({ value, label })),
]

/* Savaş kartı: iki taraf kaydırınca yanlardan gelip ortadaki çizgide çarpışır. */
const BattleCard = memo(function BattleCard({ battle, onOpen }: { battle: Battle; onOpen: (b: Battle) => void }) {
  return (
    <button type="button" aria-haspopup="dialog" onClick={() => onOpen(battle)} className="card h-full w-full text-left">
      <Clash battle={battle} sizes="(min-width: 640px) 360px, 60vw" />
      <span className="block p-5 sm:p-6">
        <span className="flex items-baseline justify-between gap-4">
          <span className="text-lg font-bold leading-snug sm:text-xl">{battleTitle(battle)}</span>
          <span className="flex-shrink-0 text-sm text-pirate-muted">{arcName(battle)}</span>
        </span>
        <span className="mt-2 line-clamp-2 text-base text-pirate-muted">{tidy(battle.significance)}</span>
      </span>
    </button>
  )
})

export default function BattleBoard() {
  const [category, setCategory] = useState('')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('story')
  const [open, setOpen] = useState<Battle | null>(null)
  const search = useDeferredValue(query)

  const battles = useMemo(() => {
    const list = ORDERED.filter(
      (b) =>
        (!category || b.category === category) &&
        matchesSearch(search, b.name, b.arc, ...b.participants.side1, ...b.participants.side2),
    )
    if (sort === 'power') list.sort((a, b) => b.powerLevel - a.powerLevel)
    if (sort === 'emotion') list.sort((a, b) => b.emotionalWeight - a.emotionalWeight)
    return list
  }, [category, search, sort])

  const openBattle = useCallback((b: Battle) => setOpen(b), [])

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-3 sm:mb-14">
        <SearchField value={query} onChange={setQuery} label="Savaş ya da karakter ara" className="basis-full sm:basis-0" />
        <FilterSelect label="Savaş türü" value={category} onChange={setCategory} options={CATEGORIES} className="flex-1 sm:flex-none" />
        <FilterSelect label="Sıralama" value={sort} onChange={setSort} options={SORTS} className="flex-1 sm:flex-none" />
      </div>
      <p role="status" className="sr-only">{battles.length} savaş</p>

      {battles.length === 0 ? (
        <NoResults title="Böyle bir savaş yok" onReset={() => { setCategory(''); setQuery('') }} />
      ) : (
        <Sift as="ul" sift={battles.map((b) => b.slug).join()} className="grid gap-3 sm:gap-5 md:grid-cols-2">
          {battles.map((b) => <li key={b.slug}><BattleCard battle={b} onOpen={openBattle} /></li>)}
        </Sift>
      )}

      {open && <BattleSheet battle={open} onClose={() => setOpen(null)} />}
    </>
  )
}
