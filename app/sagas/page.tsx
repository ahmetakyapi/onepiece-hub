import type { Metadata } from 'next'
import { SAGAS } from '@/lib/constants/sagas'
import SagaShowcase from '@/components/sagas/SagaShowcase'
import PageHero from '@/components/wiki/PageHero'
import { SITE_STATS } from '@/lib/constants/stats'

export const metadata: Metadata = {
  title: 'Sagalar',
  description: `One Piece hikâyesinin ${SAGAS.length} sagası: her birinin arc'ları, dönüm noktaları ve ilk kez görünen karakterleri.`,
}

export default function SagasPage() {
  return (
    <main className="page">
        <PageHero emblem="book"
          title="Sagalar"
          meta={`${SAGAS.length} saga, ${SITE_STATS.arcs} arc`}
          description="Her saganın kendi dünyası, düşmanı ve havası var. Hangisinden başlayacağını seç."
        />
        <SagaShowcase />
    </main>
  )
}
