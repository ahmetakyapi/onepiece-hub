'use client'

import { Fragment, memo, useDeferredValue, useMemo, useState } from 'react'
import { FilterSelect } from '@/components/related/FilterChip'
import NoResults from '@/components/related/NoResults'
import SearchField from '@/components/related/SearchField'
import Link from '@/components/ui/Link'
import { matchesSearch } from '@/lib/utils'
import type { Technique } from './technique-data'

const PAGE_SIZE = 30
const LINK = 'py-2 underline decoration-ink/20 underline-offset-4 transition-colors duration-150 hover:decoration-ink/60'

const TechniqueRow = memo(function TechniqueRow({ technique }: { technique: Technique }) {
  return (
    <li className="grid gap-1.5 border-t border-ink/10 py-5 md:grid-cols-[11rem_1fr_9rem] md:gap-6 lg:grid-cols-[15rem_1fr_13rem] lg:gap-10">
      <div>
        <h2 className="text-lg font-semibold leading-snug text-pirate-text">{technique.name}</h2>
        <p className="mt-0.5 text-sm text-pirate-muted">{technique.category}</p>
      </div>
      <p className="max-w-2xl text-base text-pirate-muted">{technique.description}</p>
      <p className="text-base text-pirate-text md:text-right">
        {technique.href ? (
          <Link href={technique.href} className={LINK}>{technique.users.length} karakter</Link>
        ) : (
          technique.users.map((u, i) => (
            <Fragment key={u.slug}>
              {i > 0 && ', '}
              <Link href={`/characters/${u.slug}`} className={LINK}>{u.name}</Link>
            </Fragment>
          ))
        )}
      </p>
    </li>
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

  return (
    <>
      <div className="mb-10 flex flex-col gap-3 sm:mb-14 sm:flex-row">
        <SearchField value={query} onChange={setQuery} label="Teknik ya da karakter ara" className="flex-none sm:flex-1" />
        <FilterSelect label="Teknik türü" value={category} onChange={pick} options={options} />
      </div>
      <p role="status" className="sr-only">{list.length} teknik</p>

      {list.length === 0 ? (
        <NoResults title="Bu adla bir teknik yok" onReset={() => { pick(''); setQuery('') }} />
      ) : (
        <ul>
          {list.slice(0, limit).map((t) => <TechniqueRow key={t.id} technique={t} />)}
        </ul>
      )}
      {list.length > limit && (
        <button type="button" onClick={() => setLimit((n) => n + PAGE_SIZE)} className="btn-ghost mt-8">Daha Fazla Göster</button>
      )}
    </>
  )
}
