import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Meter from '@/components/lore/Meter'
import Link from '@/components/ui/Link'
import { getCharacterThumb } from '@/lib/constants/images'
import { cn } from '@/lib/utils'
import { DANGER_LABELS, SEA_TONE, TYPE_LABELS, type MapLocation } from './map-data'

export default function LocationPanel({ location }: { location: MapLocation }) {
  const [arc] = location.arcs
  return (
    <article key={location.slug} aria-live="polite" className="page-enter">
      <div className="scene-dark relative h-44 bg-ocean-deep">
        <Image src={location.image} alt="" fill sizes="(min-width: 1280px) 352px, 100vw" className="object-cover object-[50%_25%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h2 className="text-2xl font-extrabold leading-tight text-pirate-text">{location.name}</h2>
          <p className="mt-1 text-sm font-semibold text-pirate-text/85">
            {TYPE_LABELS[location.type]}, <span className={SEA_TONE[location.sea].text}>{location.seaName}</span>
          </p>
        </div>
      </div>
      <div className="space-y-5 p-5 pb-2">
        <p className="flex items-center justify-between text-sm">
          <span className="text-pirate-muted">Tehlike</span>
          <span className="flex items-center gap-3 font-semibold text-pirate-text">
            {DANGER_LABELS[location.danger]}
            <Meter label="Tehlike" value={location.danger} tone="bg-luffy" />
          </span>
        </p>
        <p className="text-base text-pirate-text">{location.description}</p>
        <ul className="space-y-2">
          {location.events.map((e) => (
            <li key={e} className="grid grid-cols-[1.25rem_1fr] text-sm text-pirate-muted">
              <span aria-hidden className={cn('mt-2 h-1.5 w-2.5 -skew-x-12', SEA_TONE[location.sea].bar)} />
              {e}
            </li>
          ))}
        </ul>
        {location.characters.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {location.characters.map((c) => (
              <li key={c.slug}>
                <Link href={`/characters/${c.slug}`} aria-label={c.name} title={c.name} className="relative block h-11 w-11 overflow-hidden rounded-lg transition-transform hover:-translate-y-0.5">
                  <Image src={getCharacterThumb(c.slug)} alt="" fill sizes="44px" className="object-cover object-top" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      {arc && (
        <div className="sticky bottom-0 bg-ocean-surface p-5 pt-3">
          <Link href={`/arcs/${arc.slug}`} className="btn-gold w-full">
            {arc.name} Arc&apos;ını Aç
            <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>
      )}
    </article>
  )
}
