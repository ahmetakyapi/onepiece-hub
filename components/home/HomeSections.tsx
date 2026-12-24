import Image from 'next/image'
import { ArrowRight, Ship } from 'lucide-react'
import Link from '@/components/ui/Link'
import { SITE_STATS } from '@/lib/constants/stats'
import { ANIME_EQUIVALENT, WATCHABLE_THROUGH } from '@/lib/constants/series-status'
import { getCharacterBySlug } from '@/lib/constants/characters'
import { getArcImage, getCharacterImage } from '@/lib/constants/images'
import { formatBounty, parseBounty } from '@/lib/utils'

/* Ana sayfanın sunucuda çizilen bölümleri. Etkileşim CSS'te; istemciye
   JavaScript göndermezler. */

const animeHours = Math.round((ANIME_EQUIVALENT.episodes * ANIME_EQUIVALENT.minutesPerEpisode) / 60)
const tr = (n: number) => n.toLocaleString('tr-TR')

/* ── Neden One Pace ─────────────────────────────────────────────────────── */

function Voyage({ label, episodes, hours, ratio, tone }: {
  label: string; episodes: string; hours: number; ratio: number; tone: 'gold' | 'muted'
}) {
  return (
    <div>
      <p className="text-lg font-bold text-pirate-text sm:text-xl">{label}</p>
      <div className="relative mt-4 h-4 rounded-full bg-ink/[0.07]">
        <div className="absolute inset-y-0 left-0" style={{ width: `${ratio * 100}%` }}>
          <div className={`grow-x h-full rounded-full ${tone === 'gold' ? 'bg-gold' : 'bg-pirate-dim'}`} />
          <Ship className={`ship-bob absolute right-0 -top-7 h-8 w-8 ${tone === 'gold' ? 'text-gold' : 'text-pirate-dim'}`} />
        </div>
      </div>
      <p className={`stat-number mt-3 text-3xl font-extrabold sm:text-4xl ${tone === 'gold' ? 'text-gold' : 'text-pirate-muted'}`}>
        {hours} saat
        <span className="ml-3 text-base font-semibold tracking-normal text-pirate-muted">{episodes}</span>
      </p>
    </div>
  )
}

export function PaceSection() {
  const ratio = SITE_STATS.runtimeHours / animeHours
  return (
    <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:gap-20">
      <div className="reveal">
        <h2 className="text-4xl font-extrabold text-pirate-text sm:text-6xl">
          Aynı hikâye, <span className="text-gold">yarı süre</span>
        </h2>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-pirate-muted sm:text-lg sm:leading-relaxed">
          One Pace, animedeki uzatılmış bakışmaları, tekrar sahnelerini ve filler bölümleri keser; geriye Oda&apos;nın mangada anlattığı kalır. {WATCHABLE_THROUGH.arcName} Arc&apos;ına kadar gelmek için {animeHours} saat yerine {SITE_STATS.runtimeHours} saat yetiyor.
        </p>
        <Link href="/guide" className="group mt-7 inline-flex items-center gap-2 py-2 text-base font-bold text-gold">
          İzleme rehberini oku
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      <div className="reveal space-y-14">
        <Voyage label="Anime" episodes={`${tr(ANIME_EQUIVALENT.episodes)}+ bölüm`} hours={animeHours} ratio={1} tone="muted" />
        <Voyage label="Burada" episodes={`${tr(SITE_STATS.episodes)} bölüm`} hours={SITE_STATS.runtimeHours} ratio={ratio} tone="gold" />
      </div>
    </section>
  )
}

/* ── Hasır Şapkalar ─────────────────────────────────────────────────────── */

const CREW: readonly { slug: string; role: string }[] = [
  { slug: 'luffy', role: 'Kaptan' },
  { slug: 'zoro', role: 'Kılıç ustası' },
  { slug: 'nami', role: 'Seyir subayı' },
  { slug: 'usopp', role: 'Nişancı' },
  { slug: 'sanji', role: 'Aşçı' },
  { slug: 'chopper', role: 'Doktor' },
  { slug: 'robin', role: 'Arkeolog' },
  { slug: 'franky', role: 'Gemi ustası' },
  { slug: 'brook', role: 'Müzisyen' },
  { slug: 'jinbe', role: 'Dümenci' },
]

export function CrewWall() {
  return (
    <section className="scene-dark relative z-10 overflow-hidden bg-ocean-deep py-20 sm:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-6 md:flex-row md:items-end md:justify-between">
        <h2 className="text-4xl font-extrabold text-pirate-text sm:text-6xl">
          On kişi, <span className="text-gold">tek hayal</span>
        </h2>
        <Link href="/characters" className="group inline-flex items-center gap-2 py-2 text-base font-bold text-gold">
          {SITE_STATS.characters} karakterin tamamı
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="crew-wall mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:px-6 lg:h-[34rem] lg:gap-0 lg:overflow-visible lg:px-[1.5vw] lg:pb-0 [&::-webkit-scrollbar]:hidden">
        {CREW.map(({ slug, role }) => {
          const c = getCharacterBySlug(slug)
          if (!c) return null
          const first = c.name.split(' ')
          const short = slug === 'jinbe' || first.length === 1 ? c.name : first[first.length - 1]
          return (
            <Link
              key={slug}
              href={`/characters/${slug}`}
              aria-label={`${c.name}, ${role}`}
              className="crew-panel group relative h-80 w-52 flex-none snap-start overflow-hidden rounded-2xl bg-ocean-elevated lg:h-full lg:w-auto lg:rounded-none"
            >
              <Image
                src={getCharacterImage(slug)}
                alt=""
                fill
                sizes="(min-width: 1024px) 320px, 208px"
                className="object-cover object-[50%_10%] transition-transform duration-1000 ease-expo-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/10 to-transparent" />
              <p className="crew-tag absolute inset-x-0 bottom-6 hidden text-center text-lg font-extrabold text-pirate-text lg:block">{short}</p>
              <div className="crew-info absolute inset-x-0 bottom-0 p-4 lg:pb-8 lg:pl-[14%] lg:pr-[12%]">
                <p className="text-xl font-extrabold leading-tight text-pirate-text lg:text-2xl">{c.name}</p>
                <p className="mt-1 text-sm text-pirate-text/85">{role}</p>
                {c.bounty && (
                  <p className="mt-2 text-sm font-bold text-gold">{formatBounty(parseBounty(c.bounty))} Berry</p>
                )}
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

/* ── Aranıyor ───────────────────────────────────────────────────────────── */

const WANTED: readonly { slug: string; tilt: string }[] = [
  { slug: 'roger', tilt: '-4deg' },
  { slug: 'whitebeard', tilt: '2.5deg' },
  { slug: 'kaido', tilt: '-1.5deg' },
  { slug: 'shanks', tilt: '3.5deg' },
  { slug: 'luffy', tilt: '-3deg' },
]

export function WantedWall() {
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="reveal max-w-2xl">
          <h2 className="text-4xl font-extrabold text-pirate-text sm:text-6xl">
            Denizlerin <span className="text-gold">en pahalı</span> kelleleri
          </h2>
          <p className="mt-5 max-w-lg text-base text-pirate-muted sm:text-lg">
            {SITE_STATS.bounties} korsanın ödülü ve sıralaması. Kendi afişini de basabilirsin.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-7 gap-y-1">
          <Link href="/bounties" className="group inline-flex items-center gap-2 py-2 text-base font-bold text-gold">
            Ödül sıralaması
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/wanted-poster" className="group inline-flex items-center gap-2 py-2 text-base font-bold text-pirate-text">
            Kendi afişini yap
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <div className="-mx-5 mt-10 flex snap-x gap-5 overflow-x-auto px-6 py-8 [scrollbar-width:none] sm:-mx-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
        {WANTED.map(({ slug, tilt }) => {
          const c = getCharacterBySlug(slug)
          if (!c?.bounty) return null
          return (
            <Link
              key={slug}
              href={`/characters/${slug}`}
              aria-label={`${c.name}, ödül ${tr(parseBounty(c.bounty))} Berry`}
              className="poster-tilt poster-paper relative w-52 flex-none snap-center rounded-sm p-3 lg:w-auto"
              style={{ '--tilt': tilt } as React.CSSProperties}
            >
              <span aria-hidden className="absolute left-1/2 top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-luffy shadow-md" />
              <p className="pb-1 pt-2 text-center text-3xl font-extrabold tracking-[0.12em]">WANTED</p>
              <div className="relative aspect-[4/4.4] overflow-hidden border-2 border-current/60">
                <Image src={getCharacterImage(slug)} alt="" fill sizes="220px" className="object-cover object-top sepia-[0.35]" />
              </div>
              <p className="mt-2 text-center text-xs font-bold tracking-wide">DEAD OR ALIVE</p>
              <p className="truncate text-center text-lg font-extrabold leading-tight">{c.name.split(' (')[0]}</p>
              <p className="mt-0.5 text-center text-base font-extrabold tabular-nums">{tr(parseBounty(c.bounty))}</p>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

/* ── Ansiklopedi ────────────────────────────────────────────────────────── */

type Tile = { href: string; title: string; text: string; images: string[]; className: string; big?: boolean }

const TILES: readonly Tile[] = [
  {
    href: '/characters', title: 'Karakterler', big: true,
    text: `${SITE_STATS.characters} karakterin hikâyesi, yetenekleri ve birbirleriyle bağları`,
    images: ['hancock', 'law', 'yamato'].map(getCharacterImage),
    className: 'col-span-2 row-span-2',
  },
  {
    href: '/world', title: 'Dünya Haritası', big: true,
    text: `${SITE_STATS.locations} lokasyon, tek harita`,
    images: ['skypiea', 'water-seven', 'wano'].map(getArcImage),
    className: 'col-span-2',
  },
  { href: '/devil-fruits', title: 'Şeytan Meyveleri', text: `${SITE_STATS.devilFruits} meyve`, images: [getCharacterImage('ace')], className: '' },
  { href: '/haki', title: 'Haki', text: 'Üç tür, tek irade', images: [getCharacterImage('rayleigh')], className: '' },
  { href: '/battles', title: 'Savaşlar', text: `${SITE_STATS.battles} efsane dövüş`, images: [getCharacterImage('akainu')], className: '' },
  { href: '/timeline', title: 'Zaman Çizelgesi', text: 'Kayıp yüzyıldan bugüne', images: [getCharacterImage('oden')], className: '' },
  { href: '/crews', title: 'Mürettebatlar', text: `${SITE_STATS.crews} bayrak`, images: [getCharacterImage('blackbeard')], className: '' },
  { href: '/techniques', title: 'Teknikler', text: 'Her yumruğun adı', images: [getCharacterImage('sanji')], className: '' },
]

export function WikiBento() {
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-5 pb-20 sm:px-6 sm:pb-28">
      <div className="reveal max-w-2xl">
        <h2 className="text-4xl font-extrabold text-pirate-text sm:text-6xl">
          Merak ettiğin <span className="text-gold">her şey</span>
        </h2>
        <p className="mt-5 max-w-lg text-base text-pirate-muted sm:text-lg">
          Bölüm arasında aklına takılanı burada bul. Spoiler kalkanı izlemediğin yerleri gizler.
        </p>
      </div>

      <div className="mt-10 grid auto-rows-[13rem] grid-cols-2 gap-3 sm:auto-rows-[15rem] sm:gap-4 lg:grid-cols-4">
        {TILES.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className={`scene-dark reveal group relative overflow-hidden rounded-3xl bg-ocean-elevated ${t.className}`}
          >
            <div aria-hidden className="absolute inset-0 flex">
              {t.images.map((src) => (
                <div
                  key={src}
                  className={`relative h-full flex-1 overflow-hidden ${t.images.length > 1 ? '-ml-[7%] first:-ml-[5%] last:-mr-[5%] [clip-path:polygon(16%_0,100%_0,84%_100%,0_100%)]' : ''}`}
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover object-[50%_12%] transition-transform duration-1000 ease-expo-out group-hover:scale-[1.07]"
                  />
                </div>
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
              <h3 className={`font-extrabold text-pirate-text ${t.big ? 'text-2xl sm:text-4xl' : 'text-lg sm:text-2xl'}`}>{t.title}</h3>
              <p className={`mt-1 text-pirate-text/80 ${t.big ? 'max-w-sm text-sm sm:text-base' : 'text-xs sm:text-sm'}`}>{t.text}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
