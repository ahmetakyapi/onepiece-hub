'use client'

import { useMemo, useState } from 'react'
import Sift from '@/components/motion/Sift'
import CharacterCard from '@/components/characters/CharacterCard'
import RelationshipExplorer from '@/components/characters/RelationshipExplorer'
import FilterChip, { FilterRail, FilterSelect } from '@/components/related/FilterChip'
import NoResults from '@/components/related/NoResults'
import SearchField from '@/components/related/SearchField'
import { bountyValue } from '@/components/related/format'
import { CHARACTERS, CREW_LABELS } from '@/lib/constants/characters'
import { matchesSearch } from '@/lib/utils'

const PAGE_SIZE = 24

const ALL = 'all'

/* Karakteri olmayan grup süzgeçte görünmez */
const CREW_OPTIONS = [
  { value: ALL, label: 'Bütün Gruplar' },
  ...Object.entries(CREW_LABELS)
    .filter(([key]) => CHARACTERS.some((c) => c.crew === key))
    .map(([value, label]) => ({ value, label })),
]

const SORT_OPTIONS = [
  { value: 'default', label: 'Önerilen Sıra' },
  { value: 'bounty-desc', label: 'Ödül, Yüksekten' },
  { value: 'bounty-asc', label: 'Ödül, Düşükten' },
  { value: 'name', label: 'Ada Göre' },
]

export default function CharacterExplorer() {
  const [relations, setRelations] = useState(false)
  const [search, setSearch] = useState('')
  const [crew, setCrew] = useState(ALL)
  const [sort, setSort] = useState('default')
  const [visible, setVisible] = useState(PAGE_SIZE)

  const filtered = useMemo(() => {
    const result = CHARACTERS.filter(
      (c) => (crew === ALL || c.crew === crew) && matchesSearch(search, c.name, c.description, c.epithet),
    )
    if (sort === 'name') return result.sort((a, b) => a.name.localeCompare(b.name, 'tr'))
    if (sort === 'bounty-desc') return result.sort((a, b) => bountyValue(b.bounty) - bountyValue(a.bounty))
    if (sort === 'bounty-asc') {
      /* Ödülü olmayanlar "en düşük" değildir, sona kalır */
      const rank = (b?: string) => bountyValue(b) || Number.MAX_SAFE_INTEGER
      return result.sort((a, b) => rank(a.bounty) - rank(b.bounty))
    }
    return result
  }, [search, crew, sort])

  /* Süzgeç değişince liste yeniden ilk sayfadan başlar */
  const pickCrew = (next: string) => { setCrew(next); setVisible(PAGE_SIZE) }
  const pickSearch = (next: string) => { setSearch(next); setVisible(PAGE_SIZE) }
  const reset = () => { pickSearch(''); pickCrew(ALL) }

  return (
    <>
      <div className="mb-10 flex flex-col gap-3 sm:mb-12 lg:flex-row lg:items-center">
        {!relations && (
          <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row">
            <SearchField value={search} onChange={pickSearch} label="Karakter veya lakap ara" />
            <div className="grid grid-cols-2 gap-3 sm:flex">
              <FilterSelect label="Grup" value={crew} onChange={pickCrew} options={CREW_OPTIONS} className="sm:w-48" />
              <FilterSelect label="Sıralama" value={sort} onChange={setSort} options={SORT_OPTIONS} className="sm:w-48" />
            </div>
          </div>
        )}
        <div className="order-first lg:order-none">
          <FilterRail label="Görünüm">
            <FilterChip active={!relations} onClick={() => setRelations(false)} label="Liste" />
            <FilterChip active={relations} onClick={() => setRelations(true)} label="İlişkiler" />
          </FilterRail>
        </div>
      </div>

      {relations ? <RelationshipExplorer /> : filtered.length === 0 ? (
        <NoResults title="Bu adla bir karakter yok" onReset={reset} />
      ) : (
        <>
          <p role="status" className="sr-only">{filtered.length} karakter</p>
          <Sift sift={`${filtered.length}-${filtered.slice(0, visible).map((c) => c.slug).join()}`} className="fx-deal fx-row grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {filtered.slice(0, visible).map((char, i) => <div key={char.slug}><CharacterCard character={char} priority={i < 4} /></div>)}
          </Sift>
          {filtered.length > visible && (
            <button type="button" onClick={() => setVisible((v) => v + PAGE_SIZE)} className="btn-ghost mx-auto mt-14 flex">Daha Fazla Göster</button>
          )}
        </>
      )}
    </>
  )
}
