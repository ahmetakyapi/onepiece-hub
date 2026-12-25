import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { ROSTER } from '@/components/power/roster'
import Link from '@/components/ui/Link'
import PowerLeaderboard from '@/components/power/PowerLeaderboard'
import PageHero from '@/components/wiki/PageHero'

/* /power bütün kadronun sırası, /power-ranking tek karakterin özellikleri,
   /vs iki karakterin farkı. Başlıkları bilerek ayrı: aynı başlıkla iki sayfa
   SEO'da birbirini yiyordu. */
export const metadata: Metadata = {
  title: 'Güç Sıralaması: Kademe Listesi',
  description:
    'One Piece karakterlerinin kademeli güç sıralaması. İmparator, Komutan ve Süpernova seviyeleri; istediğin özelliğe göre sırala.',
}

export default function PowerPage() {
  return (
    <main className="page">
      <PageHero emblem="bars" title="Güç Sıralaması" meta={`${ROSTER.length} karakter`} description="En güçlüden başlayarak bütün kadro." />
      <PowerLeaderboard />
      <nav aria-label="İlgili sayfalar" className="mt-16 flex flex-wrap gap-x-10 sm:mt-24">
        <Link href="/power-ranking" className="more-link">Tek Karakteri İncele<ArrowRight aria-hidden /></Link>
        <Link href="/vs" className="more-link">İki Karakteri Karşılaştır<ArrowRight aria-hidden /></Link>
      </nav>
    </main>
  )
}
