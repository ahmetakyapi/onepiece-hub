import Image from 'next/image'
import Link from '@/components/ui/Link'
import { getArcsBySaga } from '@/lib/constants/arcs'
import { getArcImage } from '@/lib/constants/images'
import { SAGA_META } from '@/lib/constants/saga-meta'
import { SAGAS } from '@/lib/constants/sagas'

/* On saga, iki sütun, aynı ölçü. Kapak, ad, bir cümle. */
export default function SagaShowcase() {
  return (
    <ol className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-12 lg:gap-y-20">
      {SAGAS.map((saga) => {
        const meta = SAGA_META[saga.slug]
        const arcs = getArcsBySaga(saga.slug)
        return (
          <li key={saga.slug} className="reveal">
            <Link href={`/sagas/${saga.slug}`} className="block">
              <span className="still block aspect-[16/9]">
                <Image src={getArcImage(meta?.featuredArc ?? saga.arcs[0])} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-[50%_22%]" />
              </span>
              <span className="mt-5 flex items-baseline justify-between gap-4">
                <span className="text-2xl font-bold tracking-[-0.02em] text-pirate-text">{saga.name}</span>
                <span className="flex-shrink-0 text-base tabular-nums text-pirate-muted">{arcs.reduce((n, a) => n + a.episodeCount, 0)} bölüm</span>
              </span>
              <span className="mt-2 block max-w-lg text-base text-pirate-muted">{meta?.description}</span>
            </Link>
          </li>
        )
      })}
    </ol>
  )
}
