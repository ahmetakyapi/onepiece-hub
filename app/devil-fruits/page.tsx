import PageHero from '@/components/wiki/PageHero'
import FruitExplorer from '@/components/devil-fruits/FruitExplorer'
import { DEVIL_FRUIT_TYPE_INFO, DEVIL_FRUITS } from '@/lib/constants/devil-fruits'
import { SITE_STATS } from '@/lib/constants/stats'

export default function DevilFruitsPage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Şeytan Meyveleri"
          subtitle="Yiyen yüzemez"
          description="Her meyve bir güç verir, karşılığında denizi alır. Paramecia, Zoan ve Logia, kullanıcıları ve uyanışlarıyla."
          cast={['ace', 'enel', 'crocodile', 'robin', 'akainu']}
          stats={[
            { value: SITE_STATS.devilFruits, label: 'Meyve' },
            { value: Object.keys(DEVIL_FRUIT_TYPE_INFO).length, label: 'Tür' },
            { value: DEVIL_FRUITS.filter((f) => f.awakening).length, label: 'Bilinen uyanış' },
          ]}
        />
        <FruitExplorer />
      </div>
    </main>
  )
}
