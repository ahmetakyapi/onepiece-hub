'use client'

import { useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import Link from '@/components/ui/Link'
import CharacterCard from '@/components/characters/CharacterCard'
import FilterChip, { FilterRail } from '@/components/related/FilterChip'
import GridEnd from '@/components/related/GridEnd'
import NoResults from '@/components/related/NoResults'
import SearchField from '@/components/related/SearchField'
import { bountyValue } from '@/components/related/format'
import { CHARACTERS, CREW_LABELS } from '@/lib/constants/characters'
import { CHARACTER_RELATIONS } from '@/lib/constants/relationships'
import { matchesSearch } from '@/lib/utils'
import type { CrewType } from '@/types'

const RelationshipGraph = dynamic(() => import('@/components/characters/RelationshipGraph'), { ssr: false })

const PAGE_SIZE = 24

/* Karakteri olmayan grup süzgeçte görünmez; kalabalık gruplar önde. */
const CREW_FILTERS = (Object.entries(CREW_LABELS) as [CrewType, string][])
  .map(([key, label]) => ({ key, label, count: CHARACTERS.filter((c) => c.crew === key).length }))
  .filter((f) => f.count > 0)

type SortMode = 'default' | 'bounty-desc' | 'bounty-asc' | 'name'

const SORT_LABELS: Record<SortMode, string> = {
  default: 'Önerilen sıra',
  'bounty-desc': 'Ödül: yüksekten düşüğe',
  'bounty-asc': 'Ödül: düşükten yükseğe',
  name: 'Ada göre',
}

type TabId = 'list' | 'relations'

const TABS: readonly { id: TabId; label: string; count: number }[] = [
  { id: 'list', label: 'Karakterler', count: CHARACTERS.length },
  { id: 'relations', label: 'İlişkiler', count: CHARACTER_RELATIONS.length },
]

export default function CharacterExplorer() {
  const [tab, setTab] = useState<TabId>('list')
  const [search, setSearch] = useState('')
  const [crew, setCrew] = useState<CrewType | null>(null)
  const [sort, setSort] = useState<SortMode>('default')
  const [visible, setVisible] = useState(PAGE_SIZE)

  const filtered = useMemo(() => {
    const result = CHARACTERS.filter(
      (c) => (!crew || c.crew === crew) && matchesSearch(search, c.name, c.description, c.epithet),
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

  const shown = filtered.slice(0, visible)
  const rest = filtered.length - shown.length
  const narrowed = Boolean(crew || search.trim())

  /* Süzgeç değişince liste yeniden ilk sayfadan başlar */
  const pickCrew = (next: CrewType | null) => { setCrew(next); setVisible(PAGE_SIZE) }
  const reset = () => { setSearch(''); pickCrew(null) }

  return (
    <>
      <div role="tablist" aria-label="Karakter görünümü" className="mb-6 flex gap-6 border-b border-pirate-border">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            onClick={() => setTab(t.id)}
            className={`-mb-px flex h-12 items-center gap-2 border-b-2 text-base font-bold transition-colors sm:text-lg ${
              tab === t.id ? 'border-gold text-pirate-text' : 'border-transparent text-pirate-muted hover:text-pirate-text'
            }`}
          >
            {t.label}
            <span className="font-mono text-sm font-normal tabular-nums text-pirate-muted">{t.count}</span>
          </button>
        ))}
      </div>

      {tab === 'relations' ? (
        <div id="panel-relations" role="tabpanel" aria-labelledby="tab-relations">
          <p className="mb-5 max-w-2xl text-base text-pirate-muted">
            Dostluklar, aile bağları, hocalar ve düşmanlıklar. Bir karaktere dokununca bağları öne çıkar.
          </p>
          <RelationshipGraph />
        </div>
      ) : (
        <div id="panel-list" role="tabpanel" aria-labelledby="tab-list">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row">
            <SearchField value={search} onChange={(v) => { setSearch(v); setVisible(PAGE_SIZE) }} label="Karakter veya lakap ara" />
            <select
              aria-label="Sıralama"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortMode)}
              className="h-12 rounded-xl border border-pirate-border bg-ocean-surface px-4 text-base font-semibold text-pirate-text focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
            >
              {Object.entries(SORT_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </div>

          <FilterRail label="Mürettebat süzgeci">
            <FilterChip active={!crew} onClick={() => pickCrew(null)} label="Tümü" count={CHARACTERS.length} />
            {CREW_FILTERS.map((f) => (
              <FilterChip key={f.key} active={crew === f.key} onClick={() => pickCrew(crew === f.key ? null : f.key)} label={f.label} count={f.count} />
            ))}
          </FilterRail>

          <p role="status" className="mb-4 mt-6 text-sm text-pirate-muted">
            <strong className="font-bold text-pirate-text">{filtered.length}</strong> karakter
            {rest > 0 && `, ilk ${shown.length} tanesi görünüyor`}
          </p>

          {filtered.length === 0 ? (
            <NoResults title="Karakter Bulunamadı" description="Bu ada ya da lakaba uyan kimse yok. Yazımı değiştir ya da süzgeci temizle." onReset={reset} />
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
              {shown.map((char, i) => <CharacterCard key={char.slug} character={char} priority={i < 4} />)}
              {rest === 0 && (
                <GridEnd count={shown.length} slug="roger">
                  {narrowed ? (
                    <>
                      <p className="text-lg font-extrabold leading-tight text-pirate-text sm:text-xl">Bu süzgeçte hepsi bu kadar</p>
                      <button type="button" onClick={reset} className="mt-2 min-h-11 text-left text-sm font-bold text-gold hover:underline">Bütün karakterleri göster</button>
                    </>
                  ) : (
                    <>
                      <p className="text-lg font-extrabold leading-tight text-pirate-text sm:text-xl">Ödülleri yan yana gör</p>
                      <Link href="/bounties" className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-gold hover:underline">Arananlar panosu</Link>
                    </>
                  )}
                </GridEnd>
              )}
            </div>
          )}

          {rest > 0 && (
            <div className="mt-8 flex justify-center">
              <button type="button" onClick={() => setVisible((v) => v + PAGE_SIZE)} className="btn-gold">
                {Math.min(PAGE_SIZE, rest)} karakter daha göster
              </button>
            </div>
          )}
        </div>
      )}
    </>
  )
}
