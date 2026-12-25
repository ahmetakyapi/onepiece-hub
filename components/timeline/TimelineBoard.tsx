'use client'

import { useDeferredValue, useMemo, useState } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Sift from '@/components/motion/Sift'
import { FilterSelect } from '@/components/related/FilterChip'
import NoResults from '@/components/related/NoResults'
import SearchField from '@/components/related/SearchField'
import Link from '@/components/ui/Link'
import { getCharacterImage } from '@/lib/constants/images'
import { matchesSearch } from '@/lib/utils'
import { ERAS, TIMELINE, type Era, type TimelineEvent } from './timeline-data'

const ERA_OPTIONS = [{ value: '', label: 'Bütün Dönemler' }, ...ERAS.map((e) => ({ value: e.id, label: e.name }))]

function EventRow({ event }: { event: TimelineEvent }) {
  return (
    <li className="relative pl-8 sm:pl-12">
      <span aria-hidden className="fx-dot absolute left-0 top-7 h-[1.125rem] w-[1.125rem] rounded-full border-4 border-ocean-deep bg-sun" />
      <div className="card mark card-pad">
        <p className="text-base font-semibold tabular-nums text-gold">{event.year}</p>
        <h3 className="mt-1 text-lg font-semibold leading-snug text-pirate-text">
          {event.arc ? (
            <Link href={`/arcs/${event.arc.slug}`} className="row-link group -my-2 inline-flex items-center gap-2 py-2">
              {event.title}
              <ArrowRight aria-hidden className="h-4 w-4 flex-shrink-0 text-pirate-muted transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          ) : event.title}
        </h3>
        <p className="mt-1.5 text-base text-pirate-muted">{event.description}</p>
      </div>
    </li>
  )
}

function EraSection({ era, events }: { era: Era; events: TimelineEvent[] }) {
  return (
    <section aria-labelledby={`era-${era.id}`} className="fx-line-scope grid gap-8 lg:grid-cols-[15rem_1fr] lg:gap-16">
      <header className="flex items-center gap-5 self-start lg:sticky lg:top-24 lg:block">
        <div className="still h-20 w-20 flex-shrink-0 lg:mb-5 lg:aspect-[4/5] lg:h-auto lg:w-full">
          <Image src={getCharacterImage(era.hero)} alt="" fill sizes="(min-width: 1024px) 240px, 80px" className="object-top" />
        </div>
        <div>
          <h2 id={`era-${era.id}`} className="text-2xl font-bold leading-tight text-pirate-text">{era.name}</h2>
          <p className="mt-1 text-base text-pirate-muted">{era.span}</p>
        </div>
      </header>
      <div className="relative">
        {/* Çizgi kaydırdıkça dolar */}
        <span aria-hidden className="absolute bottom-6 left-2 top-7 w-0.5 bg-ink/10"><span className="fx-line block h-full bg-sun" /></span>
        <Sift as="ol" sift={events.map((e) => e.title).join()} className="fx-rise space-y-3 sm:space-y-4">
          {events.map((e) => <EventRow key={e.title} event={e} />)}
        </Sift>
      </div>
    </section>
  )
}

export default function TimelineBoard() {
  const [era, setEra] = useState('')
  const [query, setQuery] = useState('')
  const search = useDeferredValue(query)

  const events = useMemo(
    () => TIMELINE.filter((e) => (!era || e.era === era) && matchesSearch(search, e.title, e.description, e.year, e.arc?.name)),
    [era, search],
  )

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchField value={query} onChange={setQuery} label="Olay ya da karakter ara" className="flex-none sm:flex-1" />
        <FilterSelect label="Dönem" value={era} onChange={setEra} options={ERA_OPTIONS} />
      </div>
      <p role="status" className="sr-only">{events.length} olay</p>

      {events.length === 0 ? (
        <NoResults title="Böyle bir olay yok" onReset={() => { setEra(''); setQuery('') }} />
      ) : (
        <div className="mt-14 space-y-16 sm:mt-20 sm:space-y-24">
          {ERAS.map((e) => {
            const own = events.filter((t) => t.era === e.id)
            return own.length > 0 && <EraSection key={e.id} era={e} events={own} />
          })}
        </div>
      )}
    </>
  )
}
