'use client'

import { memo, useDeferredValue, useMemo, useState } from 'react'
import PersonChip from '@/components/related/PersonChip'
import MoreButton from '@/components/related/MoreButton'
import FilterBar from '@/components/related/FilterBar'
import Sift from '@/components/motion/Sift'
import { FilterSelect } from '@/components/related/FilterChip'
import NoResults from '@/components/related/NoResults'
import Link from '@/components/ui/Link'
import { matchesSearch } from '@/lib/utils'
import type { Technique } from './technique-data'

const PAGE_SIZE = 30
const CHIP = 'chip flex min-h-11 items-center gap-2 rounded-full py-1 pl-1 pr-3.5 text-sm font-semibold text-pirate-text'

/* Teknik kartı: üstünden kılıç izi geçer, altında kullananların yüzü. */
const TechniqueCard = memo(function TechniqueCard({ technique }: { technique: Technique }) {
  return (
    <article className="card slash-card card-pad flex h-full flex-col">
      <p className="text-sm text-pirate-muted">{technique.category}</p>
      <h2 className="mt-1 title-card">{technique.name}</h2>
      <p className="mb-5 mt-2 text-base text-pirate-muted">{technique.description}</p>
      <div className="mt-auto flex flex-wrap gap-2">
        {technique.href ? (
          <Link href={technique.href} className={`${CHIP} !pl-3.5`}>{technique.users.length} karakter</Link>
        ) : (
          technique.users.map((u) => (
            <PersonChip key={u.slug} slug={u.slug} name={u.name} />
          ))
        )}
      </div>
    </article>
  )
})

export default function TechniqueList({ techniques }: { techniques: Technique[] }) {
  const [category, setCategory] = useState('')
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(PAGE_SIZE)
  const search = useDeferredValue(query)

  const options = useMemo(
    () => [{ value: '', label: 'Bütün Türler' }, ...[...new Set(techniques.map((t) => t.category))].map((c) => ({ value: c, label: c }))],
    [techniques],
  )

  const list = useMemo(
    () =>
      techniques.filter(
        (t) =>
          (!category || t.category === category) &&
          matchesSearch(search, t.name, t.description, ...t.users.flatMap((u) => [u.name, u.note])),
      ),
    [techniques, category, search],
  )

  const pick = (value: string) => { setCategory(value); setLimit(PAGE_SIZE) }
  const reset = () => { pick(''); setQuery('') }

  return (
    <>
      <FilterBar
        search={{ value: query, onChange: setQuery, label: 'Teknik ya da karakter ara' }}
        result={`${list.length} teknik`}
        active={Boolean(category || query)}
        onReset={reset}
      >
        <FilterSelect label="Teknik türü" value={category} onChange={pick} options={options} className="flex-1 sm:flex-none" />
      </FilterBar>

      {list.length === 0 ? (
        <NoResults title="Bu adla bir teknik yok" onReset={reset} />
      ) : (
        <Sift as="ul" sift={list.slice(0, limit).map((t) => t.id).join()} className="fx-sides grid gap-3 sm:gap-5 md:grid-cols-2">
          {list.slice(0, limit).map((t) => <li key={t.id}><TechniqueCard technique={t} /></li>)}
        </Sift>
      )}
      <MoreButton left={list.length - limit} onClick={() => setLimit((n) => n + PAGE_SIZE)} />
    </>
  )
}
