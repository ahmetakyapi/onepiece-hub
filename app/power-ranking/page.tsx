import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import PageHero from '@/components/wiki/PageHero'
import PowerRankingClient from '@/components/power-ranking/PowerRankingClient'

/* Bkz. /power: orası bütün kadronun sırası, burası tek karakterin dökümü. */
export const metadata: Metadata = {
  title: 'Detaylı Güç Analizi',
  description:
    'One Piece karakterlerinin radar grafikli özellik dökümü: güç, hız, haki, meyve, zeka ve dayanıklılık.',
}

export default function PowerRankingPage() {
  return (
    <main className="page">
      <PageHero emblem="radar" title="Güç Analizi" description="Bir karakterin altı özelliği, tek grafikte." />
      <PowerRankingClient />
      <nav aria-label="İlgili sayfalar" className="mt-16 flex flex-wrap gap-x-10 sm:mt-24">
        <Link href="/power" className="more-link">Bütün Sıralama<ArrowRight aria-hidden /></Link>
        <Link href="/vs" className="more-link">İki Karakteri Karşılaştır<ArrowRight aria-hidden /></Link>
      </nav>
    </main>
  )
}
