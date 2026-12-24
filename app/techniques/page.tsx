import type { Metadata } from 'next'
import HakiTechnique from '@/components/techniques/HakiTechnique'
import { HAKI_TECHNIQUES, TECHNIQUES } from '@/components/techniques/technique-data'
import TechniqueGrid from '@/components/techniques/TechniqueGrid'
import PageHero from '@/components/wiki/PageHero'
import { CHARACTERS } from '@/lib/constants/characters'

export const metadata: Metadata = {
  title: 'Teknikler ve Yetenekler',
  description: 'Karakterlerin dövüşte kullandığı Haki, Şeytan Meyvesi, kılıç ve özel savaş teknikleri.',
}

export default function TechniquesPage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Teknikler"
          subtitle="Her yumruğun bir adı var"
          description="Gear formlarından kılıç stillerine, karakterlerin dövüşte kullandığı bütün yetenekler."
          cast={['sanji', 'marco', 'fujitora', 'usopp', 'franky']}
          stats={[
            { value: TECHNIQUES.length + HAKI_TECHNIQUES.length, label: 'Teknik' },
            { value: CHARACTERS.length, label: 'Karakter' },
          ]}
        />

        <section aria-labelledby="shared-techniques">
          <h2 id="shared-techniques" className="mb-6 text-3xl font-extrabold text-pirate-text sm:text-4xl">Herkesin Peşinde Olduğu Güç</h2>
          <ul className="grid gap-4 lg:grid-cols-3 lg:gap-5">
            {HAKI_TECHNIQUES.map((t) => (
              <HakiTechnique key={t.id} technique={t} />
            ))}
          </ul>
        </section>

        <section aria-labelledby="signature-techniques" className="mt-16">
          <h2 id="signature-techniques" className="mb-6 text-3xl font-extrabold text-pirate-text sm:text-4xl">İmza Teknikler</h2>
          <TechniqueGrid techniques={TECHNIQUES} />
        </section>
      </div>
    </main>
  )
}
