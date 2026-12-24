import type { Metadata } from 'next'
import PageHero from '@/components/wiki/PageHero'
import PowerRankingClient from '@/components/power-ranking/PowerRankingClient'
import { ROSTER, STAT_KEYS } from '@/components/power/roster'

/* Bkz. /power — bu sayfa radar grafikli özellik dökümü, o kademe listesi. */
export const metadata: Metadata = {
  title: 'Detaylı Güç Analizi',
  description:
    'One Piece karakterlerinin radar grafikli özellik dökümü: güç, hız, haki, meyve, zeka ve dayanıklılık karşılaştırması.',
}

export default function PowerRankingPage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Güç Analizi"
          subtitle="Kim nerede üstün?"
          description="Bir karakter seç, altı özelliğini radarda gör. Rakip ekleyince ikisi aynı grafikte buluşur."
          cast={['garp', 'rayleigh', 'bigmom', 'aokiji', 'sabo']}
          stats={[
            { value: ROSTER.length, label: 'Karakter' },
            { value: STAT_KEYS.length, label: 'Özellik' },
          ]}
        />
        <PowerRankingClient />
      </div>
    </main>
  )
}
