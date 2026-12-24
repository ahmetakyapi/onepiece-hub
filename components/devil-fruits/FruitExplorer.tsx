'use client'

import { useMemo, useState } from 'react'
import Link from '@/components/ui/Link'
import FruitCard from '@/components/devil-fruits/FruitCard'
import { TYPE_ORDER } from '@/components/devil-fruits/fruit-text'
import FilterChip, { FilterRail } from '@/components/related/FilterChip'
import GridEnd from '@/components/related/GridEnd'
import NoResults from '@/components/related/NoResults'
import SearchField from '@/components/related/SearchField'
import { tidy } from '@/components/related/format'
import { DEVIL_FRUIT_TYPE_INFO, DEVIL_FRUITS } from '@/lib/constants/devil-fruits'
import { matchesSearch } from '@/lib/utils'
import type { DevilFruitEntry } from '@/types'

const PAGE_SIZE = 24

const ORDERED = [...DEVIL_FRUITS].sort((a, b) => TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type))

const TYPE_FILTERS = TYPE_ORDER.map((type) => ({ type, count: DEVIL_FRUITS.filter((f) => f.type === type).length }))

export default function FruitExplorer() {
  const [search, setSearch] = useState('')
  const [type, setType] = useState<DevilFruitEntry['type'] | null>(null)
  const [visible, setVisible] = useState(PAGE_SIZE)

  const filtered = useMemo(
    () => ORDERED.filter((f) => (!type || f.type === type) && matchesSearch(search, f.name, f.user, f.description, f.meaning)),
    [search, type],
  )
  const shown = filtered.slice(0, visible)
  const rest = filtered.length - shown.length
  const narrowed = Boolean(type || search.trim())

  const pickType = (next: DevilFruitEntry['type'] | null) => { setType(next); setVisible(PAGE_SIZE) }
  const reset = () => { setSearch(''); pickType(null) }

  return (
    <>
      <div className="mb-4 flex">
        <SearchField value={search} onChange={(v) => { setSearch(v); setVisible(PAGE_SIZE) }} label="Meyve, kullanıcı ya da güç ara" />
      </div>
      <FilterRail label="Meyve türü süzgeci">
        <FilterChip active={!type} onClick={() => pickType(null)} label="Tümü" count={DEVIL_FRUITS.length} />
        {TYPE_FILTERS.map((f) => (
          <FilterChip key={f.type} active={type === f.type} onClick={() => pickType(type === f.type ? null : f.type)} label={DEVIL_FRUIT_TYPE_INFO[f.type].label} count={f.count} />
        ))}
      </FilterRail>

      {type && <p className="mt-5 max-w-3xl text-base text-pirate-text">{tidy(DEVIL_FRUIT_TYPE_INFO[type].description)}</p>}

      <p role="status" className="mb-4 mt-6 text-sm text-pirate-muted">
        <strong className="font-bold text-pirate-text">{filtered.length}</strong> meyve
        {rest > 0 && `, ilk ${shown.length} tanesi görünüyor`}
      </p>

      {filtered.length === 0 ? (
        <NoResults title="Meyve Bulunamadı" description="Bu ada ya da kullanıcıya uyan bir meyve yok. Yazımı değiştir ya da süzgeci temizle." onReset={reset} />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {shown.map((fruit, i) => <FruitCard key={fruit.slug} fruit={fruit} priority={i < 4} />)}
          {rest === 0 && (
            <GridEnd count={shown.length} slug="rayleigh">
              {narrowed ? (
                <>
                  <p className="text-lg font-extrabold leading-tight text-pirate-text sm:text-xl">Bu süzgeçte hepsi bu kadar</p>
                  <button type="button" onClick={reset} className="mt-2 min-h-11 text-left text-sm font-bold text-gold hover:underline">Bütün meyveleri göster</button>
                </>
              ) : (
                <>
                  <p className="text-lg font-extrabold leading-tight text-pirate-text sm:text-xl">Meyvesiz de güç var</p>
                  <Link href="/haki" className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-gold hover:underline">Haki rehberi</Link>
                </>
              )}
            </GridEnd>
          )}
        </div>
      )}

      {rest > 0 && (
        <div className="mt-8 flex justify-center">
          <button type="button" onClick={() => setVisible((v) => v + PAGE_SIZE)} className="btn-gold">
            {Math.min(PAGE_SIZE, rest)} meyve daha göster
          </button>
        </div>
      )}
    </>
  )
}
