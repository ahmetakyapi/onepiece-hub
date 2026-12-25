import PortraitCard from '@/components/related/PortraitCard'
import Section from '@/components/related/Section'
import type { Character } from '@/types'

type Props = { characters: Character[]; title?: string }

/** Altılı öneri: telefonda 2×3, tablette 3×2, geniş ekranda tek sıra. */
export default function RelatedCharacters({ characters, title = 'İlgili Karakterler' }: Props) {
  if (characters.length === 0) return null
  return (
    <Section title={title}>
      <div className="fx-deal fx-row grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
        {characters.map((char) => (
          <div key={char.slug}><PortraitCard slug={char.slug} name={char.name} line={char.epithet} sizes="(min-width: 1024px) 200px, (min-width: 640px) 33vw, 50vw" /></div>
        ))}
      </div>
    </Section>
  )
}
