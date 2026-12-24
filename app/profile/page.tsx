'use client'

import { useEffect, useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { ArrowRight, LogOut, Play } from 'lucide-react'
import Link from '@/components/ui/Link'
import ProfileBadges from '@/components/profile/ProfileBadges'
import { useAuth } from '@/hooks/useAuth'
import { cn, formatDate, getTimeAgo } from '@/lib/utils'
import { ARCS, getArcBySlug, getGlobalEpisodeNumber } from '@/lib/constants/arcs'
import { getCharacterBySlug } from '@/lib/constants/characters'
import { getDevilFruitBySlug } from '@/lib/constants/devil-fruits'
import { getCrewBySlug } from '@/lib/constants/crews'
import { getArcImage, getCharacterImage, getCharacterThumb } from '@/lib/constants/images'
import { getAffiliationById, getStoredAffiliation, type CrewAffiliationId } from '@/lib/crew-affiliation'
import { isEpisodeAvailable } from '@/lib/player-config'
import type { Arc, Episode } from '@/types'

/* Isı haritası bugünün tarihine bağlı, sunucuda çizilirse hydration kayar */
const WatchingDashboard = dynamic(() => import('@/components/profile/WatchingDashboard'), {
  ssr: false,
  loading: () => <div className="h-[36rem] rounded-3xl border border-pirate-border bg-ocean-surface" />,
})

type ProgressEntry = { arcSlug: string; episodeSlug: string; watchedAt: string }
type QuizScoreEntry = { arcSlug: string; score: number; totalQ: number; completedAt: string }
type FavoriteEntry = { targetType: string; targetSlug: string }

type ProfileData = {
  progress: ProgressEntry[]
  quizScores: QuizScoreEntry[]
  favorites: FavoriteEntry[]
  commentsCount: number
}

const CAPTAINS: Record<CrewAffiliationId, string> = {
  'straw-hat': 'luffy',
  'red-hair': 'shanks',
  heart: 'law',
  blackbeard: 'blackbeard',
  whitebeard: 'whitebeard',
  revolutionary: 'dragon',
}

const LIST_LIMIT = 6

async function loadProfile(): Promise<ProfileData> {
  const get = (url: string) =>
    fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
  const [progress, quiz, favorites, comments] = await Promise.all([
    get('/api/progress'),
    get('/api/quiz-scores'),
    get('/api/favorites'),
    get('/api/comments?mine=count'),
  ])
  return {
    progress: progress?.data?.progress ?? [],
    quizScores: quiz?.data?.scores ?? [],
    favorites: favorites?.data?.favorites ?? [],
    commentsCount: comments?.data?.count ?? 0,
  }
}

/** Favorinin adı, görseli ve adresi veriden; slug'dan başlık üretilmez */
function describeFavorite({ targetType, targetSlug }: FavoriteEntry) {
  if (targetType === 'arc') {
    return { href: `/arcs/${targetSlug}`, kind: 'Arc', name: getArcBySlug(targetSlug)?.name, image: getArcImage(targetSlug) }
  }
  if (targetType === 'character') {
    return { href: `/characters/${targetSlug}`, kind: 'Karakter', name: getCharacterBySlug(targetSlug)?.name, image: getCharacterThumb(targetSlug) }
  }
  if (targetType === 'devil-fruit') {
    const fruit = getDevilFruitBySlug(targetSlug)
    return { href: `/devil-fruits/${targetSlug}`, kind: 'Şeytan Meyvesi', name: fruit?.name, image: getCharacterThumb(fruit?.userSlug ?? '') }
  }
  const crew = getCrewBySlug(targetSlug)
  return { href: `/crews/${targetSlug}`, kind: 'Mürettebat', name: crew?.name, image: getCharacterThumb(crew?.captainSlug ?? '') }
}

function findEpisode(slug: string): { arc: Arc; episode: Episode } | null {
  for (const arc of ARCS) {
    const episode = arc.episodes.find((e) => e.slug === slug)
    if (episode) return { arc, episode }
  }
  return null
}

function ShowMore({ total, limit, noun, onClick }: { total: number; limit: number; noun: string; onClick: () => void }) {
  if (total <= limit) return null
  return (
    <button type="button" onClick={onClick} className="btn-ghost mt-3 min-h-11 w-full">
      Daha Fazla Göster ({total - limit} {noun})
    </button>
  )
}

export default function ProfilePage() {
  const { user, loading, logout } = useAuth()
  const [data, setData] = useState<ProfileData | null>(null)
  const [affiliationId, setAffiliationId] = useState<CrewAffiliationId | null>(null)
  const [quizLimit, setQuizLimit] = useState(LIST_LIMIT)
  const [favLimit, setFavLimit] = useState(LIST_LIMIT)

  useEffect(() => {
    setAffiliationId(getStoredAffiliation())
  }, [])

  useEffect(() => {
    if (!user) return
    let cancelled = false
    loadProfile().then((d) => {
      if (!cancelled) setData(d)
    })
    return () => {
      cancelled = true
    }
  }, [user])

  const watched = useMemo(() => new Set(data?.progress.map((p) => p.episodeSlug)), [data])
  const dates = useMemo(() => data?.progress.map((p) => p.watchedAt) ?? [], [data])

  /* Arc başına durum; en son dokunulan arc başta */
  const { ongoing, completed } = useMemo(() => {
    const lastSeen = new Map<string, number>()
    for (const p of data?.progress ?? []) {
      const at = new Date(p.watchedAt).getTime()
      lastSeen.set(p.arcSlug, Math.max(at, lastSeen.get(p.arcSlug) ?? 0))
    }
    const rows = ARCS.map((arc) => ({
      arc,
      seen: arc.episodes.filter((ep) => watched.has(ep.slug)).length,
      next: arc.episodes.find((ep) => !watched.has(ep.slug)),
      at: lastSeen.get(arc.slug) ?? 0,
    })).filter((r) => r.seen > 0)
    return {
      ongoing: rows
        .filter((r) => r.next && isEpisodeAvailable(getGlobalEpisodeNumber(r.arc.slug, r.next.number)))
        .sort((a, b) => b.at - a.at),
      completed: rows.filter((r) => !r.next).map((r) => r.arc),
    }
  }, [data, watched])

  if (loading || (user && !data)) {
    return (
      <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28" aria-busy="true">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">
          <div className="h-64 rounded-3xl bg-ocean-surface" />
          <div className="h-[30rem] rounded-3xl bg-ocean-surface" />
          <p role="status" className="sr-only">Profilin yükleniyor</p>
        </div>
      </main>
    )
  }

  if (!user || !data) {
    return (
      <main className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="max-w-sm text-center">
          <h1 className="text-3xl font-extrabold text-pirate-text">Önce Giriş Yap</h1>
          <p className="mb-6 mt-3 text-base text-pirate-muted">Profilini görmek için hesabınla giriş yapman gerekiyor.</p>
          <Link href="/login?from=/profile" className="btn-gold min-h-12">Giriş Yap</Link>
        </div>
      </main>
    )
  }

  const affiliation = getAffiliationById(affiliationId)
  const face = affiliation ? CAPTAINS[affiliation.id] : 'luffy'
  const quizScores = [...data.quizScores].sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
  const recent = [...data.progress]
    .sort((a, b) => new Date(b.watchedAt).getTime() - new Date(a.watchedAt).getTime())
    .slice(0, LIST_LIMIT)
    .flatMap((p) => {
      const found = findEpisode(p.episodeSlug)
      return found ? [{ ...found, at: p.watchedAt }] : []
    })
  const [resume, ...others] = ongoing

  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:space-y-16 sm:px-6">
        {/* Kimlik + devam: sayfanın ilk işi kaldığın bölüm */}
        <section className="scene-dark relative overflow-hidden rounded-3xl bg-ocean-deep shadow-card">
          <div aria-hidden className="absolute inset-y-0 right-0 w-[52%] md:w-[42%]">
            <div className="hero-strip absolute inset-y-0 -right-[12%] left-0 overflow-hidden bg-ocean-elevated">
              <Image src={getCharacterImage(face)} alt="" fill priority className="object-cover object-[50%_8%]" sizes="(min-width: 768px) 34rem, 62vw" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-ocean-deep via-ocean-deep/40 to-transparent md:via-ocean-deep/10" />
          </div>
          <div className="relative flex min-h-[20rem] flex-col justify-between gap-10 p-6 sm:p-10 lg:p-12">
            <div className="max-w-[62%] md:max-w-[58%]">
              <h1 className="break-words text-4xl font-extrabold text-pirate-text sm:text-5xl lg:text-6xl">{user.name || user.username}</h1>
              <p className="mt-3 text-base text-pirate-text/85">
                @{user.username}
                {affiliation && `, ${affiliation.name} tayfası`}
              </p>
              {user.createdAt && <p className="mt-1 text-sm text-pirate-muted">{formatDate(user.createdAt)} tarihinden beri burada</p>}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {resume?.next ? (
                <Link href={`/arcs/${resume.arc.slug}/${resume.next.slug}`} className="btn-gold min-h-12">
                  <Play className="h-4 w-4 fill-current" />
                  {resume.arc.name} {resume.next.number}. Bölümden Devam Et
                </Link>
              ) : (
                <Link href={watched.size > 0 ? '/arcs' : '/guide'} className="btn-gold min-h-12">
                  <Play className="h-4 w-4 fill-current" />
                  {watched.size > 0 ? 'Sıradaki Arc\'ı Seç' : 'İzlemeye Başla'}
                </Link>
              )}
              <button
                type="button"
                onClick={logout}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-luffy/60 bg-luffy-soft px-6 text-sm font-bold text-pirate-text transition-colors hover:bg-luffy-glow"
              >
                <LogOut className="h-4 w-4" />
                Çıkış Yap
              </button>
            </div>
          </div>
        </section>

        {watched.size > 0 ? (
          <WatchingDashboard watched={watched} dates={dates} completedArcs={completed.length} />
        ) : (
          <section className="rounded-3xl border border-pirate-border bg-ocean-surface p-6 sm:p-10">
            <h2 className="text-2xl font-extrabold text-pirate-text sm:text-3xl">Defterin Henüz Boş</h2>
            <p className="mt-2 max-w-xl text-base text-pirate-muted">
              Bir bölümü izlendi olarak işaretlediğinde ilerlemen, izleme serin ve saga durumun burada görünür.
            </p>
          </section>
        )}

        {others.length > 0 && (
          <section aria-labelledby="ongoing-title">
            <h2 id="ongoing-title" className="mb-5 text-2xl font-extrabold text-pirate-text sm:text-3xl">Yarım Kalanlar</h2>
            <ul className="flex flex-wrap gap-3">
              {others.slice(0, LIST_LIMIT).map(({ arc, seen, next }) => (
                <li key={arc.slug} className="min-w-0 flex-[1_1_20rem]">
                  <Link
                    href={`/arcs/${arc.slug}/${next?.slug ?? ''}`}
                    className="group flex items-center gap-4 rounded-2xl border border-pirate-border bg-ocean-surface p-3 transition-colors hover:border-gold"
                  >
                    <span className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-ocean-elevated">
                      <Image src={getArcImage(arc.slug)} alt="" fill className="object-cover object-[50%_20%]" sizes="80px" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-base font-bold text-pirate-text">{arc.name}</span>
                      <span className="block truncate text-sm text-pirate-muted">Sırada {next?.number}. bölüm</span>
                      <span className="mt-2.5 flex items-center gap-3">
                        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-pirate-border/60">
                          <span className="block h-full origin-left rounded-full bg-gold" style={{ transform: `scaleX(${seen / arc.episodes.length})` }} />
                        </span>
                        <span className="stat-number text-sm text-pirate-muted">{seen}/{arc.episodes.length}</span>
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <ProfileBadges
          stats={{
            totalWatched: watched.size,
            totalArcsCompleted: completed.length,
            quizzesTaken: quizScores.length,
            perfectQuizzes: quizScores.filter((q) => q.score === q.totalQ).length,
            totalQuizScore: quizScores.reduce((sum, q) => sum + q.score, 0),
            favoritesCount: data.favorites.length,
            commentsCount: data.commentsCount,
          }}
        />

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-14">
          <section aria-labelledby="recent-title">
            <h2 id="recent-title" className="mb-4 text-2xl font-extrabold text-pirate-text sm:text-3xl">Son İzlediklerin</h2>
            {recent.length === 0 ? (
              <p className="text-base text-pirate-muted">Son izlediğin bölümler burada sıralanır.</p>
            ) : (
              <ul className="divide-y divide-pirate-border border-y border-pirate-border">
                {recent.map(({ arc, episode, at }) => (
                  <li key={episode.slug}>
                    <Link href={`/arcs/${arc.slug}/${episode.slug}`} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3.5">
                      <span className="min-w-0">
                        <span className="block truncate text-base font-semibold text-pirate-text transition-colors group-hover:text-gold">{episode.title}</span>
                        <span className="block text-sm text-pirate-muted">{arc.name}, {episode.number}. bölüm</span>
                      </span>
                      <span className="text-sm text-pirate-muted">{getTimeAgo(at)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby="quiz-title">
            <h2 id="quiz-title" className="mb-4 text-2xl font-extrabold text-pirate-text sm:text-3xl">Quiz Skorların</h2>
            {quizScores.length === 0 ? (
              <p className="text-base text-pirate-muted">
                Henüz quiz çözmedin.{' '}
                <Link href="/quiz" className="-my-2 inline-block py-2 font-semibold text-pirate-text underline decoration-gold decoration-2 underline-offset-4">İlkini seç</Link>
              </p>
            ) : (
              <>
                <ul className="divide-y divide-pirate-border border-y border-pirate-border">
                  {quizScores.slice(0, quizLimit).map((q) => {
                    const perfect = q.score === q.totalQ
                    return (
                      <li key={q.arcSlug}>
                        <Link href={`/quiz/${q.arcSlug}`} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3.5">
                          <span className="min-w-0">
                            <span className="block truncate text-base font-semibold text-pirate-text transition-colors group-hover:text-gold">
                              {getArcBySlug(q.arcSlug)?.name ?? q.arcSlug}
                            </span>
                            <span className="block text-sm text-pirate-muted">{perfect ? 'Hepsi doğru' : 'Tekrar oynayıp geliştirebilirsin'}</span>
                          </span>
                          <span className={cn('stat-number text-xl font-extrabold', perfect ? 'text-gold' : 'text-pirate-text')}>
                            {q.score}/{q.totalQ}
                          </span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
                <ShowMore total={quizScores.length} limit={quizLimit} noun="skor" onClick={() => setQuizLimit(quizScores.length)} />
              </>
            )}
          </section>
        </div>

        {data.favorites.length > 0 && (
          <section aria-labelledby="fav-title">
            <h2 id="fav-title" className="mb-5 text-2xl font-extrabold text-pirate-text sm:text-3xl">
              Favorilerin
              <span className="stat-number ml-3 text-pirate-muted">{data.favorites.length}</span>
            </h2>
            <ul className="flex flex-wrap gap-3">
              {data.favorites.slice(0, favLimit).map((fav) => {
                const f = describeFavorite(fav)
                return (
                  <li key={`${fav.targetType}-${fav.targetSlug}`} className="min-w-0 flex-[1_1_20rem]">
                    <Link href={f.href} className="group flex items-center gap-4 rounded-2xl border border-pirate-border bg-ocean-surface p-3 transition-colors hover:border-gold">
                      <span className="relative flex h-16 w-14 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl bg-sea/15 text-xl font-extrabold text-sea-light">
                        {f.image ? (
                          <Image src={f.image} alt="" fill className="object-cover object-[50%_10%]" sizes="56px" />
                        ) : (
                          (f.name ?? fav.targetSlug).charAt(0)
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-base font-bold text-pirate-text">{f.name ?? fav.targetSlug}</span>
                        <span className="block text-sm text-pirate-muted">{f.kind}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 flex-shrink-0 text-pirate-muted transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                )
              })}
            </ul>
            <ShowMore total={data.favorites.length} limit={favLimit} noun="favori" onClick={() => setFavLimit(data.favorites.length)} />
          </section>
        )}
      </div>
    </main>
  )
}
