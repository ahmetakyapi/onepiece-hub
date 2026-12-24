'use client'

import Image from 'next/image'
import { memo, useState } from 'react'
import Link from '@/components/ui/Link'
import { getArcThumb } from '@/lib/constants/images'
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
}

/* Kapak, altında ad ve tek satır durum. İzleme başladıysa kapağın alt
   kenarında ince altın çizgi. */
function ArcCard({ arc, watched = 0, className }: Props) {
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
      className={cn('block min-w-0', className)}
    >
      <span className="still block aspect-[16/10]" style={{ viewTransitionName: `arc-image-${arc.slug}` }}>
        <Image
          src={getArcThumb(arc.slug)}
          alt=""
          fill
          sizes="(min-width: 1024px) 24vw, 45vw"
          className={blocked ? 'scale-125 blur-2xl' : undefined}
        />
        {watched > 0 && !blocked && (
          <span className="absolute inset-x-0 bottom-0 h-1 bg-black/50">
            <span className="block h-full bg-gold" style={{ width: `${Math.min(100, (watched / arc.episodeCount) * 100)}%` }} />
          </span>
        )}
      </span>
      <span className="mt-3 block text-base font-semibold leading-snug text-pirate-text">{blocked ? 'Spoiler' : arc.name}</span>
      <span className="mt-0.5 block text-sm tabular-nums text-pirate-muted">
        {blocked ? 'Göstermek için dokun' : watched > 0 ? `${watched}/${arc.episodeCount} izlendi` : `${arc.episodeCount} bölüm`}
      </span>
    </Link>
  )
}

export default memo(ArcCard)
