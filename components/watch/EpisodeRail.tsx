'use client'

import { memo, useEffect, useMemo, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import Glide from '@/components/motion/Glide'
import Link from '@/components/ui/Link'
import { isEpisodeAvailable } from '@/lib/player-config'
import type { Arc, Episode } from '@/types'
import { cn, matchesSearch } from '@/lib/utils'

type Props = {
  arc: Arc
  currentSlug: string
  isWatched: (slug: string) => boolean
  watchedCount: number
  globalNumberOf: (episodeNumber: number) => number
}

/** Bu sayıdan uzun arc'ta arama kutusu görünür */
const SEARCH_FROM = 12

const Row = memo(function Row({ episode, globalNumber, current, watched, href }: {
  episode: Episode; globalNumber: number; current: boolean; watched: boolean; href: string
}) {
  return (
    <Link
      href={href}
      aria-current={current ? 'true' : undefined}
      data-g
      data-on={current}
      className="press flex min-h-14 items-center gap-3 rounded-xl px-3 py-2"
    >
      <span className="flex w-6 flex-shrink-0 justify-center text-sm tabular-nums text-pirate-muted">
        {current ? <span aria-hidden className="eq"><i /><i /><i /></span> : watched ? <Check className="h-4 w-4 text-gold" aria-label="İzlendi" /> : episode.number}
      </span>
      <span className={cn('line-clamp-2 min-w-0 flex-1 text-sm font-medium leading-snug', watched && !current ? 'text-pirate-muted' : 'text-pirate-text')}>{episode.title}</span>
      {!isEpisodeAvailable(globalNumber) && <span className="flex-shrink-0 text-xs text-pirate-muted">Yakında</span>}
    </Link>
  )
})

export default function EpisodeRail({ arc, currentSlug, isWatched, watchedCount, globalNumberOf }: Props) {
  const [query, setQuery] = useState('')
  const listRef = useRef<HTMLDivElement>(null)

  const visible = useMemo(() => {
    const needle = query.trim()
    return needle ? arc.episodes.filter((ep) => matchesSearch(needle, ep.title) || String(ep.number) === needle) : arc.episodes
  }, [arc.episodes, query])

  /* Açık bölümü liste kutusunun ortasına getirir, sayfayı kaydırmaz */
  useEffect(() => {
    const list = listRef.current
    const node = list?.querySelector<HTMLElement>('[aria-current]')
    if (list && node) list.scrollTo({ top: node.offsetTop - list.offsetTop - list.clientHeight / 2 + node.clientHeight / 2 })
  }, [currentSlug])

  return (
    <aside aria-label="Bölüm listesi" className="card p-3 pt-5">
      <div className="flex items-baseline justify-between gap-3 px-3">
        <h2 className="text-lg font-bold text-pirate-text">Bölümler</h2>
        <p className="text-sm tabular-nums text-pirate-muted">{watchedCount}/{arc.episodeCount} izlendi</p>
      </div>
      <div aria-hidden className="mx-3 mt-3 h-1.5 overflow-clip rounded-full bg-ink/10">
        <div className="meter h-full rounded-full bg-sun" style={{ transform: `scaleX(${watchedCount / arc.episodeCount})` }} />
      </div>
      {arc.episodeCount > SEARCH_FROM && (
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Bölüm ara"
          aria-label="Bölüm ara"
          className="mt-3 h-11 w-full rounded-full bg-ink/[0.07] px-5 text-sm text-pirate-text placeholder:text-pirate-muted focus:outline-none focus:ring-2 focus:ring-sun/60"
        />
      )}
      <div ref={listRef} className="scrollbar-thin mt-3 max-h-[min(60vh,34rem)] overflow-y-auto overscroll-contain" data-lenis-prevent>
        <Glide>
        {visible.map((ep) => (
          <Row
            key={ep.slug}
            episode={ep}
            globalNumber={globalNumberOf(ep.number)}
            current={ep.slug === currentSlug}
            watched={isWatched(ep.slug)}
            href={`/arcs/${arc.slug}/${ep.slug}`}
          />
        ))}
        </Glide>
        {visible.length === 0 && <p className="px-3 py-6 text-sm text-pirate-muted">Eşleşen bölüm yok.</p>}
      </div>
    </aside>
  )
}
