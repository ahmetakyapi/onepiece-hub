import Image from 'next/image'
import Link from '@/components/ui/Link'
import FruitArt from '@/components/devil-fruits/FruitArt'
import { shortUser, splitFruitName } from '@/components/devil-fruits/fruit-text'
import { resolveCharacterSlug } from '@/components/related/format'
import { getCharacterThumb } from '@/lib/constants/images'
import type { DevilFruitEntry } from '@/types'

/** Meyve satırı: kullanıcısının portresi (yoksa meyvenin çizimi), ad, kullanıcı. */
export default function FruitRow({ fruit }: { fruit: DevilFruitEntry }) {
  const { title, model } = splitFruitName(fruit.name)
  const portrait = getCharacterThumb(resolveCharacterSlug(fruit.user, fruit.userSlug))
  return (
    <li className="border-t border-ink/10">
      <Link href={`/devil-fruits/${fruit.slug}`} className="row-link flex items-center gap-4 py-3.5">
        <span className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full bg-ocean-elevated">
          {portrait
            ? <Image src={portrait} alt="" fill sizes="48px" className="object-cover object-top" />
            : <FruitArt type={fruit.type} seed={fruit.slug} />}
        </span>
        <span className="min-w-0">
          <span className="block text-base font-semibold leading-snug">{title}</span>
          <span className="line-clamp-1 text-sm text-pirate-muted">{model && `${model}, `}{shortUser(fruit.user)}</span>
        </span>
      </Link>
    </li>
  )
}
