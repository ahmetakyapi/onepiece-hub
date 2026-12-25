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
  /** Üzerine gelince `line`ın yerine yuvarlanan bilgi */
  more?: string
  className?: string
  sizes?: string
  priority?: boolean
}

/* Portre kartı: imlece doğru eğilir, alt satırı ikinci bilgiye döner. */
function PortraitCard({ slug, name, line, more, className, sizes = '(min-width: 1024px) 300px, 50vw', priority }: Props) {
  const src = getCharacterImage(slug)
  return (
    <Link href={`/characters/${slug}`} className={cn('card tilt', className)}>
      <span className="still block aspect-[4/5]">
        {src && <Image src={src} alt="" fill priority={priority} sizes={sizes} className="object-top" />}
      </span>
      <span className="card-body">
        <span className="block truncate text-base font-semibold leading-snug">{name}</span>
        {line && (
          <span className="swap mt-0.5 text-sm tabular-nums text-pirate-muted">
            <span>{line}</span>
            <span className="font-semibold text-gold" aria-hidden={!more}>{more ?? line}</span>
          </span>
        )}
      </span>
    </Link>
  )
}

export default memo(PortraitCard)
