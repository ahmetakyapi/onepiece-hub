'use client'

import Image from 'next/image'
import { memo, useDeferredValue, useMemo, useState } from 'react'
import Sift from '@/components/motion/Sift'
import { FilterSelect } from '@/components/related/FilterChip'
import NoResults from '@/components/related/NoResults'
import SearchField from '@/components/related/SearchField'
import Link from '@/components/ui/Link'
import { getCharacterThumb } from '@/lib/constants/images'
import { matchesSearch } from '@/lib/utils'
import type { Technique } from './technique-data'

const PAGE_SIZE = 30
const CHIP = 'chip flex min-h-11 items-center gap-2 rounded-full py-1 pl-1 pr-3.5 text-sm font-semibold text-pirate-text'

/* Teknik kartı: üstünden kılıç izi geçer, altında kullananların yüzü. */
const TechniqueCard = memo(function TechniqueCard({ technique }: { technique: Technique }) {
  return (
    <article className="card slash-card card-pad flex h-full flex-col">
      <p className="text-sm text-pirate-muted">{technique.category}</p>
      <h2 className="mt-1 text-xl font-bold leading-snug text-pirate-text">{technique.name}</h2>
      <p className="mb-5 mt-2 text-base text-pirate-muted">{technique.description}</p>
      <div className="mt-auto flex flex-wrap gap-2">
        {technique.href ? (
          <Link href={technique.href} className={`${CHIP} !pl-3.5`}>{technique.users.length} karakter</Link>
        ) : (
          technique.users.map((u) => (
            <Link key={u.slug} href={`/characters/${u.slug}`} className={CHIP}>
              <Image src={getCharacterThumb(u.slug)} alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover object-top" />
              {u.name}
            </Link>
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
        <Sift as="ul" sift={list.slice(0, limit).map((t) => t.id).join()} className="fx-sides grid gap-3 sm:gap-5 md:grid-cols-2">
          {list.slice(0, limit).map((t) => <li key={t.id}><TechniqueCard technique={t} /></li>)}
        </Sift>
      )}
      {list.length > limit && (
        <button type="button" onClick={() => setLimit((n) => n + PAGE_SIZE)} className="btn-ghost mx-auto mt-12 flex">Daha Fazla Göster</button>
      )}
    </>
  )
}
