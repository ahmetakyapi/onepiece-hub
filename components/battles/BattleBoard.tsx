'use client'

import { memo, useCallback, useDeferredValue, useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { FilterSelect } from '@/components/related/FilterChip'
import NoResults from '@/components/related/NoResults'
import SearchField from '@/components/related/SearchField'
import { tidy } from '@/components/related/format'
import { BATTLE_CATEGORIES } from '@/lib/constants/battles'
import { matchesSearch } from '@/lib/utils'
import type { Battle } from '@/types'
import { arcName, battleTitle, ORDERED, sideImage } from './battle-view'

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

const BattleRow = memo(function BattleRow({ battle, onOpen }: { battle: Battle; onOpen: (b: Battle) => void }) {
  return (
    <li className="border-t border-ink/10">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => onOpen(battle)}
        className="row-link grid w-full grid-cols-[7.5rem_1fr] items-center gap-5 py-5 text-left sm:grid-cols-[12.5rem_1fr] sm:gap-10 sm:py-6"
      >
        <span className="grid grid-cols-2 gap-1.5 sm:gap-2">
          {(['side1', 'side2'] as const).map((side) => (
            <span key={side} className="still block aspect-[4/5]">
              <Image src={sideImage(battle, side)} alt="" fill sizes="(min-width: 640px) 96px, 60px" className="object-top" />
            </span>
          ))}
        </span>
        <span className="min-w-0 lg:grid lg:grid-cols-[1fr_12rem] lg:items-baseline lg:gap-10">
          <span className="block">
            <span className="block text-lg font-semibold leading-snug sm:text-xl">{battleTitle(battle)}</span>
            <span className="mt-1.5 hidden max-w-2xl text-base text-pirate-muted sm:block">{tidy(battle.significance)}</span>
          </span>
          <span className="mt-1.5 block text-sm text-pirate-muted lg:mt-0 lg:text-right lg:text-base">{arcName(battle)}</span>
        </span>
      </button>
    </li>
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
        <ul>
          {battles.map((b) => <BattleRow key={b.slug} battle={b} onOpen={openBattle} />)}
        </ul>
      )}

      {open && <BattleSheet battle={open} onClose={() => setOpen(null)} />}
    </>
  )
}
