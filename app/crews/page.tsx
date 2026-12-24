import PageHero from '@/components/wiki/PageHero'
import CrewExplorer from '@/components/crews/CrewExplorer'
import { CREWS } from '@/lib/constants/crews'
import { SITE_STATS } from '@/lib/constants/stats'

export default function CrewsPage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Mürettebatlar"
          subtitle="Bir bayrak, bir aile"
          description="Korsan mürettebatları, Deniz Kuvvetleri ve devrimciler: kaptanları, üyeleri ve amaçları."
          cast={['jinbe', 'franky', 'roger', 'kid', 'dragon']}
          stats={[
            { value: SITE_STATS.crews, label: 'Topluluk' },
            { value: CREWS.reduce((sum, c) => sum + c.notableMembers.length, 0), label: 'Öne çıkan üye' },
          ]}
        />
        <CrewExplorer />
      </div>
    </main>
  )
}
