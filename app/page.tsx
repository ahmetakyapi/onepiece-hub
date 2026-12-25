import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import HomeHero from '@/components/home/HomeHero'
import SagaRoute, { type RouteStop } from '@/components/home/SagaRoute'
import BountyTheatre, { type Wanted } from '@/components/home/BountyTheatre'
import FruitArt from '@/components/devil-fruits/FruitArt'
import LinkCard from '@/components/related/LinkCard'
import SeriesStatus from '@/components/series/SeriesStatus'
import { ARCS, getArcsBySaga } from '@/lib/constants/arcs'
import { getCharacterBySlug } from '@/lib/constants/characters'
import { getArcImage, getArcThumb, getCharacterImage, getCharacterThumb } from '@/lib/constants/images'
import { SAGA_META } from '@/lib/constants/saga-meta'
import { SAGAS } from '@/lib/constants/sagas'
import { ANIME_EQUIVALENT } from '@/lib/constants/series-status'
import { SITE_STATS } from '@/lib/constants/stats'
import { parseBounty } from '@/lib/utils'

/* Ana sayfa: sahne, süre, rota, mürettebat, ödüller, ansiklopedi, serinin bugünü.
   Her bölümün kendi hareketi var; sunucuda çizilir, istemciye kahraman, saga
   rotası ve ödül sahnesi gider. */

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

const WANTED: Wanted[] = ['roger', 'whitebeard', 'kaido', 'shanks', 'luffy'].flatMap((slug) => {
  const c = getCharacterBySlug(slug)
  if (!c?.bounty) return []
  const amount = parseBounty(c.bounty)
  return [{ slug, name: c.name.split(' (')[0], bounty: amount.toLocaleString('tr-TR'), amount, image: getCharacterImage(slug), thumb: getCharacterThumb(slug) }]
})

const WIKI = [
  { href: '/world', title: 'Dünya Haritası', text: `${SITE_STATS.locations} durak, tek harita` },
  { href: '/haki', title: 'Haki', text: 'Üç türü ve ustaları' },
  { href: '/battles', title: 'Savaşlar', text: 'Kim kazandı, neyi değiştirdi' },
  { href: '/timeline', title: 'Zaman Çizelgesi', text: 'Kayıp yüzyıldan bugüne' },
  { href: '/quiz', title: 'Quiz', text: `${SITE_STATS.quizzes} arc için bilgini sına` },
] as const

/* Meyve kartındaki üç çizim, türü birbirinden ayrı */
const FRUITS = [['Paramecia', 'gomu'], ['Logia', 'mera'], ['Mythical Zoan', 'nika']] as const

function Head({ title, text, href, cta }: { title: string; text?: string; href?: string; cta?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
      <div className="fx-left max-w-xl">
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
        <section className="max-w-4xl pb-28 pt-16 sm:pb-40 sm:pt-24">
          <h2 className="reveal text-3xl font-bold text-pirate-text sm:text-[2.75rem] sm:leading-[1.1]">Aynı hikâye, yarı yolda bitiyor.</h2>
          <dl className="mt-10 space-y-7">
            {[['Anime', animeHours, 'bg-pirate-dim'], ["Filler'sız hali", SITE_STATS.runtimeHours, 'bg-sun']].map(([label, hours, fill]) => (
              <div key={label}>
                <div className="flex items-baseline justify-between text-lg">
                  <dt className="text-pirate-muted">{label}</dt>
                  <dd className="text-2xl font-bold tabular-nums text-pirate-text sm:text-3xl">{hours} saat</dd>
                </div>
                <div aria-hidden className="mt-3 h-4 rounded-full bg-ink/10">
                  <div className={`fx-bar h-full rounded-full ${fill}`} style={{ width: `${(Number(hours) / animeHours) * 100}%` }} />
                </div>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <Head title="Rota" text="On saga, baştan sona sırayla." href="/arcs" cta={`${SITE_STATS.arcs} Arc'ın Tamamı`} />
          <SagaRoute stops={STOPS} />
        </section>

        <section className="pt-28 sm:pt-40">
          <Head title="Hasır Şapkalar" href="/characters" cta="Bütün Karakterler" />
          <ul className="crew-fan mt-10" aria-label="Mürettebat">
            {CREW.map(([slug, role]) => {
              const c = getCharacterBySlug(slug)
              return c && (
                <li key={slug}>
                  <Link href={`/characters/${slug}`} aria-label={`${c.name}, ${role}`} className="card">
                    <Image src={getCharacterImage(slug)} alt="" fill sizes="(min-width: 1024px) 480px, 232px" className="object-cover object-top" />
                    <span className="who">
                      <span className="block text-xl font-bold leading-tight sm:text-2xl">{c.name.split(' (')[0]}</span>
                      <span className="mt-1 block text-base opacity-80">{role}</span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="pt-28 sm:pt-40">
          <BountyTheatre list={WANTED}>
            <Head title="En Yüksek Ödüller" href="/bounties" cta="Sıralamanın Tamamı" />
          </BountyTheatre>
        </section>

        <section className="pt-28 sm:pt-40">
          <Head title="Merak Ettiğin" text="Bölüm arasında aklına takılan her şey. Spoiler kalkanı izlemediğin yerleri gizler." href="/explore" cta="Hepsini Keşfet" />
          <ul className="fx-grow fx-row mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            <li className="col-span-2">
              <Link href="/devil-fruits" className="card fruit flex h-full min-h-[13rem] flex-col">
                <span className="grid flex-1 grid-cols-3">
                  {FRUITS.map(([type, seed]) => <span key={seed} className="relative block min-h-[9.5rem]"><FruitArt type={type} seed={seed} /></span>)}
                </span>
                <span className="card-body !px-6 !pb-6 !pt-0">
                  <span className="block text-2xl font-bold leading-tight sm:text-3xl">Şeytan Meyveleri</span>
                  <span className="mt-1.5 block text-base text-pirate-muted">{SITE_STATS.devilFruits} meyve, kimde olduğu ve ne yaptığı</span>
                </span>
              </Link>
            </li>
            {WIKI.map((w, i) => (
              <li key={w.href} className={i === 0 ? 'col-span-2' : ''}><LinkCard {...w} wide={i === 0} /></li>
            ))}
          </ul>
        </section>

        <SeriesStatus />
      </div>
    </main>
  )
}
