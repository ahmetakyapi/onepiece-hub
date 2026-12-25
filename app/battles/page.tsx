import { BATTLES } from '@/lib/constants/battles'
import BattleBoard from '@/components/battles/BattleBoard'
import PageHero from '@/components/wiki/PageHero'

export default function BattlesPage() {
  return (
    <main className="page">
      <PageHero emblem="swords" title="Savaşlar" meta={`${BATTLES.length} savaş`} description="Kim kazandı, neyi değiştirdi. Hikâyedeki sırasıyla." />
      <BattleBoard />
    </main>
  )
}
