import type { Metadata } from 'next'
import { TECHNIQUES } from '@/components/techniques/technique-data'
import TechniqueList from '@/components/techniques/TechniqueList'
import PageHero from '@/components/wiki/PageHero'

export const metadata: Metadata = {
  title: 'Teknikler ve Yetenekler',
  description: 'Karakterlerin dövüşte kullandığı Haki, Şeytan Meyvesi, kılıç ve özel savaş teknikleri.',
}

export default function TechniquesPage() {
  return (
    <main className="page">
      <PageHero emblem="slash" title="Teknikler" meta={`${TECHNIQUES.length} teknik`} description="Gear formlarından kılıç stillerine, kim neyi kullanıyor." />
      <TechniqueList techniques={TECHNIQUES} />
    </main>
  )
}
