'use client'

import { useDeferredValue, useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { FilterSelect } from '@/components/related/FilterChip'
import NoResults from '@/components/related/NoResults'
import SearchField from '@/components/related/SearchField'
import Link from '@/components/ui/Link'
import { CREW_FILTERS } from '@/lib/constants/bounties'
import { matchesSearch } from '@/lib/utils'
import BountyRow from './BountyRow'
import WantedPoster from './WantedPoster'
import { RANKED } from './bounty-data'

const PAGE_SIZE = 24
const CREWS = CREW_FILTERS.map(({ value, label }) => ({ value, label: value ? label : 'Bütün Mürettebatlar' }))
const CHOPPER = RANKED.find((e) => e.slug === 'chopper')

export default function BountyBoard() {
  const [crew, setCrew] = useState('')
  const [query, setQuery] = useState('')
  const [all, setAll] = useState(false)
  const search = useDeferredValue(query)

  const list = useMemo(
    () => RANKED.filter((e) => (!crew || e.crew.includes(crew)) && matchesSearch(search, e.name, e.epithet, e.crew)),
    [crew, search],
  )
  const visible = all ? list : list.slice(0, PAGE_SIZE)

  return (
    <div className="grid gap-20 lg:grid-cols-[1fr_17rem] lg:gap-24">
      <div className="min-w-0">
        <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row">
          <SearchField value={query} onChange={setQuery} label="Karakter ya da lakap ara" className="flex-none sm:flex-1" />
          <FilterSelect label="Mürettebat" value={crew} onChange={setCrew} options={CREWS} />
        </div>
        <p role="status" className="sr-only">{list.length} korsan</p>

        {list.length === 0 ? (
          <NoResults title="Bu adla aranan yok" onReset={() => { setCrew(''); setQuery('') }} />
        ) : (
          <ol>
            {visible.map((e) => <BountyRow key={e.name} entry={e} />)}
          </ol>
        )}
        {visible.length < list.length && (
          <button type="button" onClick={() => setAll(true)} className="btn-ghost mt-8">Daha Fazla Göster</button>
        )}
      </div>

      {CHOPPER && (
        <aside aria-labelledby="lowest-bounty" className="max-w-[17rem] self-start lg:sticky lg:top-24">
          <WantedPoster entry={CHOPPER} />
          <h2 id="lowest-bounty" className="mt-6 text-lg font-semibold text-pirate-text">Listenin En Düşüğü</h2>
          <p className="mt-2 text-base text-pirate-muted">Dünya Hükümeti Chopper&apos;ı geminin doktoru değil, evcil hayvanı sanıyor.</p>
          <Link href="/wanted-poster" className="more-link mt-2">
            Kendi Afişini Yap
            <ArrowRight aria-hidden />
          </Link>
        </aside>
      )}
    </div>
  )
}
