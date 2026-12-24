import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import PageHero from '@/components/wiki/PageHero'
import { BATTLES } from '@/lib/constants/battles'
import { getArcImage, getCharacterImage } from '@/lib/constants/images'
import { SITE_STATS } from '@/lib/constants/stats'
import RandomTrio from './RandomTrio'

export const metadata: Metadata = {
  title: 'Keşfet',
  description: 'One Piece dünyasına nereden dalacağını seç: karakterler, Şeytan Meyveleri, savaşlar, ödüller, harita ve quizler.',
}

const DOORS = [
  { href: '/characters', title: 'Karakterler', text: `${SITE_STATS.characters} profil, geçmişleri ve teknikleriyle`, image: getCharacterImage('luffy') },
  { href: '/devil-fruits', title: 'Şeytan Meyveleri', text: `${SITE_STATS.devilFruits} meyve ve kullanıcıları`, image: getCharacterImage('enel') },
  { href: '/bounties', title: 'Ödül Sıralaması', text: `${SITE_STATS.bounties} aranan korsan`, image: getCharacterImage('roger') },
  { href: '/battles', title: 'Savaşlar', text: `Seriyi değiştiren ${SITE_STATS.battles} dövüş`, image: getArcImage('marineford') },
  { href: '/world', title: 'Dünya Haritası', text: `${SITE_STATS.locations} ada ve şehir`, image: getArcImage('reverse-mountain') },
  { href: '/haki', title: 'Haki', text: 'Üç tür ve ustaları', image: getCharacterImage('rayleigh') },
  { href: '/timeline', title: 'Zaman Çizelgesi', text: 'Boş Yüzyıl\'dan bugüne', image: getCharacterImage('nico-olvia') },
  { href: '/quiz', title: 'Quiz', text: `${SITE_STATS.quizQuestions} soruda kendini sına`, image: getCharacterImage('robin') },
] as const

const DUELS = ['luffy-vs-kaido', 'zoro-vs-mihawk', 'ace-vs-blackbeard'].flatMap(
  (slug) => BATTLES.find((b) => b.slug === slug) ?? [],
)

export default function ExplorePage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Keşfet"
          subtitle="Rotanı seç"
          description="İzlemeye ara verdiğinde de bu dünyada gezilecek çok yer var. Bir kapı seç, gerisi kendiliğinden gelir."
          cast={['nami', 'sabo', 'perona', 'hancock', 'carrot']}
        />

        <section aria-label="Bölümler">
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {DOORS.map((d) => (
              <li key={d.href} className="reveal">
                <Link
                  href={d.href}
                  className="scene-dark group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-ocean-deep shadow-card sm:aspect-[5/6]"
                >
                  <Image
                    src={d.image}
                    alt=""
                    fill
                    className="object-cover object-[50%_10%] transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
                    sizes="(min-width: 1024px) 20rem, 50vw"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ocean-deep from-10% via-ocean-deep/45 via-45% to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <span className="block text-lg font-extrabold leading-tight tracking-tight text-pirate-text transition-colors group-hover:text-gold sm:text-2xl">
                      {d.title}
                    </span>
                    <span className="mt-1 block text-sm text-pirate-text/80">{d.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <RandomTrio />

        <section className="mt-16 sm:mt-24" aria-labelledby="duels-title">
          <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
            <h2 id="duels-title" className="text-2xl font-extrabold text-pirate-text sm:text-4xl">Unutulmayan Üç Düello</h2>
            <Link
              href="/battles"
              className="inline-flex min-h-11 flex-shrink-0 items-center gap-2 text-sm font-semibold text-pirate-text underline decoration-gold decoration-2 underline-offset-4 hover:text-gold"
            >
              Tüm Savaşlar
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ul className="grid gap-4 md:grid-cols-3">
            {DUELS.map((b) => {
              const left = b.participantSlugs?.side1[0]
              const right = b.participantSlugs?.side2[0]
              return (
                <li key={b.slug} className="reveal">
                  <Link href="/battles" className="group flex h-full flex-col">
                    <span className="scene-dark relative block aspect-[4/3] overflow-hidden rounded-2xl bg-gold shadow-card">
                      {left && (
                        <span className="absolute inset-0 overflow-hidden [clip-path:polygon(0_0,59%_0,40%_100%,0_100%)]">
                          <Image src={getCharacterImage(left)} alt="" width={420} height={560} className="h-full w-[62%] object-cover object-[50%_8%] transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none" />
                        </span>
                      )}
                      {right && (
                        <span className="absolute inset-0 flex justify-end overflow-hidden [clip-path:polygon(60%_0,100%_0,100%_100%,41%_100%)]">
                          <Image src={getCharacterImage(right)} alt="" width={420} height={560} className="h-full w-[62%] object-cover object-[50%_8%] transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none" />
                        </span>
                      )}
                    </span>
                    <span className="mt-4 block text-xl font-extrabold tracking-tight text-pirate-text transition-colors group-hover:text-gold">
                      {b.name.replace(' (Final)', '')}
                    </span>
                    <span className="mt-1.5 block text-sm text-pirate-muted">{b.significance}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </main>
  )
}
