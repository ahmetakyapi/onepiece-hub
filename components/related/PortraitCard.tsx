import { memo } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { getCharacterImage } from '@/lib/constants/images'
import { cn } from '@/lib/utils'

/* Afiş kart: görsel başrolde, ad ve veri altta. Karakter listesi, mürettebat
   üyeleri ve öneriler aynı kartı kullanır. `scene-dark`: light temada da koyu.
   Üzerine gelince görsel yaklaşır ve lakap ortaya çıkar (yalnız transform +
   opaklık, Framer yok). */

type Props = {
  slug: string
  name: string
  /** Adın altındaki satır: mürettebat, görev */
  line?: string
  lineClass?: string
  /** Mono veri satırı: ödül, puan */
  meta?: string
  /** Üzerine gelince görünen satır */
  reveal?: string
  className?: string
  sizes?: string
  priority?: boolean
}

function PortraitCard({ slug, name, line, lineClass = 'text-pirate-muted', meta, reveal, className, sizes = '(min-width: 1024px) 300px, 50vw', priority }: Props) {
  const src = getCharacterImage(slug)
  return (
    <Link
      href={`/characters/${slug}`}
      className={cn(
        'scene-dark group relative block aspect-[3/4] overflow-hidden rounded-xl bg-ocean-elevated shadow-card outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold',
        className,
      )}
    >
      {src && (
        <Image
          src={src}
          alt=""
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
        />
      )}
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ocean-deep via-ocean-deep/75 to-transparent" />
      <span
        className={cn(
          'absolute inset-x-0 bottom-0 flex flex-col p-3 sm:p-4',
          reveal && 'transition-transform duration-500 ease-out motion-reduce:transition-none [@media(hover:hover)]:translate-y-7 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-focus-visible:translate-y-0',
        )}
      >
        <span className="text-base font-extrabold leading-tight text-pirate-text sm:text-lg sm:leading-tight">{name}</span>
        {line && <span className={cn('mt-0.5 line-clamp-1 text-xs font-semibold sm:text-sm', lineClass)}>{line}</span>}
        {meta && <span className="mt-1 whitespace-nowrap font-mono text-xs font-bold tabular-nums text-gold">{meta}</span>}
        {reveal && (
          <span className="mt-1.5 hidden h-[1.375rem] truncate text-sm text-pirate-text/90 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:hover)]:block">
            {reveal}
          </span>
        )}
      </span>
      <span aria-hidden className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-ink/10 transition-shadow duration-500 group-hover:ring-2 group-hover:ring-gold/70" />
    </Link>
  )
}

export default memo(PortraitCard)
