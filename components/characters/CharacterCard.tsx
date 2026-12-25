import { memo } from 'react'
import PortraitCard from '@/components/related/PortraitCard'
import { bountyLabel } from '@/components/related/format'
import { CREW_LABELS } from '@/lib/constants/characters'
import type { Character } from '@/types'

type Props = { character: Character; priority?: boolean }

function CharacterCard({ character, priority }: Props) {
  return (
    <PortraitCard
      slug={character.slug}
      name={character.name}
      line={CREW_LABELS[character.crew]}
      more={bountyLabel(character.bounty) ? `${bountyLabel(character.bounty)} Berry` : character.epithet}
      className="h-full"
      priority={priority}
      sizes="(min-width: 1024px) 304px, (min-width: 640px) 33vw, 50vw"
    />
  )
}

export default memo(CharacterCard)
