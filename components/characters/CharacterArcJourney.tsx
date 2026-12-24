import Image from 'next/image'
import Link from '@/components/ui/Link'
import { ARCS } from '@/lib/constants/arcs'
import { getArcImage } from '@/lib/constants/images'

type Props = { firstArc: string; appearances: string[] }

/** Göründüğü arc'lar, izleme sırasıyla yana kayan şeritte. Uzun listede bile
 *  sayfa uzamaz ve son satırda tek kart kalmaz. */
export default function CharacterArcJourney({ firstArc, appearances }: Props) {
  const seen = new Set(appearances)
  const arcs = ARCS.filter((a) => seen.has(a.slug))

  return (
    <ol
      tabIndex={0}
      aria-label="Göründüğü arc'lar"
      className="scrollbar-thin -mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:gap-4 sm:scroll-px-6 sm:px-6"
    >
      {arcs.map((arc) => (
        <li key={arc.slug} className="w-60 flex-shrink-0 snap-start sm:w-72">
          <Link href={`/arcs/${arc.slug}`} className="scene-dark group relative block aspect-[16/10] overflow-hidden rounded-xl bg-ocean-elevated">
            {getArcImage(arc.slug) && (
              <Image src={getArcImage(arc.slug)} alt="" fill sizes="288px" className="object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
            )}
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/45 to-transparent" />
            {arc.slug === firstArc && (
              <span className="absolute left-3 top-3 rounded-md bg-gold px-2 py-1 text-xs font-bold text-ocean-deep">İlk görünüş</span>
            )}
            <span className="absolute inset-x-0 bottom-0 p-4">
              <span className="block text-lg font-extrabold leading-tight text-pirate-text">{arc.name}</span>
              <span className="mt-0.5 block text-sm text-pirate-text/85">{arc.episodeCount} bölüm</span>
            </span>
            <span aria-hidden className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-ink/10 transition-shadow duration-300 group-hover:ring-2 group-hover:ring-gold/70" />
          </Link>
        </li>
      ))}
    </ol>
  )
}
