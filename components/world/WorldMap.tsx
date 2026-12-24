'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import LocationPanel from './LocationPanel'
import MapGround from './MapGround'
import { MAP_HEIGHT, MAP_POSITIONS, MAP_WIDTH, type MapLocation } from './map-data'

/* Harita tek ölçekte durur: geniş ekranda tamamı görünür, dar ekranda parmakla
   yana kaydırılır ve seçilen durak ortaya gelir. */
export default function WorldMap({ locations }: { locations: MapLocation[] }) {
  const [index, setIndex] = useState(0)
  const rail = useRef<HTMLDivElement>(null)
  const settled = useRef(false)
  const selected = locations[index]

  useEffect(() => {
    const el = rail.current
    const pos = MAP_POSITIONS[selected.slug]
    if (!el || !pos) return
    el.scrollTo({ left: (pos.x / MAP_WIDTH) * el.scrollWidth - el.clientWidth / 2, behavior: settled.current ? 'smooth' : 'instant' })
    settled.current = true
  }, [selected.slug])

  return (
    <section aria-label="Dünya haritası" className="grid gap-8 xl:grid-cols-[1fr_20rem] xl:gap-12">
      <div ref={rail} className="-mx-5 overflow-x-auto overscroll-x-contain bg-ocean-surface [scrollbar-width:none] sm:mx-0 sm:rounded-2xl [&::-webkit-scrollbar]:hidden">
        <div className="relative h-[25rem] w-[62rem] sm:h-[36rem] lg:w-full xl:h-[40rem]">
          <MapGround />
          {locations.map((l, i) => {
            const pos = MAP_POSITIONS[l.slug]
            const active = i === index
            return pos && (
              <button
                key={l.slug}
                type="button"
                aria-pressed={active}
                onClick={() => setIndex(i)}
                className="group absolute flex h-11 min-w-11 -translate-x-1/2 -translate-y-[0.875rem] flex-col items-center"
                style={{ left: `${(pos.x / MAP_WIDTH) * 100}%`, top: `${(pos.y / MAP_HEIGHT) * 100}%` }}
              >
                <span className="flex h-7 items-center">
                  <span className={cn('block rounded-full transition-colors duration-150', active ? 'h-4 w-4 bg-gold' : 'h-2.5 w-2.5 bg-pirate-muted group-hover:bg-pirate-text')} />
                </span>
                <span className={cn('whitespace-nowrap text-xs leading-none transition-colors duration-150', active ? 'font-bold text-pirate-text' : 'font-medium text-pirate-muted group-hover:text-pirate-text')}>
                  {l.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>
      <LocationPanel
        location={selected}
        onPrev={index > 0 ? () => setIndex(index - 1) : undefined}
        onNext={index < locations.length - 1 ? () => setIndex(index + 1) : undefined}
      />
    </section>
  )
}
