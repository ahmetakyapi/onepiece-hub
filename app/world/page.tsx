import Image from 'next/image'
import { tidy } from '@/components/lore/text'
import PageHero from '@/components/wiki/PageHero'
import { SEA_FACE, SEA_TONE, type MapLocation } from '@/components/world/map-data'
import WorldMap from '@/components/world/WorldMap'
import { getArcBySlug } from '@/lib/constants/arcs'
import { getCharacterBySlug } from '@/lib/constants/characters'
import { getArcImage, getCharacterImage } from '@/lib/constants/images'
import { LOCATIONS, SEAS } from '@/lib/constants/locations'
import { cn } from '@/lib/utils'

const SEA_NAMES = new Map(SEAS.map((s) => [s.slug, s.name]))

/* Aynı arc'a bağlı iki durak aynı kapağı göstermesin */
const COVER: Record<string, string> = { 'shells-town': 'koby-meppo' }

const MAP_LOCATIONS: MapLocation[] = LOCATIONS.map((l) => ({
  slug: l.slug,
  name: l.name,
  sea: l.sea,
  seaName: SEA_NAMES.get(l.sea) ?? l.sea,
  type: l.type,
  description: tidy(l.description),
  events: l.significance.map(tidy),
  danger: l.dangerLevel,
  /* Laugh Tale'in arc'ı yok: oraya ulaşan tek kaptanın portresi */
  image: getArcImage(COVER[l.slug] ?? l.relatedArcs[0] ?? '') || getCharacterImage('roger'),
  arcs: l.relatedArcs.map((slug) => ({ slug, name: getArcBySlug(slug)?.name ?? slug })),
  characters: l.relatedCharacters
    .map((slug) => ({ slug, name: getCharacterBySlug(slug)?.name ?? '' }))
    .filter((c) => c.name !== '' && getCharacterImage(c.slug) !== ''),
}))

export default function WorldPage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Dünya Haritası"
          subtitle="Dört deniz, bir rota"
          description="Hasır Şapkalar'ın Foosha'dan bugüne izlediği yol. Bir iğneye dokun, orada ne yaşandığını gör."
          arcs={['jaya', 'skypiea', 'zou', 'amazon-lily', 'fish-man-island']}
          stats={[
            { value: LOCATIONS.length, label: 'Durak' },
            { value: SEAS.length, label: 'Deniz ve kuşak' },
          ]}
        />
        <WorldMap locations={MAP_LOCATIONS} seas={SEAS.map(({ slug, name }) => ({ slug, name }))} />

        <section aria-labelledby="seas" className="mt-16">
          <h2 id="seas" className="mb-6 text-3xl font-extrabold text-pirate-text sm:text-4xl">Denizleri Tanı</h2>
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
            {SEAS.map((s) => (
              <li key={s.slug} className="reveal grid grid-cols-[6rem_1fr] overflow-hidden rounded-2xl bg-ocean-surface shadow-card xl:grid-cols-1 xl:grid-rows-[auto_1fr]">
                <div className="relative min-h-40 bg-ocean-elevated xl:h-48">
                  <Image src={getCharacterImage(SEA_FACE[s.slug])} alt="" fill sizes="(min-width: 1280px) 300px, 96px" className="object-cover object-[50%_8%]" />
                </div>
                <div className="p-4 xl:p-5">
                  <h3 className={cn('text-xl font-extrabold', SEA_TONE[s.slug].text)}>{s.name}</h3>
                  <p className="mt-1.5 text-sm text-pirate-muted">{tidy(s.description)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
