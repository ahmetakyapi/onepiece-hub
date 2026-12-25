'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { getArcThumb } from '@/lib/constants/images'
import { ROUTES, type RouteId } from './route-data'

const CHOICES: { id: RouteId; title: string; text: string }[] = [
  { id: 'scratch', title: 'Sıfırdan Başlıyorum', text: 'Romance Dawn\'dan itibaren her şey.' },
  { id: 'netflix', title: 'Netflix Dizisini İzledim', text: 'İlk iki sezon tamam, Arabasta\'dan devam.' },
]

const START: Record<RouteId, { href: string; label: string }> = {
  scratch: { href: '/arcs/romance-dawn', label: 'Romance Dawn ile Başla' },
  netflix: { href: '/arcs/arabasta', label: 'Arabasta ile Devam Et' },
}

function hours(seconds: number): string {
  return `${Math.max(1, Math.round(seconds / 3600))} saat`
}

export default function RoutePlanner() {
  const [route, setRoute] = useState<RouteId>('scratch')
  const stops = ROUTES[route]
  const episodes = stops.reduce((sum, s) => sum + s.episodes, 0)
  const seconds = stops.reduce((sum, s) => sum + s.runtimeSeconds, 0)

  return (
    <>
      <section aria-labelledby="start-title">
        <h2 id="start-title" className="sr-only">Neredesin?</h2>
        <div role="radiogroup" aria-labelledby="start-title" className="grid max-w-4xl gap-3 sm:grid-cols-2">
          {CHOICES.map((c) => (
            <label
              key={c.id}
              className="flex cursor-pointer items-start gap-4 rounded-[1.25rem] bg-ocean-surface p-5 ring-inset transition-colors duration-150 hover:bg-ocean-elevated has-[:checked]:ring-2 has-[:checked]:ring-sun has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-gold"
            >
              <input type="radio" name="route" value={c.id} checked={route === c.id} onChange={() => setRoute(c.id)} className="peer sr-only" />
              <span aria-hidden className="mt-1 h-5 w-5 flex-shrink-0 rounded-full border-2 border-pirate-dim peer-checked:border-[6px] peer-checked:border-sun" />
              <span>
                <span className="block text-lg font-semibold text-pirate-text">{c.title}</span>
                <span className="mt-0.5 block text-base text-pirate-muted">{c.text}</span>
              </span>
            </label>
          ))}
        </div>
      </section>

      <section className="fx-line-scope mt-16 sm:mt-20" aria-labelledby="route-title">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 id="route-title" className="text-2xl font-bold text-pirate-text sm:text-[2rem]">Rotan</h2>
            <p className="mt-2 text-base tabular-nums text-pirate-muted" aria-live="polite">
              {episodes} bölüm, yaklaşık {hours(seconds)}.
            </p>
          </div>
          <Link href={START[route].href} className="btn-gold">{START[route].label}</Link>
        </div>
        <div className="relative mt-8">
          <span aria-hidden className="absolute bottom-10 left-2 top-10 w-0.5 bg-ink/10"><span className="fx-line block h-full bg-sun" /></span>
        <ol key={route} className="fx-rise space-y-3 sm:space-y-4">
          {stops.map((stop) => (
            <li key={stop.id} className="relative pl-8 sm:pl-12">
              <span aria-hidden className="absolute left-0 top-1/2 h-[1.125rem] w-[1.125rem] -translate-y-1/2 rounded-full border-4 border-ocean-deep bg-sun" />
              <Link href={`/sagas/${stop.id}`} className="card grid grid-cols-[6rem_1fr] items-center gap-4 pr-4 sm:grid-cols-[13rem_1fr] sm:gap-8 lg:grid-cols-[13rem_1fr_8rem] lg:pr-8">
                <span className="still block h-full min-h-[7rem] sm:min-h-[8.5rem]">
                  <Image src={getArcThumb(stop.image)} alt="" fill sizes="176px" />
                </span>
                <span className="py-4">
                  <span className="block text-xl font-semibold">{stop.title}</span>
                  <span className="mt-1.5 block max-w-2xl text-base text-pirate-muted">{stop.text}</span>
                </span>
                <span className="hidden text-right text-base tabular-nums text-pirate-muted lg:block">
                  {stop.episodes > 0 ? `${stop.episodes} bölüm` : 'Yakında'}
                </span>
              </Link>
            </li>
          ))}
        </ol>
        </div>
      </section>
    </>
  )
}
