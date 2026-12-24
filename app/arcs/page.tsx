'use client'

import { useMemo, useState } from 'react'
import Link from '@/components/ui/Link'
import ArcCard from '@/components/arcs/ArcCard'
import PageHero from '@/components/wiki/PageHero'
import NoResults from '@/components/related/NoResults'
import SearchField from '@/components/related/SearchField'
import ResumeBar from '@/components/watch/ResumeBar'
import { SAGAS } from '@/lib/constants/sagas'
import { SAGA_META } from '@/lib/constants/saga-meta'
import { getArcsBySaga } from '@/lib/constants/arcs'
import { SITE_STATS, formatRuntime } from '@/lib/constants/stats'
import { useWatchedEpisodes } from '@/hooks/useWatchedEpisodes'
import { matchesSearch } from '@/lib/utils'

const GROUPS = SAGAS.map((saga) => ({ saga, arcs: getArcsBySaga(saga.slug) }))

export default function ArcsPage() {
  const [search, setSearch] = useState('')
  const { watchedCount } = useWatchedEpisodes()

  const groups = useMemo(
    () =>
      GROUPS
        .map(({ saga, arcs }) => ({ saga, arcs: arcs.filter((arc) => matchesSearch(search, arc.name, arc.summary)) }))
        .filter(({ arcs }) => arcs.length > 0),
    [search],
  )

  return (
    <main className="page">
      <PageHero
        title="Arc'lar"
        description="Hikâyenin bütün durakları, izleme sırasıyla."
        meta={`${SITE_STATS.arcs} arc, ${SITE_STATS.episodes} bölüm, ${formatRuntime()}`}
      />
      <ResumeBar className="mb-10" />
      <SearchField value={search} onChange={setSearch} label="Arc ara" />

      <div className="mt-14 space-y-14 sm:mt-16 sm:space-y-20">
        {groups.map(({ saga, arcs }) => (
          <section key={saga.slug} aria-labelledby={`saga-${saga.slug}`}>
            <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 id={`saga-${saga.slug}`} className="text-2xl font-bold leading-tight text-pirate-text">
                <Link href={`/sagas/${saga.slug}`} className="hover:underline hover:decoration-ink/30 hover:underline-offset-4">{saga.name}</Link>
              </h2>
              <p className="text-base text-pirate-muted">{SAGA_META[saga.slug]?.tagline}</p>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
              {arcs.map((arc) => (
                <ArcCard key={arc.slug} arc={arc} watched={watchedCount(arc.episodes.map((e) => e.slug))} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {groups.length === 0 && <NoResults title="Bu adla bir arc yok" onReset={() => setSearch('')} />}
    </main>
  )
}
