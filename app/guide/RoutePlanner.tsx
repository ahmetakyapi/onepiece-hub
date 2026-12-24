'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowRight, Check } from 'lucide-react'
import Link from '@/components/ui/Link'
import { cn } from '@/lib/utils'
import { getArcImage, getCharacterImage } from '@/lib/constants/images'
import { ROUTES, type RouteId, type RouteStop } from './route-data'

const CHOICES: { id: RouteId; title: string; text: string; face: string }[] = [
  { id: 'scratch', title: 'Sıfırdan Başlıyorum', text: 'Romance Dawn\'dan itibaren her şey.', face: 'luffy' },
  { id: 'netflix', title: 'Netflix Dizisini İzledim', text: 'İlk iki sezon tamam, Arabasta\'dan devam.', face: 'vivi' },
]

const START: Record<RouteId, { href: string; label: string }> = {
  scratch: { href: '/arcs/romance-dawn', label: 'Romance Dawn ile Başla' },
  netflix: { href: '/arcs/arabasta', label: 'Arabasta ile Devam Et' },
}

function hours(seconds: number): string {
  return `${Math.max(1, Math.round(seconds / 3600))} saat`
}

function StopCard({ stop, index, wide }: { stop: RouteStop; index: number; wide: boolean }) {
  return (
    <li
      className={cn(
        'reveal grid grid-cols-[7.5rem_minmax(0,1fr)] overflow-hidden rounded-2xl border border-pirate-border bg-ocean-surface sm:grid-cols-[13rem_minmax(0,1fr)]',
        wide && 'lg:col-span-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]',
      )}
    >
      <div className="scene-dark relative overflow-hidden bg-ocean-deep">
        <Image
          src={getArcImage(stop.image)}
          alt=""
          fill
          className="object-cover object-[50%_20%]"
          sizes={wide ? '(min-width: 1024px) 38rem, 8rem' : '(min-width: 640px) 13rem, 8rem'}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/90 via-transparent to-transparent" />
        <span className="stat-number absolute bottom-3 left-4 text-5xl font-extrabold leading-none text-pirate-text sm:text-7xl">
          {index + 1}
        </span>
      </div>

      <div className={cn('flex flex-col p-4 sm:p-6', wide && 'lg:justify-center lg:p-10')}>
        <h3 className="text-xl font-extrabold text-pirate-text sm:text-2xl">{stop.title}</h3>
        <p className="mt-1 text-sm font-semibold text-pirate-text">
          {stop.episodes > 0 && `${stop.episodes} bölüm, yaklaşık ${hours(stop.runtimeSeconds)}`}
          {stop.episodes === 0 && `Rehberi hazır, ${stop.upcoming} bölümün videosu bekleniyor`}
        </p>
        <p className="mt-3 text-sm text-pirate-muted">{stop.text}</p>
        <p className="mt-2 hidden text-sm text-pirate-text sm:block">
          <span className="font-semibold">Kaçırma:</span> {stop.moment}
        </p>
        {/* Telefonda arc listesi kartı iki katına çıkarıyordu: tek bağlantı saga sayfasına */}
        <Link
          href={`/sagas/${stop.id}`}
          className="mt-1 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-pirate-text underline decoration-gold decoration-2 underline-offset-4 sm:hidden"
        >
          {stop.arcs.length > 1 ? `${stop.arcs.length} Arc'ı Gör` : `${stop.arcs[0].name} Arc'ı`}
        </Link>
        <ul className="hidden flex-wrap gap-x-4 sm:mt-auto sm:flex sm:pt-3" aria-label={`${stop.title} arc'ları`}>
          {stop.arcs.map((arc) => (
            <li key={arc.slug}>
              <Link
                href={`/arcs/${arc.slug}`}
                className="inline-flex min-h-10 items-center text-sm font-semibold text-pirate-text underline decoration-pirate-dim underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
              >
                {arc.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export default function RoutePlanner() {
  const [route, setRoute] = useState<RouteId>('scratch')
  const stops = ROUTES[route]
  const episodes = stops.reduce((sum, s) => sum + s.episodes, 0)
  const seconds = stops.reduce((sum, s) => sum + s.runtimeSeconds, 0)

  return (
    <>
      <section aria-labelledby="start-title">
        <h2 id="start-title" className="mb-5 text-2xl font-extrabold text-pirate-text sm:mb-7 sm:text-4xl">Neredesin?</h2>
        <div role="radiogroup" aria-labelledby="start-title" className="grid gap-3 sm:gap-4 md:grid-cols-2">
          {CHOICES.map((c) => {
            const active = route === c.id
            return (
              <label
                key={c.id}
                className="scene-dark group relative flex min-h-[8.5rem] cursor-pointer items-end overflow-hidden rounded-2xl bg-ocean-elevated p-5 outline-offset-4 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold sm:min-h-[13rem] sm:p-7"
              >
                <input
                  type="radio"
                  name="route"
                  value={c.id}
                  checked={active}
                  onChange={() => setRoute(c.id)}
                  className="sr-only"
                />
                <span className="absolute inset-y-0 right-0 w-[46%] overflow-hidden [clip-path:polygon(26%_0,100%_0,100%_100%,0_100%)]">
                  <Image
                    src={getCharacterImage(c.face)}
                    alt=""
                    fill
                    className={cn('object-cover object-[50%_9%] transition-[transform,opacity] duration-500 group-hover:scale-[1.04]', !active && 'opacity-60')}
                    sizes="(min-width: 768px) 18rem, 45vw"
                  />
                </span>
                {active && <span className="absolute inset-0 rounded-2xl ring-[3px] ring-inset ring-gold" />}
                <span className="relative max-w-[56%]">
                  <span className={cn('mb-3 flex h-7 w-7 items-center justify-center rounded-full border-2', active ? 'border-gold bg-gold text-ocean-deep' : 'border-pirate-muted')}>
                    {active && <Check className="h-4 w-4" strokeWidth={3} />}
                  </span>
                  <span className="block text-xl font-extrabold leading-tight tracking-tight text-pirate-text sm:text-3xl">{c.title}</span>
                  <span className="mt-1.5 block text-sm text-pirate-text/80">{c.text}</span>
                </span>
              </label>
            )
          })}
        </div>
      </section>

      <section className="mt-12 sm:mt-16" aria-labelledby="route-title">
        <div className="mb-6 flex flex-col gap-5 sm:mb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="route-title" className="text-2xl font-extrabold text-pirate-text sm:text-4xl">Rotan</h2>
            <p className="mt-2 text-sm text-pirate-muted sm:text-base" aria-live="polite">
              {stops.length} durak, {episodes} izlenebilir bölüm, yaklaşık {hours(seconds)}.
            </p>
          </div>
          <Link href={START[route].href} className="btn-gold min-h-12">
            {START[route].label}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <ol className="grid gap-4 lg:grid-cols-2">
          {stops.map((stop, i) => (
            <StopCard key={stop.id} stop={stop} index={i} wide={i === stops.length - 1 && stops.length % 2 === 1} />
          ))}
        </ol>
      </section>
    </>
  )
}
