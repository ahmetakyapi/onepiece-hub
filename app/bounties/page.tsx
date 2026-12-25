import { RANKED } from '@/components/bounties/bounty-data'
import BountyBoard from '@/components/bounties/BountyBoard'
import PageHero from '@/components/wiki/PageHero'

export default function BountiesPage() {
  return (
    <main className="page">
      <PageHero emblem="poster" title="Aranıyor" meta={`${RANKED.length} korsan`} description="Korsanların başına konan Berry, en yüksekten en düşüğe." />
      <BountyBoard />
    </main>
  )
}
