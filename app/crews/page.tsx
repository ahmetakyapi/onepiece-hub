import GroupHead from '@/components/related/GroupHead'
import PageHero from '@/components/wiki/PageHero'
import CrewCard from '@/components/crews/CrewCard'
import { CREWS } from '@/lib/constants/crews'
import { SITE_STATS } from '@/lib/constants/stats'

const GROUPS = [
  { title: 'Korsanlar', crews: CREWS.filter((c) => c.type === 'pirate') },
  { title: 'Hükümet ve Devrimciler', crews: CREWS.filter((c) => c.type !== 'pirate') },
]

export default function CrewsPage() {
  return (
    <main className="page">
      <PageHero emblem="flag" title="Mürettebatlar" description="Kim kiminle, hangi amaçla yola çıktı?" meta={`${SITE_STATS.crews} topluluk`} />
      <div className="space-y-16 sm:space-y-24">
        {GROUPS.map(({ title, crews }) => (
          <section key={title}>
            <GroupHead title={title} note={`${crews.length} mürettebat`} />
            <div className="fx-flip fx-row mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4">
              {crews.map((crew) => <div key={crew.slug}><CrewCard crew={crew} /></div>)}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
