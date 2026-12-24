'use client'

import { memo, useDeferredValue, useMemo, useState } from 'react'
import Image from 'next/image'
import { FilterTabs, NoResults, SearchField, ShowMore } from '@/components/lore/ListControls'
import Link from '@/components/ui/Link'
import { getCharacterImage, getCharacterThumb } from '@/lib/constants/images'
import { cn, matchesSearch } from '@/lib/utils'
import type { Technique } from './technique-data'

const PAGE_SIZE = 24

const CATEGORY_TONE: Record<string, string> = {
  Haki: 'text-fruit',
  'Şeytan Meyvesi': 'text-luffy',
  'Kılıç': 'text-sea-light',
  Fiziksel: 'text-gold',
  Silah: 'text-accent-silver',
  'Özel': 'text-accent-amber',
  Bilim: 'text-accent-emerald',
}

const TechniqueCard = memo(function TechniqueCard({ technique }: { technique: Technique }) {
  const [owner, ...others] = technique.users
  return (
    <li className="group relative grid grid-cols-[6.5rem_1fr] overflow-hidden rounded-2xl bg-ocean-surface shadow-card transition-shadow focus-within:ring-2 focus-within:ring-gold hover:shadow-card-hover sm:grid-cols-[8.5rem_1fr]">
      <div className="relative min-h-36 overflow-hidden bg-ocean-elevated [clip-path:polygon(0_0,100%_0,86%_100%,0_100%)] sm:min-h-[12rem]">
        <Image
          src={getCharacterImage(owner.slug)}
          alt=""
          fill
          sizes="136px"
          className="object-cover object-[50%_6%] transition-transform duration-700 ease-expo-out group-hover:scale-105"
        />
      </div>
      <div className="flex min-w-0 flex-col py-3.5 pl-1 pr-4 sm:py-5 sm:pr-5">
        <h3 className="text-lg font-extrabold leading-snug text-pirate-text">{technique.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm sm:line-clamp-3 text-pirate-muted">{owner.note}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-3 text-sm">
          <Link
            href={`/characters/${owner.slug}`}
            className="font-bold text-pirate-text outline-none transition-colors after:absolute after:inset-0 group-hover:text-gold"
          >
            {owner.name}
          </Link>
          {others.map((u) => (
            <Link key={u.slug} href={`/characters/${u.slug}`} aria-label={u.name} title={u.name} className="relative z-10 h-8 w-8 overflow-hidden rounded-full">
              <Image src={getCharacterThumb(u.slug)} alt="" fill sizes="32px" className="object-cover object-top" />
            </Link>
          ))}
          <span className={cn('font-semibold', CATEGORY_TONE[technique.category])}>{technique.category}</span>
        </div>
      </div>
    </li>
  )
})

export default function TechniqueGrid({ techniques }: { techniques: Technique[] }) {
  const [category, setCategory] = useState('')
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(PAGE_SIZE)
  const search = useDeferredValue(query)

  const options = useMemo(() => {
    const counts = new Map<string, number>()
    for (const t of techniques) counts.set(t.category, (counts.get(t.category) ?? 0) + 1)
    return [
      { value: '', label: 'Hepsi', count: techniques.length },
      ...[...counts].sort((a, b) => b[1] - a[1]).map(([value, count]) => ({ value, label: value, count })),
    ]
  }, [techniques])

  const list = useMemo(
    () =>
      techniques.filter(
        (t) =>
          (!category || t.category === category) &&
          matchesSearch(search, t.name, ...t.users.flatMap((u) => [u.name, u.note])),
      ),
    [techniques, category, search],
  )

  const pick = (value: string) => {
    setCategory(value)
    setLimit(PAGE_SIZE)
  }

  return (
    <>
      <div className="mb-6 space-y-3">
        <SearchField value={query} onChange={setQuery} label="Teknik ya da karakter ara" />
        <FilterTabs options={options} value={category} onChange={pick} label="Teknik türü" />
        <p aria-live="polite" className="text-sm tabular-nums text-pirate-muted">{list.length} teknik</p>
      </div>
      {list.length === 0 ? (
        <NoResults title="Bu Adda Bir Teknik Yok" onReset={() => { pick(''); setQuery('') }} />
      ) : (
        <ul className="grid gap-3 sm:gap-4 md:grid-cols-2 xl:grid-cols-3">
          {list.slice(0, limit).map((t) => (
            <TechniqueCard key={t.id} technique={t} />
          ))}
        </ul>
      )}
      <ShowMore shown={Math.min(limit, list.length)} total={list.length} noun="teknik" onClick={() => setLimit((n) => n + PAGE_SIZE)} />
    </>
  )
}
