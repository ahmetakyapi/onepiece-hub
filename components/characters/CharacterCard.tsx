import { memo } from 'react'
import PortraitCard from '@/components/related/PortraitCard'
import { bountyLabel, tidy } from '@/components/related/format'
import { CREW_LABELS } from '@/lib/constants/characters'
import { CREW_COLORS } from '@/lib/constants/crew-styles'
import type { Character } from '@/types'

type Props = { character: Character; priority?: boolean }

function CharacterCard({ character, priority }: Props) {
  const tone = CREW_COLORS[character.crew] ?? CREW_COLORS.other
  return (
    <PortraitCard
      slug={character.slug}
      name={character.name}
      line={CREW_LABELS[character.crew]}
      lineClass={tone.text}
      meta={bountyLabel(character.bounty) || undefined}
      reveal={character.epithet ? tidy(character.epithet) : undefined}
      priority={priority}
      sizes="(min-width: 1024px) 296px, (min-width: 640px) 33vw, 50vw"
    />
  )
}

export default memo(CharacterCard)
