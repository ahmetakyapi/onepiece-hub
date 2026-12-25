import TimelineBoard from '@/components/timeline/TimelineBoard'
import PageHero from '@/components/wiki/PageHero'

export default function TimelinePage() {
  return (
    <main className="page">
      <PageHero emblem="hourglass" title="Zaman Çizelgesi" description="Boş Yüzyıl'dan bugüne, her şeyin gerçek sırası." />
      <TimelineBoard />
    </main>
  )
}
