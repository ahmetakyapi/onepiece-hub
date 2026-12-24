import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import HomeHero from '@/components/home/HomeHero'
import SagaRoute, { type RouteStop } from '@/components/home/SagaRoute'
import PortraitCard from '@/components/related/PortraitCard'
import SeriesStatus from '@/components/series/SeriesStatus'
import { ARCS, getArcsBySaga } from '@/lib/constants/arcs'
import { getCharacterBySlug } from '@/lib/constants/characters'
import { getArcImage, getArcThumb, getCharacterImage } from '@/lib/constants/images'
import { SAGA_META } from '@/lib/constants/saga-meta'
import { SAGAS } from '@/lib/constants/sagas'
import { ANIME_EQUIVALENT } from '@/lib/constants/series-status'
import { SITE_STATS } from '@/lib/constants/stats'
import { parseBounty } from '@/lib/utils'

/* Ana sayfa: sahne, rota, mürettebat, ödüller, ansiklopedi, serinin bugünü.
   Her bölümde tek düşünce ve tek çıkış. Sunucuda çizilir; istemciye yalnız
   hero ile saga rotası gider. */

const animeHours = Math.round((ANIME_EQUIVALENT.episodes * ANIME_EQUIVALENT.minutesPerEpisode) / 60)

const STOPS: RouteStop[] = SAGAS.map((saga) => {
  const meta = SAGA_META[saga.slug]
  const arcs = getArcsBySaga(saga.slug)
  return {
    slug: saga.slug,
    name: saga.name,
    tagline: meta?.tagline ?? '',
    image: getArcImage(meta?.featuredArc ?? saga.arcs[0]),
    thumb: getArcThumb(meta?.featuredArc ?? saga.arcs[0]),
    meta: `${arcs.reduce((n, a) => n + a.episodeCount, 0)} bölüm`,
  }
})

const CREW: readonly (readonly [slug: string, role: string])[] = [
  ['luffy', 'Kaptan'], ['zoro', 'Kılıç ustası'], ['nami', 'Seyir subayı'], ['usopp', 'Nişancı'], ['sanji', 'Aşçı'],
  ['chopper', 'Doktor'], ['robin', 'Arkeolog'], ['franky', 'Gemi ustası'], ['brook', 'Müzisyen'], ['jinbe', 'Dümenci'],
]

const WANTED = ['roger', 'whitebeard', 'kaido', 'shanks', 'luffy'].flatMap((slug) => {
  const c = getCharacterBySlug(slug)
  return c?.bounty ? [{ slug, name: c.name.split(' (')[0], bounty: parseBounty(c.bounty).toLocaleString('tr-TR') }] : []
})
const LUFFY = WANTED[WANTED.length - 1]

const WIKI = [
  { href: '/devil-fruits', title: 'Şeytan Meyveleri', text: `${SITE_STATS.devilFruits} meyve, kimde olduğu ve ne yaptığı` },
  { href: '/world', title: 'Dünya Haritası', text: `${SITE_STATS.locations} durak, tek harita` },
  { href: '/haki', title: 'Haki', text: 'Üç türü ve ustaları' },
  { href: '/battles', title: 'Savaşlar', text: 'Kim kazandı, neyi değiştirdi' },
  { href: '/timeline', title: 'Zaman Çizelgesi', text: 'Kayıp yüzyıldan bugüne' },
  { href: '/quiz', title: 'Quiz', text: `${SITE_STATS.quizzes} arc için bilgini sına` },
] as const

function Head({ title, text, href, cta }: { title: string; text?: string; href?: string; cta?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
      <div className="max-w-xl">
        <h2 className="text-3xl font-bold text-pirate-text sm:text-[2.75rem] sm:leading-[1.1]">{title}</h2>
        {text && <p className="mt-3 text-base text-pirate-muted sm:text-lg">{text}</p>}
      </div>
      {href && <Link href={href} className="more-link">{cta}<ArrowRight /></Link>}
    </div>
  )
}

export default function Home() {
  const first = ARCS[0]

  return (
    <main className="overflow-x-clip">
      <HomeHero firstEpisodeHref={`/arcs/${first.slug}/${first.episodes[0].slug}`} />

      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <p className="reveal max-w-4xl py-28 text-2xl font-semibold leading-snug tracking-[-0.02em] text-pirate-muted sm:py-40 sm:text-[2.5rem] sm:leading-[1.25]">
          Anime bugüne kadar {animeHours} saat. Filler&apos;lar ve tekrarlar çıkınca aynı hikâye{' '}
          <span className="text-pirate-text">{SITE_STATS.runtimeHours} saat sürüyor.</span>
        </p>

        <section>
          <Head title="Rota" text="On saga, baştan sona sırayla." href="/arcs" cta={`${SITE_STATS.arcs} Arc'ın Tamamı`} />
          <SagaRoute stops={STOPS} />
        </section>

        <section className="pt-28 sm:pt-40">
          <Head title="Hasır Şapkalar" href="/characters" cta="Bütün Karakterler" />
          <div className="crew-rail mt-10">
            {CREW.map(([slug, role]) => {
              const c = getCharacterBySlug(slug)
              return c && <PortraitCard key={slug} slug={slug} name={c.name} line={role} sizes="(min-width: 1024px) 230px, 44vw" />
            })}
          </div>
        </section>

        <section className="grid items-center gap-12 pt-28 sm:pt-40 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-24">
          <Link href="/characters/luffy" aria-label={`${LUFFY.name}, ödül ${LUFFY.bounty} Berry`} className="poster-paper mx-auto block w-full max-w-[19rem] rounded-sm p-4 lg:max-w-none lg:p-5">
            <p className="pb-2 text-center text-5xl font-extrabold tracking-[0.08em] lg:text-6xl">WANTED</p>
            <div className="relative aspect-[4/4.2] overflow-hidden border-2 border-current/60">
              <Image src={getCharacterImage('luffy')} alt="" fill sizes="384px" className="object-cover object-top sepia-[0.35]" />
            </div>
            <p className="mt-3 text-center text-sm font-bold tracking-wide">DEAD OR ALIVE</p>
            <p className="text-center text-2xl font-extrabold leading-tight lg:text-3xl">{LUFFY.name}</p>
            <p className="mt-1 text-center text-xl font-extrabold tabular-nums lg:text-2xl">{LUFFY.bounty}</p>
          </Link>
          <div>
            <Head title="En Yüksek Ödüller" href="/bounties" cta="Sıralamanın Tamamı" />
            <ol className="mt-8">
              {WANTED.map((w) => (
                <li key={w.slug} className="border-t border-ink/10">
                  <Link href={`/characters/${w.slug}`} className="row-link flex items-baseline justify-between gap-4 py-5">
                    <span className="text-lg font-semibold sm:text-xl">{w.name}</span>
                    <span className="text-base tabular-nums text-pirate-muted sm:text-lg">{w.bounty}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="pt-28 sm:pt-40">
          <Head title="Merak Ettiğin" text="Bölüm arasında aklına takılan her şey. Spoiler kalkanı izlemediğin yerleri gizler." href="/explore" cta="Hepsini Keşfet" />
          <ul className="mt-10 grid gap-x-16 sm:grid-cols-2">
            {WIKI.map((w) => (
              <li key={w.href} className="border-t border-ink/10">
                <Link href={w.href} className="row-link group flex items-center justify-between gap-4 py-6">
                  <span>
                    <span className="block text-lg font-semibold sm:text-xl">{w.title}</span>
                    <span className="mt-1 block text-base text-pirate-muted">{w.text}</span>
                  </span>
                  <ArrowRight aria-hidden className="h-5 w-5 flex-shrink-0 text-pirate-dim transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <SeriesStatus />
      </div>
    </main>
  )
}
