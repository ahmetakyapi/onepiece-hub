import { Play } from 'lucide-react'
import Crumb from '@/components/related/Crumb'
import Link from '@/components/ui/Link'
import ArcCard from '@/components/arcs/ArcCard'
import PageHero from '@/components/wiki/PageHero'
import Neighbors from '@/components/related/Neighbors'
import PortraitCard from '@/components/related/PortraitCard'
import Section from '@/components/related/Section'
import { getArcImage } from '@/lib/constants/images'
import { SAGA_META } from '@/lib/constants/saga-meta'
import type { Arc, Character, Saga } from '@/types'

type Props = { saga: Saga; arcs: Arc[]; debuts: Character[]; prev?: Saga; next?: Saga }

const cover = (saga: Saga) => getArcImage(SAGA_META[saga.slug]?.featuredArc ?? saga.arcs[0])
const stop = (saga?: Saga) => saga && { href: `/sagas/${saga.slug}`, name: saga.name, image: cover(saga) }

export default function SagaDetail({ saga, arcs, debuts, prev, next }: Props) {
  const episodes = arcs.reduce((n, a) => n + a.episodeCount, 0)

  return (
    <main className="page">
      <Crumb href="/sagas">Sagalar</Crumb>
      <PageHero title={saga.name} description={SAGA_META[saga.slug]?.description} meta={`${arcs.length} arc, ${episodes} bölüm`} image={cover(saga)}>
        <Link href={`/arcs/${saga.arcs[0]}`} className="btn-gold">
          <Play className="h-4 w-4 fill-current" />
          İlk Arc&apos;tan Başla
        </Link>
      </PageHero>

      <section aria-labelledby="rota">
        <h2 id="rota" className="fx-left title-section">Arc&apos;lar</h2>
        <div className="fx-rise fx-row mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {arcs.map((arc) => <div key={arc.slug}><ArcCard arc={arc} className="h-full" /></div>)}
        </div>
      </section>

      <Section title="Neler Oldu?">
        <ol className="fx-sides space-y-3 sm:space-y-4">
          {arcs.map((arc) => (
            <li key={arc.slug} className="card mark card-pad grid gap-3 lg:grid-cols-[15rem_1fr] lg:gap-12">
              <h3 className="title-card">{arc.name}</h3>
              <ul className="max-w-2xl space-y-2 text-base text-pirate-muted">
                {arc.keyEvents.slice(0, 3).map((e) => <li key={e}>{e}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      {debuts.length > 0 && (
        <Section title="İlk Kez Burada Tanıştık">
          <div className="fx-deal fx-row grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
            {debuts.map((c) => <div key={c.slug}><PortraitCard slug={c.slug} name={c.name} line={c.epithet} sizes="(min-width: 1024px) 200px, 45vw" /></div>)}
          </div>
        </Section>
      )}

      <Neighbors label="Komşu sagalar" prev={stop(prev)} next={stop(next)} />
    </main>
  )
}
