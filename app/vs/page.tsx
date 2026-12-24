import type { Metadata } from 'next'
import VersusClient from '@/components/vs/VersusClient'
import PageHero from '@/components/wiki/PageHero'

export const metadata: Metadata = {
  title: 'Karşılaştır: Kim Daha Güçlü?',
  description: 'İki One Piece karakterini karşı karşıya getir. Güç, hız, haki, ödül ve daha fazlası yan yana.',
}

export default function VsPage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Kim Daha Güçlü?"
          subtitle="İki isim, tek ring"
          description="İki karakter seç; güçleri, hızları ve ödülleri karşı karşıya gelsin."
          cast={['shanks', 'mihawk', 'law', 'doflamingo']}
        />
        <VersusClient />
      </div>
    </main>
  )
}
