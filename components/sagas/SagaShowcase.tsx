import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import { getArcsBySaga } from '@/lib/constants/arcs'
import { getArcImage } from '@/lib/constants/images'
import { SAGA_META } from '@/lib/constants/saga-meta'
import { SAGAS } from '@/lib/constants/sagas'

/* Sıra bozulmadan ritim: geniş/dar kartlar satır satır yer değiştirir,
   on saga boş hücre bırakmadan beş satıra oturur. */
export default function SagaShowcase() {
  return (
    <ol className="grid gap-4 md:grid-cols-12 md:gap-5">
      {SAGAS.map((saga, i) => {
        const meta = SAGA_META[saga.slug]
        const arcs = getArcsBySaga(saga.slug)
        const wide = i % 4 === 0 || i % 4 === 3
        return (
          <li key={saga.slug} className={`reveal ${wide ? 'md:col-span-7' : 'md:col-span-5'}`}>
            <Link href={`/sagas/${saga.slug}`} className="scene-dark group relative flex h-96 flex-col justify-end overflow-hidden rounded-3xl bg-ocean-elevated md:h-[28rem]">
              <Image
                src={getArcImage(meta?.featuredArc ?? saga.arcs[0])}
                alt=""
                fill
                sizes="(min-width: 768px) 55vw, 100vw"
                className="object-cover object-[50%_22%] transition-transform duration-[1.4s] ease-expo-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/70 via-40% to-transparent" />
              <div className="relative p-6 sm:p-8">
                <h2 className="text-3xl font-extrabold text-pirate-text transition-colors group-hover:text-gold sm:text-5xl">{saga.name}</h2>
                <p className="mt-2 max-w-md text-base text-pirate-text/85">{meta?.description}</p>
                <p className="mt-4 flex items-center gap-2 text-base font-bold text-gold">
                  {arcs.length} arc, {arcs.reduce((n, a) => n + a.episodeCount, 0)} bölüm
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </p>
              </div>
            </Link>
          </li>
        )
      })}
    </ol>
  )
}
