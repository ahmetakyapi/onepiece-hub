'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from '@/components/ui/Link'
import { useAuth } from '@/hooks/useAuth'
import { useWatchedEpisodes } from '@/hooks/useWatchedEpisodes'
import { ARCS } from '@/lib/constants/arcs'
import PageHero from '@/components/wiki/PageHero'
import Section from '@/components/related/Section'
import BadgeList from './BadgeList'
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
  const earned = badges.filter((b) => b.unlocked)
  const remaining = getClosest(badges, badges.length)

  return (
    <main className="page">
      <PageHero emblem="medal" title="Başarımlar" meta={`${badges.length} rozet`} description={earned.length > 0 ? `${earned.length} tanesi sende.` : 'İzledikçe, quiz çözdükçe ve yorum yazdıkça açılırlar.'}>
        {!loading && !user && (
          <>
            <Link href="/login?from=/achievements" className="btn-gold">Giriş Yap</Link>
            <p className="text-sm text-pirate-muted">Quiz, favori ve yorum rozetleri hesap ister.</p>
          </>
        )}
      </PageHero>

      {earned.length > 0 && <Section title="Kazandıkların" className="!mt-0"><BadgeList badges={earned} /></Section>}
      {remaining.length > 0 && <Section title="Kalanlar" className={earned.length === 0 ? '!mt-0' : undefined}><BadgeList badges={remaining} /></Section>}
    </main>
  )
}
