'use client'

import Image from 'next/image'
import { memo, useState } from 'react'
import { EyeOff } from 'lucide-react'
import Link from '@/components/ui/Link'
import { getArcImage } from '@/lib/constants/images'
import { getSagaName } from '@/lib/constants/sagas'
import { useViewTransition } from '@/hooks/useViewTransition'
import { useSpoilerGate } from '@/hooks/useSpoilerGate'
import type { Arc } from '@/types'

type Props = {
  arc: Arc
  /** Bu arc'tan izlenen bölüm sayısı; alt kenardaki çizgiyi doldurur */
  watched?: number
  className?: string
}

/* Afiş kart: kapak bütün kartı doldurur, metin üstünde durur. Görsel sahnesi
   iki temada da koyu. Hareket yalnız CSS transform. */
function ArcCard({ arc, watched = 0, className = '' }: Props) {
  const navigate = useViewTransition()
  const { isSpoiler } = useSpoilerGate()
  const [revealed, setRevealed] = useState(false)
  const blocked = isSpoiler(arc.slug) && !revealed
  const progress = Math.min(1, watched / arc.episodeCount)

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
      className={`scene-dark group relative block h-60 overflow-hidden rounded-2xl bg-ocean-elevated transition-shadow duration-500 hover:shadow-card-hover sm:h-80 ${className}`}
    >
      <div className="absolute inset-0" style={{ viewTransitionName: `arc-image-${arc.slug}` }}>
        <Image
          src={getArcImage(arc.slug)}
          alt=""
          fill
          sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 90vw"
          className={`object-cover object-[50%_25%] transition-transform duration-1000 ease-expo-out group-hover:scale-[1.06] ${blocked ? 'scale-110 blur-xl saturate-50' : ''}`}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep from-[8%] via-ocean-deep/75 via-[38%] to-transparent to-[72%]" />

      {blocked ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ocean-deep/50 text-center">
          <EyeOff className="h-7 w-7 text-gold" />
          <p className="text-base font-bold text-pirate-text">Spoiler</p>
          <p className="text-sm text-pirate-text/85">Göstermek için dokun</p>
        </div>
      ) : (
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <h3 className="text-lg font-extrabold leading-tight text-pirate-text transition-colors group-hover:text-gold sm:text-2xl">{arc.name}</h3>
          <p className="mt-1 text-sm text-pirate-text/80">
            {watched > 0 ? `${watched}/${arc.episodeCount} izlendi` : `${arc.episodeCount} bölüm`}
          </p>
          <p className="mt-2 hidden text-sm text-pirate-text/75 sm:line-clamp-2">{arc.summary}</p>
        </div>
      )}

      {progress > 0 && !blocked && (
        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
          <div className="h-full origin-left bg-gold" style={{ transform: `scaleX(${progress})` }} />
        </div>
      )}
    </Link>
  )
}

export default memo(ArcCard)
