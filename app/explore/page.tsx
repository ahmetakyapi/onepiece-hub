import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import PageHero from '@/components/wiki/PageHero'
import { SITE_STATS } from '@/lib/constants/stats'
import RandomTrio from './RandomTrio'

export const metadata: Metadata = {
  title: 'Keşfet',
  description: 'One Piece dünyasına nereden dalacağını seç: karakterler, Şeytan Meyveleri, savaşlar, ödüller, harita ve quizler.',
}

/* Soruya göre gruplu: ziyaretçi sayfa adını değil merak ettiğini bilir */
const GROUPS = [
  {
    title: 'Kim Kimdir?',
    links: [
      { href: '/characters', title: 'Karakterler', text: `${SITE_STATS.characters} kişinin geçmişi ve güçleri` },
      { href: '/crews', title: 'Mürettebatlar', text: 'Bayraklar ve üyeleri' },
      { href: '/bounties', title: 'Ödüller', text: 'En çok aranandan aşağı' },
      { href: '/power', title: 'Güç Sıralaması', text: 'Zirvede kim var' },
    ],
  },
  {
    title: 'Güçler Nasıl İşliyor?',
    links: [
      { href: '/devil-fruits', title: 'Şeytan Meyveleri', text: `${SITE_STATS.devilFruits} meyve ve kullanıcıları` },
      { href: '/haki', title: 'Haki', text: 'Üç türü ve ustaları' },
      { href: '/techniques', title: 'Teknikler', text: 'Adı olan her saldırı' },
      { href: '/vs', title: 'Karşılaştır', text: 'İki karakteri yan yana koy' },
    ],
  },
  {
    title: 'Neler Oldu, Nerede?',
    links: [
      { href: '/sagas', title: 'Sagalar', text: 'On büyük bölüm, baştan sona' },
      { href: '/world', title: 'Dünya Haritası', text: `${SITE_STATS.locations} durak, tek harita` },
      { href: '/timeline', title: 'Zaman Çizelgesi', text: 'Kayıp yüzyıldan bugüne' },
      { href: '/battles', title: 'Savaşlar', text: 'Kim kazandı, neyi değiştirdi' },
    ],
  },
  {
    title: 'Biraz Oyun',
    links: [
      { href: '/quiz', title: 'Quiz', text: 'Arc arc bilgini sına' },
      { href: '/achievements', title: 'Başarımlar', text: 'İzledikçe açılan rozetler' },
      { href: '/power-ranking', title: 'Güç Analizi', text: 'Bir karakter, altı özellik' },
      { href: '/wanted-poster', title: 'Afişini Yap', text: 'Kendi ödül afişin' },
    ],
  },
] as const

export default function ExplorePage() {
  return (
    <main className="page">
      <PageHero title="Keşfet" description="Merak ettiğin şeyden başla." />
      <RandomTrio />
      <div className="mt-20 sm:mt-28">
        {GROUPS.map((g) => (
          <section key={g.title} className="grid gap-2 border-t border-ink/10 py-8 lg:grid-cols-[20rem_1fr] lg:gap-12 lg:py-10">
            <h2 className="text-2xl font-bold text-pirate-text lg:py-2">{g.title}</h2>
            <ul className="grid gap-x-12 sm:grid-cols-2">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="row-link group flex items-center justify-between gap-4 py-3">
                    <span>
                      <span className="block text-lg font-semibold">{l.title}</span>
                      <span className="block text-base text-pirate-muted">{l.text}</span>
                    </span>
                    <ArrowRight aria-hidden className="h-5 w-5 flex-shrink-0 text-pirate-dim transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  )
}
