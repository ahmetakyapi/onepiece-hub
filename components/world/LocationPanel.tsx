import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import { DANGER_LABELS, TYPE_LABELS, type MapLocation } from './map-data'

const STEP = 'flex h-11 w-11 items-center justify-center rounded-full bg-ink/[0.07] text-pirate-text transition-colors duration-150 hover:bg-ink/[0.14] disabled:cursor-default disabled:text-pirate-dim disabled:hover:bg-ink/[0.07]'

type Props = { location: MapLocation; onPrev?: () => void; onNext?: () => void }

/** Seçili durak. Oklar Hasır Şapkalar'ın yolunu sırayla yürütür. */
export default function LocationPanel({ location, onPrev, onNext }: Props) {
  const [arc] = location.arcs
  return (
    <article aria-live="polite" className="card card-pad after-title self-start md:grid md:grid-cols-2 md:gap-x-10 xl:block">
      <div className="mb-5 flex items-start justify-between gap-4 md:col-span-2">
        <div>
          <h2 className="text-2xl font-bold leading-tight text-pirate-text">{location.name}</h2>
          <p className="mt-1 text-base text-pirate-muted">
            {TYPE_LABELS[location.type]}, {location.seaName}<br />
            Tehlike: {DANGER_LABELS[location.danger]}
          </p>
        </div>
        <div className="flex flex-shrink-0 gap-2">
          <button type="button" aria-label="Önceki durak" disabled={!onPrev} onClick={onPrev} className={STEP}><ArrowLeft className="h-5 w-5" /></button>
          <button type="button" aria-label="Sonraki durak" disabled={!onNext} onClick={onNext} className={STEP}><ArrowRight className="h-5 w-5" /></button>
        </div>
      </div>
      <div className="still swap-in aspect-[16/10] self-start !rounded-xl">
        <Image src={location.image} alt="" fill sizes="(min-width: 1280px) 320px, (min-width: 768px) 45vw, 100vw" className="object-[50%_25%]" />
      </div>
      <div className="mt-5 md:mt-0 xl:mt-5">
        <p className="text-base text-pirate-text">{location.description}</p>
        <ul className="mt-3 space-y-1 text-base text-pirate-muted">
          {location.events.map((e) => <li key={e}>{e}</li>)}
        </ul>
        {location.characters.length > 0 && (
          <p className="mt-3 text-base text-pirate-muted">
            {location.characters.map((c, i) => (
              <span key={c.slug}>
                {i > 0 && ', '}
                <Link href={`/characters/${c.slug}`} className="py-1.5 underline decoration-ink/20 underline-offset-4 transition-colors duration-150 hover:text-pirate-text">{c.name}</Link>
              </span>
            ))}
          </p>
        )}
        {arc && (
          <Link href={`/arcs/${arc.slug}`} className="more-link mt-2">
            {arc.name} Arc&apos;ına Git
            <ArrowRight aria-hidden />
          </Link>
        )}
      </div>
    </article>
  )
}
