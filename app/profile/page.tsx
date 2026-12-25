'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import { ArrowRight, Play } from 'lucide-react'
import Words from '@/components/motion/Words'
import { Skeleton } from '@/components/ui/Skeleton'
import Link from '@/components/ui/Link'
import BadgeList from '@/components/achievements/BadgeList'
import { getBadges, getClosest } from '@/components/achievements/progress'
import { getHours, getStreak } from '@/components/profile/summary'
import FruitArt from '@/components/devil-fruits/FruitArt'
import Section from '@/components/related/Section'
import PageHero from '@/components/wiki/PageHero'
import { useAuth } from '@/hooks/useAuth'
import { ARCS, getArcBySlug, getGlobalEpisodeNumber } from '@/lib/constants/arcs'
import { getCharacterBySlug } from '@/lib/constants/characters'
import { getDevilFruitBySlug } from '@/lib/constants/devil-fruits'
import { getCrewBySlug } from '@/lib/constants/crews'
import { getArcImage, getCharacterImage } from '@/lib/constants/images'
import { SITE_STATS } from '@/lib/constants/stats'
import { getAffiliationById, getStoredAffiliation, type CrewAffiliationId } from '@/lib/crew-affiliation'
import { isEpisodeAvailable } from '@/lib/player-config'

type ProgressEntry = { arcSlug: string; episodeSlug: string; watchedAt: string }
type QuizScoreEntry = { arcSlug: string; score: number; totalQ: number; completedAt: string }
type FavoriteEntry = { targetType: string; targetSlug: string }

type Favorite = { href: string; kind: string; name?: string; image?: string; art?: React.ReactNode }

type ProfileData = {
  progress: ProgressEntry[]
  quizScores: QuizScoreEntry[]
  favorites: FavoriteEntry[]
  commentsCount: number
}

const FAVORITE_LIMIT = 12
const BADGE_LIMIT = 4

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

/** Favorinin adı, görseli ve adresi veriden; veride olmayan kayıt listelenmez */
function describeFavorite({ targetType, targetSlug }: FavoriteEntry): Favorite {
  if (targetType === 'arc') {
    return { href: `/arcs/${targetSlug}`, kind: 'Arc', name: getArcBySlug(targetSlug)?.name, image: getArcImage(targetSlug) }
  }
  if (targetType === 'character') {
    return { href: `/characters/${targetSlug}`, kind: 'Karakter', name: getCharacterBySlug(targetSlug)?.name.split(' (')[0], image: getCharacterImage(targetSlug) }
  }
  if (targetType === 'devil-fruit') {
    const fruit = getDevilFruitBySlug(targetSlug)
    return { href: `/devil-fruits/${targetSlug}`, kind: 'Şeytan Meyvesi', name: fruit?.name, art: fruit && <FruitArt type={fruit.type} seed={fruit.slug} /> }
  }
  const crew = getCrewBySlug(targetSlug)
  return { href: `/crews/${targetSlug}`, kind: 'Mürettebat', name: crew?.name, image: getCharacterImage(crew?.captainSlug ?? '') }
}

export default function ProfilePage() {
  const { user, loading, logout } = useAuth()
  const [data, setData] = useState<ProfileData | null>(null)
  const [affiliationId, setAffiliationId] = useState<CrewAffiliationId | null>(null)
  const [allFavorites, setAllFavorites] = useState(false)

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
      <main className="page" aria-busy="true">
        <Skeleton className="mt-10 h-14 w-64 rounded-full" />
        <Skeleton className="mt-14 h-72" />
        <p role="status" className="sr-only">Profilin yükleniyor</p>
      </main>
    )
  }

  if (!user || !data) {
    return (
      <main className="page">
        <PageHero emblem="anchor" title="Önce Giriş Yap" description="Profilin hesabınla açılır.">
          <Link href="/login?from=/profile" className="btn-gold">Giriş Yap</Link>
        </PageHero>
      </main>
    )
  }

  const affiliation = getAffiliationById(affiliationId)
  const [resume, ...others] = ongoing
  const streak = getStreak(data.progress.map((p) => p.watchedAt))
  const known = data.favorites.map(describeFavorite).filter((f) => f.name)
  const favorites = allFavorites ? known : known.slice(0, FAVORITE_LIMIT)

  const badges = getBadges({
    totalWatched: watched.size,
    totalArcsCompleted: completed.length,
    quizzesTaken: data.quizScores.length,
    perfectQuizzes: data.quizScores.filter((q) => q.score === q.totalQ).length,
    totalQuizScore: data.quizScores.reduce((sum, q) => sum + q.score, 0),
    favoritesCount: data.favorites.length,
    commentsCount: data.commentsCount,
  })
  const earned = badges.filter((b) => b.unlocked)

  const summary = [
    `${watched.size}/${SITE_STATS.episodes} bölüm`,
    `${getHours(watched)} saat`,
    completed.length > 0 && `${completed.length} biten arc`,
    data.quizScores.length > 0 && `${data.quizScores.length} quiz`,
    streak > 1 && `${streak} gündür aralıksız`,
  ].filter(Boolean).join(', ')

  return (
    <main className="page">
      <header className="page-rise flex flex-wrap items-end justify-between gap-x-8 gap-y-2 pb-10 pt-6 sm:pb-12 sm:pt-10">
        <div className="min-w-0">
          <h1 className="break-words text-[2.5rem] font-bold leading-[1.05] text-pirate-text sm:text-6xl"><Words text={user.name || user.username} /></h1>
          <p className="mt-3 text-base text-pirate-muted">@{user.username}{affiliation && `, ${affiliation.name} tayfası`}</p>
        </div>
        <button type="button" onClick={logout} className="inline-flex min-h-11 items-center press text-base font-semibold text-luffy"><span className="link-line">Çıkış Yap</span></button>
      </header>

      {/* İlk cevap: kaldığın yer */}
      {resume?.next ? (
        <section aria-label="Kaldığın yer" className="card swap-in grid md:grid-cols-[7fr_5fr]">
          <div className="still aspect-[16/9] !rounded-none md:aspect-auto md:min-h-[22rem]">
            <Image src={getArcImage(resume.arc.slug)} alt="" fill priority className="object-[50%_25%]" sizes="(min-width: 768px) 720px, 100vw" />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <h2 className="text-2xl font-bold leading-tight text-pirate-text sm:text-[2rem]">{resume.next.title}</h2>
            <p className="mt-2 text-base tabular-nums text-pirate-muted">{resume.arc.name}, bölüm {resume.next.number}/{resume.arc.episodes.length}</p>
            <Link href={`/arcs/${resume.arc.slug}/${resume.next.slug}`} className="btn-gold mt-7 self-start">
              <Play className="h-4 w-4 fill-current" />
              Devam Et
            </Link>
          </div>
        </section>
      ) : (
        <Link href={watched.size > 0 ? '/arcs' : '/guide'} className="btn-gold">
          <Play className="h-4 w-4 fill-current" />
          {watched.size > 0 ? 'Sıradaki Arc\'ı Seç' : 'İzlemeye Başla'}
        </Link>
      )}

      {watched.size > 0 && (
        <div className="mt-8">
          <div aria-hidden className="h-2.5 overflow-hidden rounded-full bg-ink/10">
            <div className="grow-now h-full rounded-full bg-sun" style={{ width: `${Math.min(100, (watched.size / SITE_STATS.episodes) * 100)}%` }} />
          </div>
          <p className="mt-3 text-base tabular-nums text-pirate-muted">{summary}</p>
        </div>
      )}

      {others.length > 0 && (
        <Section title="Yarım Kalanlar">
          <ul className="fx-sides grid gap-3 sm:gap-4 md:grid-cols-2">
            {others.map(({ arc, seen, next }) => (
              <li key={arc.slug}>
                <Link href={`/arcs/${arc.slug}/${next?.slug ?? ''}`} className="card flex items-center gap-4 p-5">
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-semibold leading-snug">{arc.name}</span>
                    <span className="block text-base text-pirate-muted">Sırada bölüm {next?.number}</span>
                  </span>
                  <span className="text-base tabular-nums text-pirate-muted">{seen}/{arc.episodes.length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {favorites.length > 0 && (
        <Section title="Favorilerin">
          <ul className="fx-deal fx-row grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6">
            {favorites.map((f) => (
              <li key={f.href} className="min-w-0">
                <Link href={f.href} className="card tilt h-full">
                  <span className="still block aspect-[4/5]">
                    {f.image ? <Image src={f.image} alt="" fill className="object-top" sizes="(min-width: 1024px) 190px, 33vw" /> : f.art}
                  </span>
                  <span className="card-body">
                  <span className="block text-base font-semibold leading-snug">{f.name}</span>
                  <span className="mt-0.5 block text-sm text-pirate-muted">{f.kind}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {favorites.length < known.length && (
            <button type="button" onClick={() => setAllFavorites(true)} className="btn-ghost mt-10">Daha Fazla Göster</button>
          )}
        </Section>
      )}

      <Section title="Rozetler">
        <BadgeList badges={[...earned, ...getClosest(badges, BADGE_LIMIT)].slice(0, BADGE_LIMIT)} />
        <Link href="/achievements" className="more-link mt-4">{badges.length} Rozetin Hepsi<ArrowRight aria-hidden /></Link>
      </Section>
    </main>
  )
}
