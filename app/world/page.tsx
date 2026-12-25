import { tidy } from '@/components/related/format'
import Section from '@/components/related/Section'
import PageHero from '@/components/wiki/PageHero'
import { JOURNEY_ORDER, type MapLocation } from '@/components/world/map-data'
import WorldMap from '@/components/world/WorldMap'
import { getArcBySlug } from '@/lib/constants/arcs'
import { getCharacterBySlug } from '@/lib/constants/characters'
import { getArcImage, getCharacterImage } from '@/lib/constants/images'
import { LOCATIONS, SEAS } from '@/lib/constants/locations'

const SEA_NAMES = new Map(SEAS.map((s) => [s.slug, s.name]))

/* Aynı arc'a bağlı iki durak aynı kapağı göstermesin */
const COVER: Record<string, string> = { 'shells-town': 'koby-meppo' }

/* Yolun dışında kalan iki durak (Mary Geoise, Laugh Tale) sona gelir */
const step = (slug: string) => (JOURNEY_ORDER.includes(slug) ? JOURNEY_ORDER.indexOf(slug) : JOURNEY_ORDER.length)

const MAP_LOCATIONS: MapLocation[] = [...LOCATIONS].sort((a, b) => step(a.slug) - step(b.slug)).map((l) => ({
  slug: l.slug,
  name: l.name,
  label: l.name.replace(/\s*(\(.*\)|Krallığı|Köyü|Archipelago|Kuni)$/, ''),
  seaName: SEA_NAMES.get(l.sea) ?? l.sea,
  type: l.type,
  description: tidy(l.description),
  events: l.significance.map(tidy),
  danger: l.dangerLevel,
  /* Laugh Tale'in arc'ı yok: oraya ulaşan tek kaptanın portresi */
  image: getArcImage(COVER[l.slug] ?? l.relatedArcs[0] ?? '') || getCharacterImage('roger'),
  arcs: l.relatedArcs.map((slug) => ({ slug, name: getArcBySlug(slug)?.name ?? slug })),
  characters: l.relatedCharacters
    .map((slug) => ({ slug, name: getCharacterBySlug(slug)?.name.replace(/\s*\(.*\)/, '') ?? '' }))
    .filter((c) => c.name !== '' && getCharacterImage(c.slug) !== ''),
}))

export default function WorldPage() {
  return (
    <main className="page">
      <PageHero emblem="compass" title="Dünya Haritası" meta={`${MAP_LOCATIONS.length} durak`} description="Hasır Şapkalar'ın Foosha'dan bugüne izlediği yol." />
      <WorldMap locations={MAP_LOCATIONS} />

      <Section title="Denizler">
        <dl className="fx-sides grid gap-3 sm:gap-5 md:grid-cols-2">
          {SEAS.map((s) => (
            <div key={s.slug} className="card card-pad">
              <dt className="title-card">{s.name}</dt>
              <dd className="mt-1.5 text-base text-pirate-muted">{tidy(s.description)}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </main>
  )
}
