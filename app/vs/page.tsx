import type { Metadata } from 'next'
import VersusClient from '@/components/vs/VersusClient'
import PageHero from '@/components/wiki/PageHero'

export const metadata: Metadata = {
  title: 'Karşılaştır: Kim Daha Güçlü?',
  description: 'İki One Piece karakterini karşı karşıya getir. Güç, hız, haki, ödül ve daha fazlası yan yana.',
}

export default function VsPage() {
  return (
    <main className="page">
      <PageHero emblem="scales" title="Kim Daha Güçlü?" description="İki karakter seç, sonucu gör." />
      <VersusClient />
    </main>
  )
}
