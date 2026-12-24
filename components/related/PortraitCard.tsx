import { memo } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { getCharacterImage } from '@/lib/constants/images'
import { cn } from '@/lib/utils'

type Props = {
  slug: string
  name: string
  /** Adın altındaki tek satır: mürettebat, görev ya da ödül */
  line?: string
  className?: string
  sizes?: string
  priority?: boolean
}

/* Portre kartı: görsel kendi başına, yazı altında. Kutu, gölge, degrade yok. */
function PortraitCard({ slug, name, line, className, sizes = '(min-width: 1024px) 300px, 50vw', priority }: Props) {
  const src = getCharacterImage(slug)
  return (
    <Link href={`/characters/${slug}`} className={cn('block min-w-0', className)}>
      <span className="still block aspect-[4/5]">
        {src && <Image src={src} alt="" fill priority={priority} sizes={sizes} className="object-top" />}
      </span>
      <span className="mt-3 block text-base font-semibold leading-snug text-pirate-text">{name}</span>
      {line && <span className="mt-0.5 line-clamp-1 text-sm tabular-nums text-pirate-muted">{line}</span>}
    </Link>
  )
}

export default memo(PortraitCard)
