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
    <main className="min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Sagalar"
          subtitle="On perdelik bir destan"
          description="Her saganın kendi dünyası, düşmanı ve havası var. Hangisinden başlayacağını seç."
          arcs={['arlong-park', 'enies-lobby', 'thriller-bark', 'marineford', 'dressrosa']}
          stats={[
            { value: SITE_STATS.sagas, label: 'Saga' },
            { value: SITE_STATS.arcs, label: 'Arc' },
            { value: SITE_STATS.episodes, label: 'Bölüm' },
          ]}
        />
        <SagaShowcase />
      </div>
    </main>
  )
}
