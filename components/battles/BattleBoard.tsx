'use client'

import { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import FilterBar from '@/components/related/FilterBar'
import Sift from '@/components/motion/Sift'
import { FilterSelect } from '@/components/related/FilterChip'
import NoResults from '@/components/related/NoResults'
import { BATTLE_CATEGORIES } from '@/lib/constants/battles'
import { matchesSearch } from '@/lib/utils'
import type { Battle } from '@/types'
import BattleCard from './BattleCard'
import { ORDERED } from './battle-view'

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
  const reset = () => { setCategory(''); setQuery('') }

  /* Arc sayfasından `/battles#slug` ile gelen doğrudan o savaşı görür */
  useEffect(() => {
    const slug = window.location.hash.slice(1)
    const battle = slug && ORDERED.find((b) => b.slug === slug)
    if (battle) setOpen(battle)
  }, [])

  return (
    <>
      <FilterBar
        search={{ value: query, onChange: setQuery, label: 'Savaş ya da karakter ara' }}
        result={`${battles.length} savaş`}
        active={Boolean(category || query)}
        onReset={reset}
      >
        <FilterSelect label="Savaş türü" value={category} onChange={setCategory} options={CATEGORIES} className="flex-1 sm:flex-none" />
        <FilterSelect label="Sıralama" value={sort} onChange={setSort} options={SORTS} className="flex-1 sm:flex-none" />
      </FilterBar>

      {battles.length === 0 ? (
        <NoResults title="Böyle bir savaş yok" onReset={reset} />
      ) : (
        <Sift as="ul" sift={battles.map((b) => b.slug).join()} className="grid gap-3 sm:gap-5 md:grid-cols-2">
          {battles.map((b) => <li key={b.slug}><BattleCard battle={b} onOpen={openBattle} /></li>)}
        </Sift>
      )}

      {open && <BattleSheet battle={open} onClose={() => setOpen(null)} />}
    </>
  )
}
