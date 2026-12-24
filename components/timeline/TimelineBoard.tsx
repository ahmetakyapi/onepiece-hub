'use client'

import { useDeferredValue, useMemo, useState } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { FilterTabs, NoResults, SearchField } from '@/components/lore/ListControls'
import Link from '@/components/ui/Link'
import { getCharacterImage } from '@/lib/constants/images'
import { cn, matchesSearch } from '@/lib/utils'
import { ERAS, TIMELINE, type Era, type TimelineEvent } from './timeline-data'

const ERA_OPTIONS = [
  { value: '', label: 'Hepsi', count: TIMELINE.length },
  ...ERAS.map((e) => ({ value: e.id, label: e.name, count: TIMELINE.filter((t) => t.era === e.id).length })),
]

function EventCard({ event, tone, wide, tucked }: { event: TimelineEvent; tone: string; wide: boolean; tucked: boolean }) {
  return (
    <li
      className={cn(
        'reveal group relative grid-cols-[6.5rem_1fr] overflow-hidden rounded-2xl bg-ocean-surface shadow-card sm:grid sm:grid-cols-[9rem_1fr]',
        tucked ? 'hidden' : 'grid',
        wide && 'xl:col-span-2 xl:grid-cols-[19rem_1fr]',
        event.arc && 'transition-shadow focus-within:ring-2 focus-within:ring-gold hover:shadow-card-hover',
      )}
    >
      <div className="relative min-h-36 overflow-hidden bg-ocean-elevated [clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]">
        <Image
          src={event.image}
          alt=""
          fill
          sizes={wide ? '(min-width: 1280px) 304px, 144px' : '144px'}
          className="object-cover object-[50%_12%] transition-transform duration-700 ease-expo-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col py-4 pl-2 pr-4 sm:py-5 sm:pr-6">
        <p className={cn('text-sm font-bold', tone)}>{event.year}</p>
        <h3 className={cn('mt-1 text-lg font-extrabold leading-snug text-pirate-text', wide && 'xl:text-2xl')}>{event.title}</h3>
        <p className={cn('mt-2 text-sm text-pirate-muted', wide && 'xl:text-base')}>{event.description}</p>
        {event.arc && (
          <Link
            href={`/arcs/${event.arc.slug}`}
            className="mt-auto inline-flex items-center gap-1.5 self-start pt-3 text-sm font-bold text-pirate-text outline-none transition-colors after:absolute after:inset-0 group-hover:text-gold"
          >
            {event.arc.name}
            <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </li>
  )
}

/** Telefonda dönem başına ilk açılan olay sayısı; geniş ekranda hepsi görünür. */
const PEEK = 3

function EraSection({ era, events, expandable }: { era: Era; events: TimelineEvent[]; expandable: boolean }) {
  const [expanded, setExpanded] = useState(false)
  const hiddenCount = expandable && !expanded && events.length > PEEK + 1 ? events.length - PEEK : 0
  /* Çift sütunda boş hücre kalmasın: tek sayıda ilk olay, ikilide ikisi de tam satır. */
  const isWide = (i: number) => events.length <= 2 || (events.length % 2 === 1 && i === 0)
  return (
    <section aria-labelledby={`era-${era.id}`} className="grid gap-4 lg:grid-cols-[17rem_1fr] lg:gap-6">
      <header className="scene-dark relative flex h-44 flex-col justify-end overflow-hidden rounded-2xl bg-ocean-deep p-5 shadow-card lg:sticky lg:top-24 lg:h-[24.5rem] lg:self-start">
        <Image src={getCharacterImage(era.hero)} alt="" fill sizes="(min-width: 1024px) 272px, 100vw" className="object-cover object-[50%_3%] lg:object-[50%_14%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/70 to-transparent" />
        <div className="relative">
          <h2 id={`era-${era.id}`} className="text-3xl font-extrabold leading-tight text-pirate-text">{era.name}</h2>
          <p className={cn('mt-1 text-base font-bold', era.tone)}>{era.span}</p>
          <p className="mt-1.5 text-sm text-pirate-text/85">{era.line}</p>
        </div>
      </header>
      <ol className="grid content-start gap-4 xl:grid-cols-2">
        {events.map((e, i) => (
          <EventCard key={e.title} event={e} tone={era.tone} wide={isWide(i)} tucked={hiddenCount > 0 && i >= PEEK} />
        ))}
        {hiddenCount > 0 && (
          <li className="sm:hidden">
            <button type="button" onClick={() => setExpanded(true)} className="btn-ghost w-full">
              Bu Dönemden {hiddenCount} Olay Daha
            </button>
          </li>
        )}
      </ol>
    </section>
  )
}

export default function TimelineBoard() {
  const [era, setEra] = useState('')
  const [pivotal, setPivotal] = useState(false)
  const [query, setQuery] = useState('')
  const search = useDeferredValue(query)

  const events = useMemo(
    () =>
      TIMELINE.filter(
        (e) => (!era || e.era === era) && (!pivotal || e.pivotal) && matchesSearch(search, e.title, e.description, e.year, e.arc?.name),
      ),
    [era, pivotal, search],
  )

  const reset = () => {
    setEra('')
    setPivotal(false)
    setQuery('')
  }

  return (
    <>
      <div className="mb-8 space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row">
          <SearchField value={query} onChange={setQuery} label="Olay, karakter ya da yıl ara" className="flex-1" />
          <label className="flex h-12 cursor-pointer items-center gap-3 rounded-xl border border-ink/15 bg-ocean-surface px-4 text-sm font-semibold text-pirate-text">
            <input type="checkbox" checked={pivotal} onChange={(e) => setPivotal(e.target.checked)} className="h-5 w-5 accent-gold" />
            Yalnız dönüm noktaları
          </label>
        </div>
        <FilterTabs options={ERA_OPTIONS} value={era} onChange={setEra} label="Dönem" />
        <p aria-live="polite" className="text-sm tabular-nums text-pirate-muted">{events.length} olay</p>
      </div>

      {events.length === 0 ? (
        <NoResults title="Tarihte Böyle Bir Olay Yok" onReset={reset} />
      ) : (
        <div className="space-y-12 lg:space-y-16">
          {ERAS.map((e) => {
            const own = events.filter((t) => t.era === e.id)
            return own.length > 0 && <EraSection key={e.id} era={e} events={own} expandable={events.length === TIMELINE.length} />
          })}
        </div>
      )}
    </>
  )
}
