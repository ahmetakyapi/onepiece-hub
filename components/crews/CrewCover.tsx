import Image from 'next/image'
import { getCharacterImage } from '@/lib/constants/images'
import { resolveCharacterSlug } from '@/components/related/format'
import { cn } from '@/lib/utils'
import type { Crew } from '@/types'

/** Portresi olan üyelerin slug'ları, kaptan önde. */
export function crewPortraits(crew: Crew): string[] {
  const slugs = crew.notableMembers.map((m) => resolveCharacterSlug(m.name, m.slug)).filter(Boolean)
  const captain = crew.captainSlug ?? ''
  return [...new Set(slugs.includes(captain) ? [captain, ...slugs] : slugs)]
}

/** Mürettebat kapağı: üyelerin portrelerinden eğik kesilmiş manga kareleri. */
export default function CrewCover({ crew, max }: { crew: Crew; max: number }) {
  const slugs = crewPortraits(crew).slice(0, max)
  return (
    <span aria-hidden className="absolute inset-0 flex justify-center transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none">
      {slugs.map((slug, i) => (
        <span
          key={slug}
          className={cn(
            'relative h-full flex-1 overflow-hidden',
            slugs.length > 1 && '-ml-[5%] [clip-path:polygon(16%_0,100%_0,84%_100%,0_100%)] first:-ml-[6%] last:-mr-[6%]',
            i > 3 && 'hidden lg:block',
          )}
        >
          <Image src={getCharacterImage(slug)} alt="" fill sizes="(min-width: 1024px) 220px, 34vw" className="object-cover object-top" />
        </span>
      ))}
    </span>
  )
}
