'use client'

import { useMemo, useState } from 'react'
import GroupHead from '@/components/related/GroupHead'
import FilterBar from '@/components/related/FilterBar'
import Sift from '@/components/motion/Sift'
import Link from '@/components/ui/Link'
import ArcCard from '@/components/arcs/ArcCard'
import PageHero from '@/components/wiki/PageHero'
import NoResults from '@/components/related/NoResults'
import ResumeBar from '@/components/watch/ResumeBar'
import { SAGAS } from '@/lib/constants/sagas'
import { SAGA_META } from '@/lib/constants/saga-meta'
import { getArcsBySaga } from '@/lib/constants/arcs'
import { SITE_STATS, formatRuntime } from '@/lib/constants/stats'
import { useWatchedEpisodes } from '@/hooks/useWatchedEpisodes'
import { matchesSearch } from '@/lib/utils'

const GROUPS = SAGAS.map((saga) => ({ saga, arcs: getArcsBySaga(saga.slug) }))

/* Dörtlü ızgarada satır boş kalmasın: artan arc'lar ilk kartları iki sütuna yayar */
const isWide = (i: number, total: number) => i < (4 - (total % 4)) % 4
const span = (i: number, total: number) => (total === 1 ? 'col-span-2 lg:col-span-4 lg:[&_.still]:aspect-[7/2]' : isWide(i, total) ? 'col-span-2' : undefined)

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
      <PageHero emblem="ship"
        title="Arc'lar"
        description="Hikâyenin bütün durakları, izleme sırasıyla."
        meta={`${SITE_STATS.arcs} arc, ${SITE_STATS.episodes} bölüm, ${formatRuntime()}`}
      />
      <ResumeBar className="mb-10" />
      <FilterBar
        search={{ value: search, onChange: setSearch, label: 'Arc ara' }}
        result={`${groups.reduce((n, g) => n + g.arcs.length, 0)} arc`}
        active={Boolean(search)}
        onReset={() => setSearch('')}
      />

      <div className="space-y-16 sm:space-y-24">
        {groups.map(({ saga, arcs }) => (
          <section key={saga.slug} aria-labelledby={`saga-${saga.slug}`}>
            <div className="mb-6">
              <GroupHead id={`saga-${saga.slug}`} title={<Link href={`/sagas/${saga.slug}`} className="link-line">{saga.name}</Link>} note={SAGA_META[saga.slug]?.tagline} />
            </div>
            <Sift sift={arcs.map((a) => a.slug).join()} className="fx-rise fx-row grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {arcs.map((arc, i) => (
                <div key={arc.slug} className={span(i, arcs.length)}><ArcCard arc={arc} watched={watchedCount(arc.episodes.map((e) => e.slug))} className="h-full" wide={isWide(i, arcs.length)} /></div>
              ))}
            </Sift>
          </section>
        ))}
      </div>

      {groups.length === 0 && <NoResults title="Bu adla bir arc yok" onReset={() => setSearch('')} />}
    </main>
  )
}
