import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import PowerLeaderboard from '@/components/power/PowerLeaderboard'
import PageHero from '@/components/wiki/PageHero'
import { getCharacterImage } from '@/lib/constants/images'

/* /power → kademeli sıralama · /power-ranking → radar grafikli özellik analizi.
   Başlıkları bilerek ayrı: aynı başlıkla iki sayfa SEO'da birbirini yiyordu. */
export const metadata: Metadata = {
  title: 'Güç Sıralaması: Kademe Listesi',
  description:
    'One Piece karakterlerinin kademeli güç sıralaması. İmparator, Komutan ve Süpernova seviyeleri; istediğin özelliğe göre sırala.',
}

const NEXT_STEPS = [
  { href: '/power-ranking', title: 'Radarla İncele', text: 'Altı özelliği tek grafikte gör, iki karakteri üst üste koy.', cast: 'garp' },
  { href: '/vs', title: 'İkisini Kapıştır', text: 'Seçtiğin iki karakter karşı karşıya, kazanan ortada.', cast: 'sabo' },
] as const

export default function PowerPage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Güç Sıralaması"
          subtitle="Zirvede kim var?"
          description="İmparatorlardan Süpernovalara karakterler kademe kademe. İstediğin özelliğe göre sırala."
          cast={['kaido', 'shanks', 'whitebeard', 'mihawk', 'akainu']}
        />
        <PowerLeaderboard />

        <div className="mt-16 grid gap-3 sm:grid-cols-2 sm:gap-5">
          {NEXT_STEPS.map((step) => (
            <Link key={step.href} href={step.href} className="scene-dark group relative block h-44 overflow-hidden rounded-xl bg-ocean-deep shadow-card sm:h-52">
              <span aria-hidden className="absolute inset-y-0 right-0 w-1/2 overflow-hidden [clip-path:polygon(26%_0,100%_0,100%_100%,0_100%)]">
                <Image src={getCharacterImage(step.cast)} alt="" fill sizes="300px" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]" />
              </span>
              <span className="relative flex h-full w-3/5 flex-col justify-end p-5 sm:p-7">
                <span className="flex items-center gap-2 text-xl font-extrabold text-pirate-text group-hover:text-gold sm:text-2xl">
                  {step.title}
                  <ArrowRight aria-hidden className="h-5 w-5 flex-shrink-0 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-1 text-sm text-pirate-text/85">{step.text}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
