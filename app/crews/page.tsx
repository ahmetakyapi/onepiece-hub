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
      <PageHero title="Mürettebatlar" description="Kim kiminle, hangi amaçla yola çıktı?" meta={`${SITE_STATS.crews} topluluk`} />
      <div className="space-y-20 sm:space-y-28">
        {GROUPS.map(({ title, crews }) => (
          <section key={title}>
            <h2 className="text-2xl font-bold text-pirate-text sm:text-[2rem] sm:leading-tight">{title}</h2>
            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-8 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4">
              {crews.map((crew) => <CrewCard key={crew.slug} crew={crew} />)}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
