'use client'

import { memo, useEffect, useMemo, useRef, useState } from 'react'
import Link from '@/components/ui/Link'
import {
  Check, ChevronLeft, ChevronRight,
  ListFilter, Play, Search, SkipForward, X,
} from 'lucide-react'
import { isEpisodeAvailable } from '@/lib/player-config'
import type { Arc, Episode } from '@/types'
import { matchesSearch } from '@/lib/utils'

type ArcLink = { name: string; slug: string; firstEpisodeSlug?: string }

type Props = {
  arc: Arc
  currentSlug: string
  isWatched: (slug: string) => boolean
  watchedCount: number
  globalNumberOf: (episodeNumber: number) => number
  nextUnwatched: Episode | null
  prevArc: ArcLink | null
  nextArc: ArcLink | null
}

type Filter = 'all' | 'unwatched'

/* ─── Tek bölüm satırı ─────────────────────────────────────────────────── */

type RowProps = {
  episode: Episode
  globalNumber: number
  isCurrent: boolean
  isWatched: boolean
  href: string
  innerRef?: React.Ref<HTMLAnchorElement>
}

const EpisodeRow = memo(function EpisodeRow({
  episode,
  globalNumber,
  isCurrent,
  isWatched,
  href,
  innerRef,
}: RowProps) {
  return (
    <Link
      ref={innerRef}
      href={href}
      aria-current={isCurrent ? 'true' : undefined}
      className={`group flex items-center min-h-14 gap-3 rounded-xl px-3 py-2.5 transition-colors ${
        isCurrent
          ? 'bg-gold/[0.12] text-gold'
          : 'text-pirate-text hover:bg-ink/[0.05]'
      }`}
    >
      <span
        className={`flex w-8 flex-shrink-0 items-center justify-center text-base font-extrabold tabular-nums ${
          isCurrent
            ? 'text-gold'
            : isWatched
              ? 'text-gold'
              : 'text-pirate-dim'
        }`}
      >
        {isCurrent ? (
          <Play className="h-4 w-4 fill-current" />
        ) : isWatched ? (
          <Check className="h-5 w-5" />
        ) : (
          episode.number
        )}
      </span>

      <span className="min-w-0 flex-1">
        <span
          className={`line-clamp-2 text-sm font-semibold leading-snug ${
            isWatched && !isCurrent ? 'text-pirate-muted' : ''
          }`}
        >
          {episode.title}
        </span>
      </span>

      <span className="flex-shrink-0 text-xs tabular-nums text-pirate-muted">
        {isEpisodeAvailable(globalNumber) ? episode.duration : 'Yakında'}
      </span>
    </Link>
  )
})

/* ─── Rail ─────────────────────────────────────────────────────────────── */

export default function EpisodeRail({
  arc,
  currentSlug,
  isWatched,
  watchedCount,
  globalNumberOf,
  nextUnwatched,
  prevArc,
  nextArc,
}: Props) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const currentRef = useRef<HTMLAnchorElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const visibleEpisodes = useMemo(() => {
    const needle = query.trim()
    return arc.episodes.filter((ep) => {
      if (filter === 'unwatched' && isWatched(ep.slug) && ep.slug !== currentSlug) return false
      if (!needle) return true
      return (
        matchesSearch(needle, ep.title) ||
        String(ep.number) === needle ||
        String(globalNumberOf(ep.number)) === needle
      )
    })
  }, [arc.episodes, query, filter, isWatched, currentSlug, globalNumberOf])

  /* Aktif bölümü listede görünür yap — yalnızca liste kutusu içinde kaydır,
     sayfayı zıplatmadan. */
  useEffect(() => {
    const node = currentRef.current
    const container = listRef.current
    if (!node || !container) return
    const nodeTop = node.offsetTop
    container.scrollTo({
      top: nodeTop - container.offsetTop - container.clientHeight / 2 + node.clientHeight / 2,
      behavior: 'smooth',
    })
  }, [currentSlug, visibleEpisodes.length])

  return (
    <aside className="bento-card rounded-3xl p-3 pt-5 sm:p-4 sm:pt-6" aria-label="Bölüm listesi">
      {/* ── Başlık + ilerleme ──────────────────────────────────────────── */}
      <div className="mb-4 px-1">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-xl font-extrabold text-pirate-text">{arc.name}</h2>
          <p className="flex-shrink-0 text-sm tabular-nums text-pirate-muted">{watchedCount}/{arc.episodeCount} izlendi</p>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/[0.08]">
          <div
            className="h-full origin-left rounded-full bg-gold transition-transform duration-700 ease-expo-out"
            style={{ transform: `scaleX(${arc.episodeCount > 0 ? watchedCount / arc.episodeCount : 0})` }}
          />
        </div>
      </div>

      {/* ── Sıradaki izlenmemiş ────────────────────────────────────────── */}
      {nextUnwatched && nextUnwatched.slug !== currentSlug && (
        <Link
          href={`/arcs/${arc.slug}/${nextUnwatched.slug}`}
          className="mb-3 flex items-center gap-2.5 rounded-xl bg-gold/[0.08] px-3 py-3 transition-colors hover:bg-gold/[0.14]"
        >
          <SkipForward className="h-5 w-5 flex-shrink-0 text-gold" />
          <span className="min-w-0 flex-1">
            <span className="block text-xs text-pirate-muted">Sıradaki izlenmemiş</span>
            <span className="block truncate text-sm font-bold text-pirate-text">
              {nextUnwatched.title}
            </span>
          </span>
          <kbd className="flex-shrink-0 hidden rounded border border-pirate-border/60 px-1.5 py-0.5 text-xs font-bold text-pirate-muted lg:block">
            U
          </kbd>
        </Link>
      )}

      {/* ── Arama + filtre ────────────────────────────────────────────── */}
      <div className="mb-2 flex items-center gap-1.5">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-pirate-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Bölüm ara…"
            aria-label="Bölüm ara"
            className="w-full rounded-lg border border-pirate-border/50 bg-ink/[0.04] h-11 pl-9 pr-8 text-sm text-pirate-text placeholder:text-pirate-muted/80 focus:border-gold/30 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Aramayı temizle"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-pirate-muted transition-colors hover:text-gold"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <button
          onClick={() => setFilter((f) => (f === 'all' ? 'unwatched' : 'all'))}
          aria-pressed={filter === 'unwatched'}
          title={filter === 'unwatched' ? 'Tüm bölümleri göster' : 'Sadece izlenmeyenler'}
          className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg border transition-colors ${
            filter === 'unwatched'
              ? 'border-gold/30 bg-gold/[0.1] text-gold'
              : 'border-pirate-border/50 bg-ink/[0.04] text-pirate-muted hover:text-pirate-text'
          }`}
        >
          <ListFilter className="h-4 w-4" />
        </button>
      </div>

      {/* ── Liste ─────────────────────────────────────────────────────── */}
      <div
        ref={listRef}
        className="scrollbar-thin max-h-[min(52vh,30rem)] space-y-0.5 overflow-y-auto overscroll-contain pr-1"
      >
        {visibleEpisodes.length === 0 ? (
          <p className="px-2 py-6 text-center text-sm text-pirate-muted">
            {filter === 'unwatched'
              ? 'Bu arc’ın tüm bölümlerini izledin.'
              : 'Eşleşen bölüm yok'}
          </p>
        ) : (
          visibleEpisodes.map((ep) => (
            <EpisodeRow
              key={ep.slug}
              episode={ep}
              globalNumber={globalNumberOf(ep.number)}
              isCurrent={ep.slug === currentSlug}
              isWatched={isWatched(ep.slug)}
              href={`/arcs/${arc.slug}/${ep.slug}`}
              innerRef={ep.slug === currentSlug ? currentRef : undefined}
            />
          ))
        )}
      </div>

      {/* ── Arc geçişleri ─────────────────────────────────────────────── */}
      <div className="mt-3 flex gap-2 border-t border-pirate-border/40 pt-3 text-sm font-semibold">
        {prevArc && (
          <Link href={`/arcs/${prevArc.slug}`} className="flex min-h-11 min-w-0 flex-1 items-center gap-1.5 rounded-xl px-2 text-pirate-muted transition-colors hover:bg-ink/[0.05] hover:text-pirate-text">
            <ChevronLeft className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{prevArc.name}</span>
          </Link>
        )}
        {nextArc && (
          <Link href={`/arcs/${nextArc.slug}`} className="flex min-h-11 min-w-0 flex-1 items-center justify-end gap-1.5 rounded-xl px-2 text-gold transition-colors hover:bg-gold/[0.08]">
            <span className="truncate">{nextArc.name}</span>
            <ChevronRight className="h-4 w-4 flex-shrink-0" />
          </Link>
        )}
      </div>
    </aside>
  )
}
