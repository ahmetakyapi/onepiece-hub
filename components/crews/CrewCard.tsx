import { memo } from 'react'
import Link from '@/components/ui/Link'
import CrewCover from '@/components/crews/CrewCover'
import { CREW_STATUS } from '@/components/crews/crew-text'
import { cn } from '@/lib/utils'
import type { Crew } from '@/types'

/** `wide`: ikili satırdaki geniş kare, daha çok portre alır. */
function CrewCard({ crew, wide, className }: { crew: Crew; wide?: boolean; className?: string }) {
  const status = CREW_STATUS[crew.status]
  return (
    <Link
      href={`/crews/${crew.slug}`}
      className={cn(
        'scene-dark group relative block h-60 overflow-hidden rounded-xl bg-ocean-elevated shadow-card outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold sm:h-72 lg:h-[22rem]',
        className,
      )}
    >
      <CrewCover crew={crew} max={wide ? 5 : 3} />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/45 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 flex flex-col p-4 sm:p-6">
        <span className="text-xl font-extrabold leading-tight text-pirate-text transition-colors group-hover:text-gold sm:text-2xl sm:leading-tight">{crew.name}</span>
        <span className="mt-1 flex flex-wrap gap-x-4 text-sm text-pirate-text/90">
          {crew.captain && <span>Kaptan: {crew.captain}</span>}
          <span>{crew.notableMembers.length} üye</span>
          <span className={cn('font-bold', status.tone)}>{status.label}</span>
        </span>
      </span>
      <span aria-hidden className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-ink/10 transition-shadow duration-500 group-hover:ring-2 group-hover:ring-gold/70" />
    </Link>
  )
}

export default memo(CrewCard)
