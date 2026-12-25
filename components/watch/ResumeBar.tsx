'use client'

import Image from 'next/image'
import Link from '@/components/ui/Link'
import { Play, X } from 'lucide-react'
import { useLastWatched } from '@/hooks/useLastWatched'

type Props = { className?: string }

/**
 * "Kaldığın yerden devam et" şeridi.
 *
 * Kaynak localStorage (cihaza özel) — WatchPage her bölüm açılışında
 * `recordLastWatched` ile yazar. Hydration bitene kadar hiçbir şey render
 * edilmez, böylece layout shift olmaz.
 */
export default function ResumeBar({ className = '' }: Props) {
  const { lastWatched, hydrated, clear } = useLastWatched()

  if (!hydrated || !lastWatched) return null

  const href = `/arcs/${lastWatched.arcSlug}/${lastWatched.episodeSlug}`

  return (
    <div className={`card page-rise flex items-center gap-4 p-3 ${className}`}>
      <span className="still h-16 w-24 flex-shrink-0 !rounded-xl sm:h-20 sm:w-32">
        <Image src={lastWatched.cover} alt="" fill sizes="128px" className="object-[50%_25%]" />
      </span>
      <div className="min-w-0 flex-1">
        <Link href={href} className="block truncate text-base font-semibold text-pirate-text sm:text-lg"><span className="link-line">{lastWatched.episodeTitle}</span></Link>
        <p className="truncate text-sm text-pirate-muted">{lastWatched.arcName}, bölüm {lastWatched.episodeNumber}</p>
      </div>
      <Link href={href} className="btn-gold" aria-label="Kaldığın yerden devam et">
        <Play className="h-4 w-4 fill-current" />
        <span className="hidden sm:inline">Devam Et</span>
      </Link>
      <button type="button" onClick={clear} aria-label="Bu kaydı kaldır" className="ico -ml-2 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-pirate-muted transition-colors hover:text-pirate-text">
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
