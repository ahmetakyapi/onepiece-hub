import { memo } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { crewPortrait, shortMember } from '@/components/crews/crew-text'
import type { Crew } from '@/types'

/* Kaptanın portresi, altında mürettebatın adı. */
function CrewCard({ crew }: { crew: Crew }) {
  return (
    <Link href={`/crews/${crew.slug}`} className="block min-w-0">
      <span className="still block aspect-[4/5]">
        <Image src={crewPortrait(crew)} alt="" fill sizes="(min-width: 1024px) 304px, 50vw" className="object-top" />
      </span>
      <span className="mt-3 block text-base font-semibold leading-snug text-pirate-text">{crew.name}</span>
      <span className="mt-0.5 line-clamp-1 text-sm text-pirate-muted">{crew.captain ? shortMember(crew.captain) : `${crew.notableMembers.length} öne çıkan üye`}</span>
    </Link>
  )
}

export default memo(CrewCard)
