'use client'

import { useMemo, useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import FilterChip from '@/components/related/FilterChip'
import Link from '@/components/ui/Link'
import { SAGAS } from '@/lib/constants/sagas'
import { SAGA_META } from '@/lib/constants/saga-meta'
import { getArcsBySaga } from '@/lib/constants/arcs'
import ArcCard from '@/components/arcs/ArcCard'
import PageHero from '@/components/wiki/PageHero'
import EmptyState from '@/components/ui/EmptyState'
import ResumeBar from '@/components/watch/ResumeBar'
import { useWatchedEpisodes } from '@/hooks/useWatchedEpisodes'
import { SITE_STATS, formatRuntime } from '@/lib/constants/stats'
import { matchesSearch } from '@/lib/utils'

const GROUPS = SAGAS.map((saga) => ({ saga, arcs: getArcsBySaga(saga.slug) }))

export default function ArcsPage() {
  const [search, setSearch] = useState('')
  const [activeSaga, setActiveSaga] = useState<string | null>(null)
  const { watchedCount } = useWatchedEpisodes()

  const groups = useMemo(
    () =>
      GROUPS
        .filter(({ saga }) => !activeSaga || saga.slug === activeSaga)
        .map(({ saga, arcs }) => ({ saga, arcs: arcs.filter((arc) => matchesSearch(search, arc.name, arc.summary)) }))
        .filter(({ arcs }) => arcs.length > 0),
    [search, activeSaga],
  )

  return (
    <main className="relative min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Arc Haritası"
          subtitle="East Blue'dan bugüne"
          description="Hikâyenin bütün durakları sırasıyla burada. Bir arc seç, özetini oku, bölümlerine geç."
          arcs={['romance-dawn', 'arabasta', 'marineford', 'dressrosa', 'wano']}
          stats={[
            { value: SITE_STATS.arcs, label: 'Arc' },
            { value: SITE_STATS.episodes, label: 'Bölüm' },
            { value: SITE_STATS.sagas, label: 'Saga' },
            { value: formatRuntime(), label: 'Toplam süre' },
          ]}
        />

        <ResumeBar className="mb-8" />

        <div className="relative">
          <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-pirate-muted" />
          <input
            type="search"
            placeholder="Arc ara: Wano, Water Seven, Marineford"
            aria-label="Arc ara"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl border border-pirate-border/50 bg-ocean-surface/60 py-4 pl-5 pr-5 text-base text-pirate-text placeholder:text-pirate-muted focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20"
            style={{ paddingLeft: '3.25rem' }}
          />
        </div>

        <div
          role="group"
          aria-label="Sagaya göre süz"
          className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {[{ slug: null, name: 'Tümü' }, ...SAGAS].map((saga) => {
            const active = saga.slug === activeSaga
            return (
              <FilterChip
                key={saga.name}
                label={saga.name}
                active={active}
                onClick={() => setActiveSaga(active ? null : saga.slug)}
              />
            )
          })}
        </div>

        {/* Saga solda sabit, arc'ları sağda. Kartlar satırı büyüyerek doldurur:
            1 arc'lı sagada da 8 arc'lıda da boş hücre kalmaz. */}
        <div className="mt-14 space-y-16 sm:mt-20 sm:space-y-24">
          {groups.map(({ saga, arcs }) => (
            <section key={saga.slug} aria-labelledby={`saga-${saga.slug}`} className="grid gap-6 lg:grid-cols-[17rem_1fr] lg:gap-10">
              <div className="self-start lg:sticky lg:top-24">
                <h2 id={`saga-${saga.slug}`} className="text-3xl font-extrabold text-pirate-text sm:text-4xl">{saga.name}</h2>
                <p className="mt-3 max-w-md text-base text-pirate-muted">{SAGA_META[saga.slug]?.description}</p>
                <Link href={`/sagas/${saga.slug}`} className="group mt-3 inline-flex items-center gap-2 py-2 text-base font-bold text-gold">
                  Sagayı incele
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {arcs.map((arc) => (
                  <ArcCard
                    key={arc.slug}
                    arc={arc}
                    watched={watchedCount(arc.episodes.map((e) => e.slug))}
                    className="min-w-0 flex-[1_1_40%] sm:flex-[1_1_15rem]"
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        {groups.length === 0 && (
          <EmptyState
            theme="zoro-lost"
            title="Zoro bu arc'ı bulamadı"
            description="Aramana uyan bir arc yok. Başka bir ad dene ya da saga süzgecini kaldır."
          />
        )}
      </div>
    </main>
  )
}
