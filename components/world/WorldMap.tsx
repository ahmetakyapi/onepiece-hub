'use client'

import { useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { FilterTabs } from '@/components/lore/ListControls'
import { cn } from '@/lib/utils'
import LocationPanel from './LocationPanel'
import MapCanvas from './MapSVGLayers'
import { CAMERAS, MAP_HEIGHT, MAP_POSITIONS, MAP_WIDTH, SEA_TONE, type MapLocation } from './map-data'

const MOVE = 'transition-transform duration-1000 ease-expo-out'

function Pin({
  location,
  overview,
  dimmed,
  selected,
  onSelect,
}: {
  location: MapLocation
  overview: boolean
  dimmed: boolean
  selected: boolean
  onSelect: () => void
}) {
  const pos = MAP_POSITIONS[location.slug]
  if (!pos) return null
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={location.name}
      aria-pressed={selected}
      className={cn(
        'group/pin absolute -ml-[22px] -mt-[22px] flex h-11 w-11 items-center justify-center hover:z-20 focus-visible:z-20',
        '[transform:scale(calc(1/var(--s)))]',
        MOVE,
        selected && 'z-10',
        dimmed && 'opacity-40',
      )}
      style={{ left: `${(pos.x / MAP_WIDTH) * 100}%`, top: `${(pos.y / MAP_HEIGHT) * 100}%` }}
    >
      <span
        className={cn(
          'relative overflow-hidden rounded-full border-2 bg-ocean-deep transition-transform duration-300 group-hover/pin:scale-110',
          SEA_TONE[location.sea].border,
          overview ? 'h-4 w-4 sm:h-9 sm:w-9' : 'h-10 w-10 lg:h-12 lg:w-12',
          selected && 'scale-125 border-pirate-text group-hover/pin:scale-125',
        )}
      >
        <Image src={location.image} alt="" fill sizes="48px" className="object-cover object-[50%_35%]" />
      </span>
      <span
        className={cn(
          'pointer-events-none absolute top-full mt-1 whitespace-nowrap rounded-md bg-ocean-deep px-2 py-0.5 text-xs font-bold text-pirate-text transition-opacity group-hover/pin:opacity-100',
          pos.x > 1000 ? 'right-0' : pos.x < 150 ? 'left-0' : 'left-1/2 -translate-x-1/2',
          selected ? 'mt-2.5 opacity-100' : overview || dimmed ? 'opacity-0' : 'opacity-0 lg:opacity-100',
        )}
      >
        {location.name}
      </span>
    </button>
  )
}

export default function WorldMap({ locations, seas }: { locations: MapLocation[]; seas: { slug: string; name: string }[] }) {
  const [sea, setSea] = useState('')
  const [slug, setSlug] = useState('marineford')
  const stage = useRef<HTMLDivElement>(null)

  const camera = CAMERAS[sea] ?? CAMERAS['']
  const selected = locations.find((l) => l.slug === slug) ?? locations[0]
  const visible = useMemo(() => (sea ? locations.filter((l) => l.sea === sea) : locations), [locations, sea])

  const options = useMemo(
    () => [
      { value: '', label: 'Bütün Dünya', count: locations.length },
      ...seas.map((s) => ({ value: s.slug, label: s.name, count: locations.filter((l) => l.sea === s.slug).length })).filter((o) => o.count > 0),
    ],
    [locations, seas],
  )

  const pickSea = (value: string) => {
    setSea(value)
    const first = locations.find((l) => l.sea === value)
    if (first) setSlug(first.slug)
  }

  const pickLocation = (location: MapLocation) => {
    setSlug(location.slug)
    setSea(location.sea)
  }

  return (
    <section aria-label="Dünya haritası" ref={stage} className="scroll-mt-20">
      <FilterTabs options={options} value={sea} onChange={pickSea} label="Deniz" className="mb-4" />

      <div className="overflow-hidden rounded-3xl bg-ocean-surface shadow-card xl:grid xl:grid-cols-[1fr_22rem]">
        <div className="relative isolate h-80 overflow-hidden sm:h-[30rem] lg:h-[40rem]">
          <div
            className={cn('absolute left-1/2 top-1/2 h-full [--s:var(--s-mobile)] sm:[--s:var(--s-desktop)]', MOVE)}
            style={
              {
                aspectRatio: `${MAP_WIDTH} / ${MAP_HEIGHT}`,
                '--s-mobile': camera.mobile,
                '--s-desktop': camera.desktop,
                transform: `scale(var(--s)) translate(${(-camera.x / MAP_WIDTH) * 100}%, ${(-camera.y / MAP_HEIGHT) * 100}%)`,
                transformOrigin: '0 0',
              } as React.CSSProperties
            }
          >
            <MapCanvas />
            {locations.map((l) => (
              <Pin
                key={l.slug}
                location={l}
                overview={sea === ''}
                dimmed={sea !== '' && l.sea !== sea}
                selected={l.slug === selected.slug}
                onSelect={() => pickLocation(l)}
              />
            ))}
          </div>
        </div>
        <div className="scrollbar-thin xl:h-[40rem] xl:overflow-y-auto" data-lenis-prevent>
          <LocationPanel key={selected.slug} location={selected} />
        </div>
      </div>

      {visible.length > 1 && <ul className="-mx-4 mt-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-4 sm:px-0 lg:grid-cols-8">
        {visible.map((l) => (
          <li key={l.slug} className="w-32 shrink-0 snap-start sm:w-auto">
            <button
              type="button"
              aria-pressed={l.slug === selected.slug}
              onClick={() => {
                pickLocation(l)
                stage.current?.scrollIntoView({ block: 'start' })
              }}
              className="group block w-full text-left"
            >
              <span className={cn('relative block aspect-square overflow-hidden rounded-xl border-2 bg-ocean-elevated', l.slug === selected.slug ? SEA_TONE[l.sea].border : 'border-transparent')}>
                <Image src={l.image} alt="" fill sizes="(min-width: 1024px) 150px, 128px" className="object-cover object-[50%_25%] transition-transform duration-700 ease-expo-out group-hover:scale-105" />
              </span>
              <span className="mt-2 block text-sm font-bold leading-snug text-pirate-text">{l.name}</span>
            </button>
          </li>
        ))}
      </ul>}
    </section>
  )
}
