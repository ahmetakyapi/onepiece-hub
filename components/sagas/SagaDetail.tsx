import Image from 'next/image'
import { ArrowLeft, ArrowRight, Play } from 'lucide-react'
import Link from '@/components/ui/Link'
import ArcCard from '@/components/arcs/ArcCard'
import PageHero from '@/components/wiki/PageHero'
import { getArcImage, getCharacterImage } from '@/lib/constants/images'
import { SAGA_META } from '@/lib/constants/saga-meta'
import type { Arc, Character, Saga } from '@/types'

type Props = {
  saga: Saga
  arcs: Arc[]
  debuts: Character[]
  prev?: Saga
  next?: Saga
}

function Neighbor({ saga, dir }: { saga: Saga; dir: 'prev' | 'next' }) {
  const next = dir === 'next'
  return (
    <Link href={`/sagas/${saga.slug}`} className="scene-dark group relative flex h-40 flex-1 overflow-hidden rounded-2xl bg-ocean-elevated sm:h-52">
      <Image src={getArcImage(SAGA_META[saga.slug]?.featuredArc ?? saga.arcs[0])} alt="" fill sizes="50vw" className="object-cover object-[50%_25%] transition-transform duration-1000 ease-expo-out group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/70 via-40% to-ocean-deep/10" />
      <div className={`relative mt-auto w-full p-4 sm:p-6 ${next ? 'text-right' : ''}`}>
        <p className={`flex items-center gap-1.5 text-sm text-pirate-text/80 ${next ? 'justify-end' : ''}`}>
          {!next && <ArrowLeft className="h-4 w-4" />}
          {next ? 'Sonraki saga' : 'Önceki saga'}
          {next && <ArrowRight className="h-4 w-4" />}
        </p>
        <p className="mt-1 text-lg font-extrabold leading-tight text-pirate-text group-hover:text-gold sm:text-3xl">{saga.name}</p>
      </div>
    </Link>
  )
}

export default function SagaDetail({ saga, arcs, debuts, prev, next }: Props) {
  const meta = SAGA_META[saga.slug]
  const episodes = arcs.reduce((n, a) => n + a.episodeCount, 0)

  return (
    <main className="relative min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav aria-label="Konum" className="mb-4 text-sm text-pirate-muted">
          <Link href="/sagas" className="inline-flex items-center gap-2 py-2 transition-colors hover:text-gold">
            <ArrowLeft className="h-4 w-4" />
            Bütün sagalar
          </Link>
        </nav>

        <PageHero
          title={saga.name}
          subtitle={meta?.tagline}
          description={meta?.description}
          arcs={arcs.slice(0, 5).map((a) => a.slug)}
          stats={[
            { value: arcs.length, label: 'Arc' },
            { value: episodes, label: 'Bölüm' },
            ...(debuts.length > 0 ? [{ value: debuts.length, label: 'Yeni karakter' }] : []),
          ]}
        >
          <Link href={`/arcs/${saga.arcs[0]}`} className="btn-gold !px-6 !py-3.5 !text-base">
            <Play className="h-5 w-5 fill-current" />
            İlk arc&apos;tan başla
          </Link>
        </PageHero>

        <section aria-labelledby="rota">
          <h2 id="rota" className="text-3xl font-extrabold text-pirate-text sm:text-4xl">Saganın rotası</h2>
          <div className="mt-6 flex flex-wrap gap-3 sm:gap-4">
            {arcs.map((arc) => (
              <ArcCard key={arc.slug} arc={arc} className="min-w-0 flex-[1_1_40%] sm:flex-[1_1_18rem] lg:!h-96" />
            ))}
          </div>
        </section>

        <section aria-labelledby="olaylar" className="mt-16 grid gap-8 sm:mt-24 lg:grid-cols-[17rem_1fr] lg:gap-10">
          <h2 id="olaylar" className="self-start text-3xl font-extrabold text-pirate-text sm:text-4xl lg:sticky lg:top-24">Neler oldu?</h2>
          <ol className="space-y-10 border-l-2 border-gold/30 pl-6 sm:pl-10">
            {arcs.map((arc) => (
              <li key={arc.slug} className="relative before:absolute before:-left-[1.95rem] before:top-2.5 before:h-3 before:w-3 before:rounded-full before:bg-gold sm:before:-left-[2.95rem]">
                <h3 className="text-xl font-extrabold text-pirate-text sm:text-2xl">
                  <Link href={`/arcs/${arc.slug}`} className="transition-colors hover:text-gold">{arc.name}</Link>
                </h3>
                <ul className="mt-3 space-y-2 text-base text-pirate-muted">
                  {arc.keyEvents.slice(0, 4).map((e) => <li key={e}>{e}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {debuts.length > 0 && (
          <section aria-labelledby="yeni" className="mt-16 sm:mt-24">
            <h2 id="yeni" className="text-3xl font-extrabold text-pirate-text sm:text-4xl">İlk kez burada tanıştık</h2>
            <ul className="mt-6 flex flex-wrap gap-3 sm:gap-4">
              {debuts.map((c) => (
                <li key={c.slug} className="min-w-0 max-w-[24rem] flex-[1_1_9.5rem]">
                  <Link href={`/characters/${c.slug}`} className="scene-dark group relative block h-60 overflow-hidden rounded-2xl bg-ocean-elevated">
                    <Image src={getCharacterImage(c.slug)} alt="" fill sizes="(min-width: 640px) 22vw, 45vw" className="object-cover object-[50%_10%] transition-transform duration-1000 ease-expo-out group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="text-base font-extrabold leading-tight text-pirate-text group-hover:text-gold">{c.name}</p>
                      {c.epithet && <p className="mt-0.5 truncate text-sm text-pirate-text/80">{c.epithet}</p>}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <nav aria-label="Komşu sagalar" className="mt-16 flex gap-3 sm:mt-24 sm:gap-4">
          {prev && <Neighbor saga={prev} dir="prev" />}
          {next && <Neighbor saga={next} dir="next" />}
        </nav>
      </div>
    </main>
  )
}
