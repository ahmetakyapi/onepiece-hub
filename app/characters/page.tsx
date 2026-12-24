import PageHero from '@/components/wiki/PageHero'
import CharacterExplorer from '@/components/characters/CharacterExplorer'
import { CHARACTERS } from '@/lib/constants/characters'
import { SITE_STATS } from '@/lib/constants/stats'

const MARINES = CHARACTERS.filter((c) => c.crew === 'marine').length

export default function CharactersPage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Karakterler"
          subtitle="Dost, düşman, efsane"
          description="Hasır Şapkalardan İmparatorlara herkesin hikâyesi, ödülü, yetenekleri ve ilişkileri."
          cast={['luffy', 'hancock', 'shanks', 'law', 'yamato']}
          stats={[
            { value: SITE_STATS.characters, label: 'Karakter' },
            { value: SITE_STATS.techniques, label: 'Teknik' },
            { value: MARINES, label: 'Denizci' },
          ]}
        />
        <CharacterExplorer />
      </div>
    </main>
  )
}
