import BattleBoard from '@/components/battles/BattleBoard'
import PageHero from '@/components/wiki/PageHero'

export default function BattlesPage() {
  return (
    <main className="page">
      <PageHero emblem="swords" title="Savaşlar" description="Kim kazandı, neyi değiştirdi. Hikâyedeki sırasıyla." />
      <BattleBoard />
    </main>
  )
}
