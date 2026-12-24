'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Eye, Keyboard } from 'lucide-react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { getCharacterBySlug } from '@/lib/constants/characters'
import { getCharacterThumb } from '@/lib/constants/images'
import { useRouter } from '@/hooks/useRouter'
import { getGlobalEpisodeNumber } from '@/lib/constants/arcs'
import { getSagaName } from '@/lib/constants/sagas'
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
  prevArc: ArcLink | null
  nextArc: ArcLink | null
}

/** Kısayolların yazı alanlarını ele geçirmesini engelle */
function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  return ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable
}

export default function WatchPageClient({ arc, episode, prevEpisode, nextEpisode, prevArc, nextArc }: Props) {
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

  const cast = arc.characters.flatMap((slug) => getCharacterBySlug(slug) ?? [])

  return (
    <main className="relative z-10 min-h-screen pb-16 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav aria-label="Konum" className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-pirate-muted">
          <Link href={`/arcs/${arc.slug}`} className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-gold">
            <ArrowLeft className="h-4 w-4" />
            {arc.name}
          </Link>
          <span>{getSagaName(arc.saga)} Saga</span>
        </nav>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_23rem] xl:grid-cols-[minmax(0,1fr)_25rem]">
          <div className="min-w-0">
            <LaunchStage
              cover={arc.cover}
              arcName={arc.name}
              arcSlug={arc.slug}
              episodeTitle={episode.title}
              globalEpisode={globalEp}
              duration={episode.duration}
              sourceUrl={sourceUrl}
              available={available}
              launched={launchedSlug === episode.slug}
              watched={currentIsWatched}
              onLaunch={onLaunch}
              next={next}
            />

            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggle(episode.slug, arc.slug)}
                aria-pressed={currentIsWatched}
                className={`inline-flex h-11 items-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors ${
                  currentIsWatched
                    ? 'border-haki/30 bg-haki/10 text-haki hover:bg-haki/20'
                    : 'border-pirate-border bg-ocean-surface text-pirate-text hover:border-gold/40 hover:text-gold'
                }`}
              >
                {currentIsWatched ? <Check className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {currentIsWatched ? 'İzlendi' : 'İzledim'}
              </button>
              <button
                type="button"
                onClick={() => setShortcutsOpen(true)}
                aria-label="Klavye kısayolları"
                title="Klavye kısayolları (?)"
                className="hidden h-11 w-11 items-center justify-center rounded-xl border border-pirate-border bg-ocean-surface text-pirate-muted transition-colors hover:border-gold/40 hover:text-gold md:inline-flex"
              >
                <Keyboard className="h-4 w-4" />
              </button>
              <div className="flex-1" />
              {prevEpisode && (
                <Link href={`/arcs/${arc.slug}/${prevEpisode.slug}`} aria-label="Önceki bölüm" className="btn-ghost !h-11 !rounded-xl !px-4 !py-0 text-sm">
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Önceki</span>
                </Link>
              )}
              {next && (
                <Link href={next.href} className="btn-ghost !h-11 !rounded-xl !px-4 !py-0 text-sm">
                  {nextEpisode ? 'Sonraki' : 'Sonraki Arc'}
                  <ChevronRight className="h-4 w-4" />
                </Link>
              )}
            </div>

            {episode.summary && (
              <section className="mt-8 max-w-3xl">
                <h2 className="text-xl font-bold text-pirate-text sm:text-2xl">Bu bölümde</h2>
                <p className="mt-3 text-base leading-relaxed text-pirate-muted sm:text-lg sm:leading-relaxed">{episode.summary}</p>
              </section>
            )}

            {cast.length > 0 && (
              <section className="mt-10">
                <h2 className="text-xl font-bold text-pirate-text sm:text-2xl">Bu arc&apos;ta sahnede</h2>
                <ul className="-mx-4 mt-4 flex gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
                  {cast.map((c) => (
                    <li key={c.slug} className="w-20 flex-shrink-0 sm:w-24">
                      <Link href={`/characters/${c.slug}`} className="group block text-center">
                        <Image src={getCharacterThumb(c.slug)} alt="" width={96} height={96} className="aspect-square w-full rounded-2xl object-cover object-top ring-gold transition-shadow group-hover:ring-2" />
                        <span className="mt-2 line-clamp-2 text-xs font-semibold leading-tight text-pirate-text group-hover:text-gold sm:text-sm sm:leading-tight">{c.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <EpisodeRail
              arc={arc}
              currentSlug={episode.slug}
              isWatched={isWatched}
              watchedCount={watched}
              globalNumberOf={globalNumberOf}
              nextUnwatched={nextUnwatched}
              prevArc={prevArc}
              nextArc={nextArc}
            />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {shortcutsOpen && <ShortcutsDialog onClose={() => setShortcutsOpen(false)} />}
      </AnimatePresence>
    </main>
  )
}
