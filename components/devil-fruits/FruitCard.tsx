import Image from 'next/image'
import Link from '@/components/ui/Link'
import FruitArt from '@/components/devil-fruits/FruitArt'
import { shortUser, splitFruitName } from '@/components/devil-fruits/fruit-text'
import { resolveCharacterSlug } from '@/components/related/format'
import { getCharacterImage } from '@/lib/constants/images'
import type { DevilFruitEntry } from '@/types'

/** Meyve kartı: çizim döner, ortasından açılıp onu yiyenin yüzünü gösterir. */
export default function FruitCard({ fruit }: { fruit: DevilFruitEntry }) {
  const { title, model } = splitFruitName(fruit.name)
  const portrait = getCharacterImage(resolveCharacterSlug(fruit.user, fruit.userSlug))
  return (
    <Link href={`/devil-fruits/${fruit.slug}`} className="card fruit h-full">
      <span className="still block aspect-square">
        <FruitArt type={fruit.type} seed={fruit.slug} />
        {portrait && <Image src={portrait} alt="" fill sizes="(min-width: 1024px) 220px, 45vw" className="eater object-top" />}
      </span>
      <span className="card-body">
        <span className="block text-base font-semibold leading-snug">{title}</span>
        <span className="line-clamp-1 text-sm text-pirate-muted">{model && `${model}, `}{shortUser(fruit.user)}</span>
      </span>
    </Link>
  )
}
