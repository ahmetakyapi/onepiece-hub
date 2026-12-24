import BattleBoard from '@/components/battles/BattleBoard'
import PageHero from '@/components/wiki/PageHero'
import { BATTLES } from '@/lib/constants/battles'

export default function BattlesPage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Efsanevi Savaşlar"
          subtitle="Tarihi değiştiren dövüşler"
          description="Kim kazandı, kim neyi kaybetti, hangi an akılda kaldı. Bir afişe dokun, savaşın hikâyesi açılsın."
          cast={['kaido', 'luffy', 'rob-lucci', 'zoro', 'akainu']}
          stats={[
            { value: BATTLES.length, label: 'Savaş' },
            { value: new Set(BATTLES.map((b) => b.arcSlug)).size, label: 'Arc' },
          ]}
        />
        <BattleBoard />
      </div>
    </main>
  )
}
