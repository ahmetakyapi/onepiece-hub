import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { getArcsBySaga } from '@/lib/constants/arcs'
import { getArcImage } from '@/lib/constants/images'
import { SAGA_META } from '@/lib/constants/saga-meta'
import { SAGAS } from '@/lib/constants/sagas'

/* On saga, her biri bir öncekinin üstüne kayan büyük kart (`.saga-stack`).
   Sticky, bu yüzden atalarında `overflow-hidden` olmamalı. */
export default function SagaShowcase() {
  return (
    <ol className="saga-stack">
      {SAGAS.map((saga, i) => {
        const meta = SAGA_META[saga.slug]
        const arcs = getArcsBySaga(saga.slug)
        return (
          <li key={saga.slug} style={{ '--i': i } as React.CSSProperties}>
            <Link href={`/sagas/${saga.slug}`} className="card grid bg-ocean-surface lg:grid-cols-[1fr_1.5fr]">
              <span className="flex flex-col justify-between gap-8 p-6 sm:p-10">
                <span>
                  <span className="block text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-5xl">{saga.name}</span>
                  <span className="mt-4 block text-base text-pirate-muted sm:text-lg">{meta?.description}</span>
                </span>
                <span className="flex items-center justify-between gap-4 text-base tabular-nums text-pirate-muted">
                  {arcs.length} arc, {arcs.reduce((n, a) => n + a.episodeCount, 0)} bölüm
                  <ArrowRight aria-hidden className="go h-6 w-6" />
                </span>
              </span>
              <span className="still order-first block aspect-[16/10] lg:order-none lg:aspect-auto">
                <Image src={getArcImage(meta?.featuredArc ?? saga.arcs[0])} alt="" fill priority={i === 0} sizes="(min-width: 1024px) 760px, 100vw" className="object-[50%_22%]" />
              </span>
            </Link>
          </li>
        )
      })}
    </ol>
  )
}
