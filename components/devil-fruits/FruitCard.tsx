import { memo } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import FruitArt from '@/components/devil-fruits/FruitArt'
import { shortUser, splitFruitName } from '@/components/devil-fruits/fruit-text'
import { resolveCharacterSlug } from '@/components/related/format'
import { DEVIL_FRUIT_TYPE_INFO } from '@/lib/constants/devil-fruits'
import { getCharacterImage } from '@/lib/constants/images'
import type { DevilFruitEntry } from '@/types'

/** Meyve kartı: kullanıcısının portresi, portre yoksa meyvenin çizimi. */
function FruitCard({ fruit, priority }: { fruit: DevilFruitEntry; priority?: boolean }) {
  const info = DEVIL_FRUIT_TYPE_INFO[fruit.type]
  const portrait = getCharacterImage(resolveCharacterSlug(fruit.user, fruit.userSlug))
  const { title, model } = splitFruitName(fruit.name)

  return (
    <Link
      href={`/devil-fruits/${fruit.slug}`}
      className="scene-dark group relative block aspect-[3/4] overflow-hidden rounded-xl bg-ocean-elevated shadow-card outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
    >
      <span className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none">
        {portrait
          ? <Image src={portrait} alt="" fill priority={priority} sizes="(min-width: 1024px) 296px, (min-width: 640px) 33vw, 50vw" className="object-cover object-top" />
          : <FruitArt type={fruit.type} seed={fruit.slug} />}
      </span>
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ocean-deep via-ocean-deep/80 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 flex flex-col p-3 sm:p-4">
        <span className={`text-xs font-bold sm:text-sm ${info.color}`}>{info.label}</span>
        <span className="mt-0.5 text-base font-extrabold leading-tight text-pirate-text sm:text-lg sm:leading-tight">{title}</span>
        {model && <span className="line-clamp-1 text-xs text-pirate-text/85 sm:text-sm">{model}</span>}
        <span className="mt-1.5 line-clamp-1 text-xs text-pirate-text/85 sm:text-sm">{shortUser(fruit.user)}</span>
      </span>
      <span aria-hidden className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-ink/10 transition-shadow duration-500 group-hover:ring-2 group-hover:ring-gold/70" />
    </Link>
  )
}

export default memo(FruitCard)
