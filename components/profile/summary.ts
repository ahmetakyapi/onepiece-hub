import { ARCS } from '@/lib/constants/arcs'
import { SITE_STATS, durationToSeconds } from '@/lib/constants/stats'

const DAY = 86_400_000

/** Yerel takvim günü: UTC'ye çevirmek gece izlenen bölümü düne yazıyordu */
const dayKey = (date: Date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`

/** Bugüne (ya da düne) uzanan kesintisiz izleme günü sayısı */
export function getStreak(dates: readonly string[]): number {
  const days = new Set(dates.map((d) => dayKey(new Date(d))))
  const start = days.has(dayKey(new Date())) ? 0 : 1
  let streak = 0
  while (days.has(dayKey(new Date(Date.now() - (start + streak) * DAY)))) streak++
  return streak
}

/** İzlenen bölümlerin toplam süresi, saat */
export function getHours(watched: ReadonlySet<string>): number {
  const seconds = ARCS.flatMap((a) => a.episodes)
    .filter((ep) => watched.has(ep.slug))
    .reduce((sum, ep) => sum + (durationToSeconds(ep.duration) || SITE_STATS.avgEpisodeMinutes * 60), 0)
  return Math.round(seconds / 3600)
}
