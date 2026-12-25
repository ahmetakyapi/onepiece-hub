import PageHero from '@/components/wiki/PageHero'
import FruitExplorer from '@/components/devil-fruits/FruitExplorer'
import { SITE_STATS } from '@/lib/constants/stats'

export default function DevilFruitsPage() {
  return (
    <main className="page">
      <PageHero emblem="fruit" title="Şeytan Meyveleri" description="Her meyve bir güç verir, karşılığında denizi alır." meta={`${SITE_STATS.devilFruits} meyve`} />
      <FruitExplorer />
    </main>
  )
}
