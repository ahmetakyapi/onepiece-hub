'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Compass, Anchor, Film, Clock } from 'lucide-react'
import Link from '@/components/ui/Link'
import { SAGAS } from '@/lib/constants/sagas'
import { ARCS, getArcsBySaga } from '@/lib/constants/arcs'
import ArcCard from '@/components/arcs/ArcCard'
import PageHero from '@/components/wiki/PageHero'
import WaveSeparator from '@/components/ui/WaveSeparator'
import EmptyState from '@/components/ui/EmptyState'
import ResumeBar from '@/components/watch/ResumeBar'
import { EASE } from '@/lib/variants'
import { SITE_STATS, formatRuntime } from '@/lib/constants/stats'
import { matchesSearch } from '@/lib/utils'

/* Orb renkleri token'dan okunur — ham rgba() light temada dönmüyordu */
const HERO_ORBS = [
  { color: 'rgb(var(--sea) / 0.4)', size: 300, x: '70%', y: '10%', delay: 0 },
  { color: 'rgb(var(--gold) / 0.3)', size: 200, x: '10%', y: '60%', delay: 2 },
  { color: 'rgb(var(--sea) / 0.2)', size: 250, x: '85%', y: '70%', delay: 4 },
  { color: 'rgb(var(--luffy) / 0.15)', size: 180, x: '40%', y: '20%', delay: 1 },
]

export default function ArcsPage() {
  const [search, setSearch] = useState('')
  const [activeSaga, setActiveSaga] = useState<string | null>(null)

  /* Filtreleme her render'da değil, sadece girdi değişince çalışır */
  const filteredArcs = useMemo(() => {
    return ARCS.filter((arc) => {
      const matchesQuery = matchesSearch(search, arc.name, arc.summary)
      const matchesSaga = !activeSaga || arc.saga === activeSaga
      return matchesQuery && matchesSaga
    })
  }, [search, activeSaga])

  return (
      <main className="relative min-h-screen pt-24">
        <div className="mx-auto max-w-7xl px-6">
          {/* Hero Section */}
          <PageHero
            icon={Compass}
            title="Arc"
            subtitle="Haritası"
            accentColor="sea"
            orbs={HERO_ORBS}
          >
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-sea/20 bg-sea/10 px-4 py-2">
                <Compass className="h-4 w-4 text-sea" />
                <span className="text-sm font-bold text-sea">{ARCS.length}</span>
                <span className="eyebrow text-pirate-muted">Arc</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-gold/20 bg-gold/10 px-4 py-2">
                <Film className="h-4 w-4 text-gold" />
                <span className="text-sm font-bold text-gold">{SITE_STATS.episodes}</span>
                <span className="eyebrow text-pirate-muted">Bölüm</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-luffy/20 bg-luffy/10 px-4 py-2">
                <Anchor className="h-4 w-4 text-luffy" />
                <span className="text-sm font-bold text-luffy">{SAGAS.length}</span>
                <span className="eyebrow text-pirate-muted">Saga</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-pirate-border/40 bg-ocean-surface/40 px-4 py-2">
                <Clock className="h-4 w-4 text-sea-light" />
                <span className="font-mono text-sm font-bold text-sea-light">{formatRuntime()}</span>
                <span className="eyebrow text-pirate-muted">Toplam</span>
              </div>
            </div>
          </PageHero>

          {/* Kaldığın yerden devam et */}
          <ResumeBar className="mb-8" />

          {/* Search + Filters */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.2 }}
            className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-pirate-muted/50" />
              <input
                type="text"
                placeholder="Arc ara..."
                aria-label="Arc ara"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-2xl border border-pirate-border/50 bg-ocean-surface/40 py-3 pl-11 pr-4 text-sm text-pirate-text placeholder:text-pirate-muted/40 focus:border-gold/20 focus:outline-none focus:ring-2 focus:ring-gold/[0.08] transition-all"
              />
            </div>

            {/* Telefonda tek satır, yatay kayar: 11 çip beş satıra sarıp
                listeyi ~200px aşağı itiyordu. sm+ eskisi gibi sarar. */}
            <div
              role="group"
              aria-label="Sagaya göre süz"
              className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
            >
              <button
                type="button"
                onClick={() => setActiveSaga(null)}
                aria-pressed={!activeSaga}
                className={`chip flex-shrink-0 transition-all duration-300 ${!activeSaga ? 'border-gold/30 bg-gold/[0.08] text-gold' : ''}`}
              >
                Tümü
              </button>
              {SAGAS.map((saga) => (
                <button
                  key={saga.slug}
                  type="button"
                  onClick={() => setActiveSaga(saga.slug === activeSaga ? null : saga.slug)}
                  aria-pressed={activeSaga === saga.slug}
                  className={`chip flex-shrink-0 transition-all duration-300 ${activeSaga === saga.slug ? 'border-gold/30 bg-gold/[0.08] text-gold' : ''}`}
                >
                  {saga.name}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Arc grid */}
          {activeSaga ? (
            <motion.div
              layout
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredArcs.map((arc) => (
                <ArcCard key={arc.slug} arc={arc} />
              ))}
            </motion.div>
          ) : (
            <div className="space-y-12">
              {SAGAS.map((saga) => {
                const arcs = getArcsBySaga(saga.slug).filter((arc) =>
                  matchesSearch(search, arc.name, arc.summary)
                )
                if (arcs.length === 0) return null
                return (
                  <div key={saga.slug}>
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sea/[0.08] border border-sea/10">
                        <Anchor className="h-3.5 w-3.5 text-sea" />
                      </div>
                      {/* Saga adı saga sayfasına götürür; eskiden 14px büyük
                          harf düz metindi ("EAST BLUE"). */}
                      <h2 className="text-base font-bold text-pirate-text sm:text-lg">
                        <Link href={`/sagas/${saga.slug}`} className="transition-colors hover:text-gold">
                          {saga.name} Saga
                        </Link>
                      </h2>
                      <div className="h-px flex-1 bg-gradient-to-r from-sea/15 to-transparent" />
                      <span className="eyebrow rounded-full bg-sea/[0.06] px-2.5 py-1 text-sea">
                        {arcs.length} Arc
                      </span>
                    </div>
                    <motion.div
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: '-60px' }}
                      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                    >
                      {arcs.map((arc) => (
                        <ArcCard key={arc.slug} arc={arc} />
                      ))}
                    </motion.div>
                  </div>
                )
              })}
            </div>
          )}

          <WaveSeparator variant="subtle" className="my-8" />

          {filteredArcs.length === 0 && (
            <EmptyState
              theme="zoro-lost"
              title="Arc Bulunamadı"
              description="Aramanızla eşleşen arc bulunamadı. Farklı bir arama deneyin."
            />
          )}
        </div>
      </main>
  )
}
