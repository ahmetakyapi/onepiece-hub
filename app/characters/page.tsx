import PageHero from '@/components/wiki/PageHero'
import CharacterExplorer from '@/components/characters/CharacterExplorer'
import { SITE_STATS } from '@/lib/constants/stats'

export default function CharactersPage() {
  return (
    <main className="page">
      <PageHero emblem="hat" title="Karakterler" description="Herkesin hikâyesi, gücü ve bağları." meta={`${SITE_STATS.characters} karakter`} />
      <CharacterExplorer />
    </main>
  )
}
