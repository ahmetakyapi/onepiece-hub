'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from '@/components/ui/Link'
import { useAuth } from '@/hooks/useAuth'
import { useWatchedEpisodes } from '@/hooks/useWatchedEpisodes'
import { ARCS } from '@/lib/constants/arcs'
import AchievementShowcase from './AchievementShowcase'
import { getBadges, getClosest } from './progress'

type RemoteStats = {
  quizScores: Array<{ score: number; totalQ: number }>
  favoritesCount: number
  commentsCount: number
}

const EMPTY_REMOTE: RemoteStats = { quizScores: [], favoritesCount: 0, commentsCount: 0 }

/* Quiz skorları, favoriler ve yorumlar yalnız DB'de (girişli kullanıcı). Bu ekran
   eskiden hiçbir kodun yazmadığı localStorage anahtarlarını okuyordu, o yüzden bu
   başarımlar herkeste sıfırda kalıyordu. Kaynak profil sayfasıyla aynı uçlar. */
async function loadRemoteStats(): Promise<RemoteStats> {
  const get = (url: string) =>
    fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
  const [quiz, favs, comments] = await Promise.all([
    get('/api/quiz-scores'),
    get('/api/favorites'),
    get('/api/comments?mine=count'),
  ])
  return {
    quizScores: quiz?.data?.scores ?? [],
    favoritesCount: favs?.data?.favorites?.length ?? 0,
    commentsCount: comments?.data?.count ?? 0,
  }
}

export default function AchievementsClient() {
  const { user, loading } = useAuth()
  const { watched } = useWatchedEpisodes()
  const [remote, setRemote] = useState<RemoteStats>(EMPTY_REMOTE)

  useEffect(() => {
    if (!user) {
      setRemote(EMPTY_REMOTE)
      return
    }
    let cancelled = false
    loadRemoteStats().then((r) => {
      if (!cancelled) setRemote(r)
    })
    return () => {
      cancelled = true
    }
  }, [user])

  const stats = useMemo(() => {
    const watchedSlugs = Array.from(watched)
    // Group by arc to compute completed arcs
    let completedArcs = 0
    for (const arc of ARCS) {
      const arcEpisodeSlugs = new Set(arc.episodes.map(e => e.slug))
      let completed = 0
      for (const slug of watchedSlugs) if (arcEpisodeSlugs.has(slug)) completed++
      if (completed > 0 && completed === arc.episodes.length) completedArcs++
    }

    const quizScores = remote.quizScores
    const perfectQuizzes = quizScores.filter(q => q.score === q.totalQ).length
    const totalQuizScore = quizScores.reduce((sum, q) => sum + q.score, 0)

    return {
      totalWatched: watched.size,
      totalArcsCompleted: completedArcs,
      quizzesTaken: quizScores.length,
      perfectQuizzes,
      totalQuizScore,
      favoritesCount: remote.favoritesCount,
      commentsCount: remote.commentsCount,
    }
  }, [watched, remote])

  const badges = useMemo(() => getBadges(stats), [stats])
  const open = badges.filter((b) => b.unlocked).length
  const [next] = getClosest(badges, 1)

  return (
    <>
      <section
        aria-label="Rozet durumun"
        className="mb-14 flex flex-col gap-6 rounded-2xl border border-pirate-border bg-ocean-surface p-5 sm:mb-20 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12"
      >
        <p className="flex flex-shrink-0 items-baseline gap-3">
          <span className="stat-number text-5xl font-extrabold leading-none text-pirate-text sm:text-6xl">
            {open}
            <span className="text-pirate-muted">/{badges.length}</span>
          </span>
          <span className="text-base font-semibold text-pirate-muted">rozet açık</span>
        </p>
        {next && (
          <p className="text-base text-pirate-muted lg:flex-1">
            Sıradaki rozetin <span className="font-bold text-pirate-text">{next.achievement.name}</span>.{' '}
            {next.achievement.description}, şu an {next.current}/{next.target}.
          </p>
        )}
        {!loading && !user && (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:max-w-[26rem]">
            <p className="text-sm text-pirate-muted">Quiz, favori ve yorum rozetleri için hesabın olmalı.</p>
            <Link href="/login?from=/achievements" className="btn-gold min-h-12 flex-shrink-0">Giriş Yap</Link>
          </div>
        )}
      </section>

      <AchievementShowcase badges={badges} />
    </>
  )
}
