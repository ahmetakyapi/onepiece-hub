'use client'

import Image from 'next/image'
import { memo, useState } from 'react'
import { Play } from 'lucide-react'
import Link from '@/components/ui/Link'
import { getArcImage, getArcThumb } from '@/lib/constants/images'
import { getSagaName } from '@/lib/constants/sagas'
import { useViewTransition } from '@/hooks/useViewTransition'
import { useSpoilerGate } from '@/hooks/useSpoilerGate'
import { cn } from '@/lib/utils'
import type { Arc } from '@/types'

type Props = {
  arc: Arc
  /** Bu arc'tan izlenen bölüm sayısı */
  watched?: number
  className?: string
  /** İki ya da dört sütuna yayılan kart: tam kapak, geniş oran */
  wide?: boolean
}

/* Kapak, altında ad ve tek satır durum; üzerine gelince oynat simgesi gelir.
   İzleme başladıysa kapağın alt kenarında altın çizgi. */
function ArcCard({ arc, watched = 0, className, wide }: Props) {
  const navigate = useViewTransition()
  const { isSpoiler } = useSpoilerGate()
  const [revealed, setRevealed] = useState(false)
  const blocked = isSpoiler(arc.slug) && !revealed

  return (
    <Link
      href={`/arcs/${arc.slug}`}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        if (blocked) { setRevealed(true); return }
        navigate(`/arcs/${arc.slug}`)
      }}
      aria-label={blocked ? `Spoiler: ${getSagaName(arc.saga)} sagasından gizli arc. Göstermek için tıkla.` : undefined}
      className={cn('card group flex flex-col', className)}
    >
      <span className={cn('still block grow', wide ? 'aspect-[2/1]' : 'aspect-[16/10]')} style={{ viewTransitionName: `arc-image-${arc.slug}` }}>
        <Image
          src={wide ? getArcImage(arc.slug) : getArcThumb(arc.slug)}
          alt=""
          fill
          sizes={wide ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 24vw, 45vw'}
          className={blocked ? 'scale-125 blur-2xl' : 'object-[50%_25%]'}
        />
        {!blocked && (
          <span aria-hidden className="absolute bottom-3 right-3 flex h-11 w-11 scale-50 items-center justify-center rounded-full bg-[rgb(244_163_0)] text-[rgb(8_13_21)] opacity-0 transition-[opacity,transform] duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
            <Play className="h-4 w-4 fill-current" />
          </span>
        )}
        {watched > 0 && !blocked && (
          <span className="absolute inset-x-0 bottom-0 h-1 bg-black/50">
            <span className="block h-full bg-sun" style={{ width: `${Math.min(100, (watched / arc.episodeCount) * 100)}%` }} />
          </span>
        )}
      </span>
      <span className="card-body">
        <span className="block text-base font-semibold leading-snug sm:text-lg">{blocked ? 'Spoiler' : arc.name}</span>
        <span className="mt-0.5 block text-sm tabular-nums text-pirate-muted">
          {blocked ? 'Göstermek için dokun' : watched > 0 ? `${watched}/${arc.episodeCount} izlendi` : `${arc.episodeCount} bölüm`}
        </span>
      </span>
    </Link>
  )
}

export default memo(ArcCard)
