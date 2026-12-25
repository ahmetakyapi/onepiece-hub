'use client'

import { useDeferredValue, useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Sift from '@/components/motion/Sift'
import { FilterSelect } from '@/components/related/FilterChip'
import NoResults from '@/components/related/NoResults'
import SearchField from '@/components/related/SearchField'
import Link from '@/components/ui/Link'
import { CREW_FILTERS } from '@/lib/constants/bounties'
import { matchesSearch } from '@/lib/utils'
import WantedPoster from './WantedPoster'
import { RANKED } from './bounty-data'

const PAGE_SIZE = 24
const CREWS = CREW_FILTERS.map(({ value, label }) => ({ value, label: value ? label : 'Bütün Mürettebatlar' }))
/* Afişler duvara elle asılmış gibi: sabit, küçük eğimler */
const LEAN = [-1.6, 1.2, -0.6, 1.8, 0.8, -1.2, 1.4]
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
    <>
      <div className="mb-10 flex flex-col gap-3 sm:mb-14 sm:flex-row">
        <SearchField value={query} onChange={setQuery} label="Karakter ya da lakap ara" className="flex-none sm:flex-1" />
        <FilterSelect label="Mürettebat" value={crew} onChange={setCrew} options={CREWS} />
      </div>
      <p role="status" className="sr-only">{list.length} korsan</p>

      {list.length === 0 ? (
        <NoResults title="Bu adla aranan yok" onReset={() => { setCrew(''); setQuery('') }} />
      ) : (
        <Sift as="ol" sift={visible.map((e) => e.name).join()} className="fx-swing fx-row grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-7 sm:gap-y-9 lg:grid-cols-4">
          {visible.map((e, i) => <li key={e.name}><WantedPoster entry={e} lean={LEAN[i % LEAN.length]} /></li>)}
        </Sift>
      )}
      {visible.length < list.length && (
        <button type="button" onClick={() => setAll(true)} className="btn-ghost mx-auto mt-14 flex">Daha Fazla Göster</button>
      )}

      {CHOPPER && (
        <aside aria-labelledby="lowest-bounty" className="card fx-rise mt-20 grid items-center gap-8 p-6 sm:mt-28 sm:grid-cols-[13rem_1fr] sm:gap-14 sm:p-10">
          <div className="mx-auto w-full max-w-[13rem]"><WantedPoster entry={CHOPPER} lean={-3} /></div>
          <div>
            <h2 id="lowest-bounty" className="text-2xl font-bold text-pirate-text sm:text-[2rem]">Listenin En Düşüğü</h2>
            <p className="mt-3 max-w-lg text-lg text-pirate-muted">Dünya Hükümeti Chopper&apos;ı geminin doktoru değil, evcil hayvanı sanıyor.</p>
            <Link href="/wanted-poster" className="more-link mt-3">
              Kendi Afişini Yap
              <ArrowRight aria-hidden />
            </Link>
          </div>
        </aside>
      )}
    </>
  )
}
