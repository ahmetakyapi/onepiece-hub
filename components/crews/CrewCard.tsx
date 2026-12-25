import { memo } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { crewPortrait, shortMember } from '@/components/crews/crew-text'
import type { Crew } from '@/types'

/* Kaptanın portresi, altında mürettebatın adı; alt satır kadroya döner. */
function CrewCard({ crew }: { crew: Crew }) {
  return (
    <Link href={`/crews/${crew.slug}`} className="card tilt h-full">
      <span className="still block aspect-[4/5]">
        <Image src={crewPortrait(crew)} alt="" fill sizes="(min-width: 1024px) 304px, 50vw" className="object-top" />
      </span>
      <span className="card-body">
        <span className="block text-base font-semibold leading-snug sm:text-lg">{crew.name}</span>
        <span className="swap mt-0.5 text-sm text-pirate-muted">
          <span>{crew.captain ? shortMember(crew.captain) : `${crew.notableMembers.length} öne çıkan üye`}</span>
          <span className="font-semibold text-gold">{crew.notableMembers.length} öne çıkan üye</span>
        </span>
      </span>
    </Link>
  )
}

export default memo(CrewCard)
