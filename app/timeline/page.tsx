import TimelineBoard from '@/components/timeline/TimelineBoard'
import { ERAS, TIMELINE } from '@/components/timeline/timeline-data'
import PageHero from '@/components/wiki/PageHero'

export default function TimelinePage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Zaman Çizelgesi"
          subtitle="Kayıp yüzyıldan bugüne"
          description="Boş Yüzyıl, Roger'ın yolculuğu, Ohara, Marineford. Her şeyin gerçek sırası."
          cast={['oden', 'whitebeard', 'nico-olvia', 'sabo', 'robin']}
          stats={[
            { value: 900, label: 'Yıllık tarih' },
            { value: TIMELINE.length, label: 'Olay' },
            { value: ERAS.length, label: 'Dönem' },
          ]}
        />
        <TimelineBoard />
      </div>
    </main>
  )
}
