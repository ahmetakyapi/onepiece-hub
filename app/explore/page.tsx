import type { Metadata } from 'next'
import LinkCard from '@/components/related/LinkCard'
import Section from '@/components/related/Section'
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
      <PageHero emblem="spyglass" title="Keşfet" description="Merak ettiğin şeyden başla." />
      <RandomTrio />
      {GROUPS.map((g) => (
        <Section key={g.title} title={g.title}>
          <ul className="fx-grow fx-row grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {g.links.map((l) => <li key={l.href}><LinkCard {...l} /></li>)}
          </ul>
        </Section>
      ))}
    </main>
  )
}
