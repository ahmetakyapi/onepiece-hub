'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import Words from '@/components/motion/Words'
import Link from '@/components/ui/Link'
import { useRouter } from '@/hooks/useRouter'
import { getGlobalEpisodeNumber } from '@/lib/constants/arcs'
import { useWatchedEpisodes } from '@/hooks/useWatchedEpisodes'
import { recordLastWatched } from '@/hooks/useLastWatched'
import { PLAYER_SOURCE, isEpisodeAvailable } from '@/lib/player-config'
import LaunchStage from './LaunchStage'
import EpisodeRail from './EpisodeRail'
import ShortcutsDialog from './ShortcutsDialog'
import type { Arc, Episode } from '@/types'

type ArcLink = { name: string; slug: string; firstEpisodeSlug?: string }

type Props = {
  arc: Arc
  episode: Episode
  prevEpisode: Episode | null
  nextEpisode: Episode | null
  nextArc: ArcLink | null
}

/** Kısayolların yazı alanlarını ele geçirmesini engelle */
function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  return ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable
}

export default function WatchPageClient({ arc, episode, prevEpisode, nextEpisode, nextArc }: Props) {
  const router = useRouter()
  const globalEp = getGlobalEpisodeNumber(arc.slug, episode.number)
  const sourceUrl = PLAYER_SOURCE.episodeUrl(globalEp)
  const available = isEpisodeAvailable(globalEp)

  const { isWatched, toggle, markWatched, watchedCount } = useWatchedEpisodes()
  const [launchedSlug, setLaunchedSlug] = useState<string | null>(null)
  const [shortcutsOpen, setShortcutsOpen] = useState(false)

  const allSlugs = useMemo(() => arc.episodes.map((ep) => ep.slug), [arc.episodes])
  const watched = watchedCount(allSlugs)
  const currentIsWatched = isWatched(episode.slug)

  const nextUnwatched = useMemo(
    () => arc.episodes.find((ep) => !isWatched(ep.slug)) ?? null,
    [arc.episodes, isWatched],
  )

  const globalNumberOf = useCallback(
    (episodeNumber: number) => getGlobalEpisodeNumber(arc.slug, episodeNumber),
    [arc.slug],
  )

  const next = useMemo(() => {
    if (nextEpisode) return { href: `/arcs/${arc.slug}/${nextEpisode.slug}`, title: nextEpisode.title }
    if (nextArc?.firstEpisodeSlug) return { href: `/arcs/${nextArc.slug}/${nextArc.firstEpisodeSlug}`, title: nextArc.name }
    return null
  }, [nextEpisode, nextArc, arc.slug])

  /* İzlendi kaydı sayfa açılınca değil, bölüm gerçekten başlatılınca yazılır.
     Sayfayı gezmek ilerlemeyi bozmaz. */
  const onLaunch = useCallback(() => {
    setLaunchedSlug(episode.slug)
    markWatched(episode.slug, arc.slug)
    recordLastWatched({
      arcSlug: arc.slug,
      arcName: arc.name,
      episodeSlug: episode.slug,
      episodeTitle: episode.title,
      episodeNumber: episode.number,
      episodeCount: arc.episodeCount,
      globalEpisode: globalEp,
      cover: arc.cover,
    })
  }, [arc, episode, globalEp, markWatched])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isTypingTarget(e.target)) return
      switch (e.key.length === 1 ? e.key.toLowerCase() : e.key) {
        case 'Escape':
          setShortcutsOpen(false)
          return
        case 'o':
          if (available) {
            window.open(sourceUrl, '_blank', 'noopener,noreferrer')
            onLaunch()
          }
          return
        case 'ArrowRight':
        case 'n':
          if (next) { e.preventDefault(); router.push(next.href) }
          return
        case 'ArrowLeft':
        case 'p':
          if (prevEpisode) { e.preventDefault(); router.push(`/arcs/${arc.slug}/${prevEpisode.slug}`) }
          return
        case 'w':
          toggle(episode.slug, arc.slug)
          return
        case 'u':
          if (nextUnwatched && nextUnwatched.slug !== episode.slug) router.push(`/arcs/${arc.slug}/${nextUnwatched.slug}`)
          return
        case '?':
          setShortcutsOpen((v) => !v)
          return
        default:
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [available, sourceUrl, onLaunch, next, prevEpisode, nextUnwatched, episode.slug, arc.slug, router, toggle])

  return (
    <main className="page">
      <Link href={`/arcs/${arc.slug}`} className="crumb gap-2">
        <ArrowLeft aria-hidden className="h-4 w-4" />
        {arc.name}
      </Link>

      <div className="mt-2 grid gap-14 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14">
        <div className="min-w-0">
          <LaunchStage
            cover={arc.cover}
            arcSlug={arc.slug}
            sourceUrl={sourceUrl}
            available={available}
            launched={launchedSlug === episode.slug}
            onLaunch={onLaunch}
            next={next}
          />

          <h1 className="mt-8 text-3xl font-bold leading-tight text-pirate-text sm:text-[2.75rem] sm:leading-[1.1]"><Words text={episode.title} /></h1>
          <p className="mt-3 text-base tabular-nums text-pirate-muted">Bölüm {episode.number}, {episode.duration}</p>
          {episode.summary && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pirate-text/90">{episode.summary}</p>}

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => toggle(episode.slug, arc.slug)} aria-pressed={currentIsWatched} className="btn-ghost">
              <Check key={String(currentIsWatched)} className={`pop h-4 w-4 ${currentIsWatched ? 'text-gold' : 'text-pirate-muted'}`} />
              {currentIsWatched ? 'İzlendi' : 'İzledim'}
            </button>
            <div className="ml-auto flex items-center">
              {prevEpisode && (
                <Link href={`/arcs/${arc.slug}/${prevEpisode.slug}`} className="more-link px-3"><ArrowLeft aria-hidden />Önceki</Link>
              )}
              {next && (
                <Link href={next.href} className="more-link pl-3">
                  {nextEpisode ? 'Sonraki' : 'Sonraki Arc'}
                  <ArrowRight />
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <EpisodeRail arc={arc} currentSlug={episode.slug} isWatched={isWatched} watchedCount={watched} globalNumberOf={globalNumberOf} />
          <button type="button" onClick={() => setShortcutsOpen(true)} className="mt-4 hidden min-h-11 text-sm text-pirate-muted transition-colors hover:text-pirate-text lg:block">
            <span className="link-line">Klavye kısayolları</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {shortcutsOpen && <ShortcutsDialog onClose={() => setShortcutsOpen(false)} />}
      </AnimatePresence>
    </main>
  )
}
