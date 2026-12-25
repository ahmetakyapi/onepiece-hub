'use client'

import { useMemo, useState } from 'react'
import Sift from '@/components/motion/Sift'
import FruitCard from '@/components/devil-fruits/FruitCard'
import { TYPE_ORDER } from '@/components/devil-fruits/fruit-text'
import NoResults from '@/components/related/NoResults'
import SearchField from '@/components/related/SearchField'
import { tidy } from '@/components/related/format'
import { DEVIL_FRUIT_TYPE_INFO, DEVIL_FRUITS } from '@/lib/constants/devil-fruits'
import { matchesSearch } from '@/lib/utils'

/** Türüne göre meyveler: solda türün adı ve tanımı, sağda kartlar. */
export default function FruitExplorer() {
  const [search, setSearch] = useState('')

  const groups = useMemo(
    () =>
      TYPE_ORDER
        .map((type) => ({
          type,
          info: DEVIL_FRUIT_TYPE_INFO[type],
          fruits: DEVIL_FRUITS.filter(
            (f) => f.type === type && matchesSearch(search, f.name, f.user, f.description, f.meaning, DEVIL_FRUIT_TYPE_INFO[type].label),
          ),
        }))
        .filter((g) => g.fruits.length > 0),
    [search],
  )
  const count = groups.reduce((n, g) => n + g.fruits.length, 0)

  return (
    <>
      <SearchField value={search} onChange={setSearch} label="Meyve, kullanıcı ya da tür ara" />
      <p role="status" className="sr-only">{count} meyve</p>

      <div className="mt-14 space-y-16 sm:mt-20 sm:space-y-24">
        {groups.map(({ type, info, fruits }) => (
          <section key={type} aria-label={info.label} className="grid gap-6 lg:grid-cols-[17rem_1fr] lg:gap-16">
            <div className="self-start lg:sticky lg:top-24">
              <div className="fx-left">
                <h2 className="text-2xl font-bold leading-tight text-pirate-text sm:text-[2rem]">{info.label}</h2>
                <p className="mt-1 text-base tabular-nums text-pirate-muted">{fruits.length} meyve</p>
                <p className="mt-2 text-base text-pirate-muted">{tidy(info.description).split(/(?<=\.)\s/)[0]}</p>
              </div>
            </div>
            <Sift as="ul" sift={fruits.map((f) => f.slug).join()} className="fx-grow fx-row grid content-start grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
              {fruits.map((fruit) => <li key={fruit.slug}><FruitCard fruit={fruit} /></li>)}
            </Sift>
          </section>
        ))}
      </div>

      {groups.length === 0 && <NoResults title="Bu adla bir meyve yok" onReset={() => setSearch('')} />}
    </>
  )
}
