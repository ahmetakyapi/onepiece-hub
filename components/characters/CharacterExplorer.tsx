'use client'

import { useMemo, useState } from 'react'
import MoreButton from '@/components/related/MoreButton'
import FilterBar from '@/components/related/FilterBar'
import Sift from '@/components/motion/Sift'
import CharacterCard from '@/components/characters/CharacterCard'
import RelationshipExplorer from '@/components/characters/RelationshipExplorer'
import FilterChip, { FilterRail, FilterSelect } from '@/components/related/FilterChip'
import NoResults from '@/components/related/NoResults'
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
      <div className="mb-6">
        <FilterRail label="Görünüm">
          <FilterChip active={!relations} onClick={() => setRelations(false)} label="Liste" />
          <FilterChip active={relations} onClick={() => setRelations(true)} label="İlişkiler" />
        </FilterRail>
      </div>
      {!relations && (
        <FilterBar
          search={{ value: search, onChange: pickSearch, label: 'Karakter ya da lakap ara' }}
          result={`${filtered.length} karakter`}
          active={Boolean(search) || crew !== ALL}
          onReset={reset}
        >
          <FilterSelect label="Grup" value={crew} onChange={pickCrew} options={CREW_OPTIONS} className="flex-1 sm:flex-none" />
          <FilterSelect label="Sıralama" value={sort} onChange={setSort} options={SORT_OPTIONS} className="flex-1 sm:flex-none" />
        </FilterBar>
      )}

      {relations ? <RelationshipExplorer /> : filtered.length === 0 ? (
        <NoResults title="Bu adla bir karakter yok" onReset={reset} />
      ) : (
        <>
          <Sift sift={`${filtered.length}-${filtered.slice(0, visible).map((c) => c.slug).join()}`} className="fx-deal fx-row grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {filtered.slice(0, visible).map((char, i) => <div key={char.slug}><CharacterCard character={char} priority={i < 4} /></div>)}
          </Sift>
          <MoreButton left={filtered.length - visible} onClick={() => setVisible((v) => v + PAGE_SIZE)} />
        </>
      )}
    </>
  )
}
