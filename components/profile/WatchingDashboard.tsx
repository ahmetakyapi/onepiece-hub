'use client'

import { useMemo } from 'react'
import { cn } from '@/lib/utils'
import { ARCS } from '@/lib/constants/arcs'
import { SAGAS } from '@/lib/constants/sagas'
import { SITE_STATS, durationToSeconds } from '@/lib/constants/stats'

type Props = {
  watched: ReadonlySet<string>
  /** İzleme tarihleri, ISO */
  dates: string[]
  completedArcs: number
}

const DAY = 86_400_000
const WEEKS = 18

/** Yerel takvim günü: UTC'ye çevirmek gece izlenen bölümü düne yazıyordu */
function dayKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function getStreak(days: Set<string>): number {
  const start = days.has(dayKey(new Date())) ? 0 : 1
  let streak = 0
  while (days.has(dayKey(new Date(Date.now() - (start + streak) * DAY)))) streak++
  return streak
}

/** Pazartesi başlayan haftalar, eskiden yeniye */
function buildWeeks(counts: Map<string, number>) {
  const today = new Date()
  const sinceMonday = (today.getDay() + 6) % 7
  const total = (WEEKS - 1) * 7 + sinceMonday + 1
  const days = Array.from({ length: total }, (_, i) => {
    const date = new Date(today.getTime() - (total - 1 - i) * DAY)
    return { date, count: counts.get(dayKey(date)) ?? 0 }
  })
  return Array.from({ length: WEEKS }, (_, w) => days.slice(w * 7, w * 7 + 7))
}

function tone(count: number): string {
  if (count === 0) return 'bg-pirate-border/60'
  if (count <= 2) return 'bg-gold/40'
  if (count <= 5) return 'bg-gold/70'
  return 'bg-gold'
}

export default function WatchingDashboard({ watched, dates, completedArcs }: Props) {
  const { seconds, sagas } = useMemo(() => {
    let total = 0
    const rows = SAGAS.map((saga) => {
      const episodes = ARCS.filter((a) => a.saga === saga.slug).flatMap((a) => a.episodes)
      const seen = episodes.filter((ep) => watched.has(ep.slug))
      total += seen.reduce((sum, ep) => sum + (durationToSeconds(ep.duration) || SITE_STATS.avgEpisodeMinutes * 60), 0)
      return { slug: saga.slug, name: saga.name, seen: seen.length, total: episodes.length }
    })
    return { seconds: total, sagas: rows }
  }, [watched])

  const { weeks, streak, activeDays } = useMemo(() => {
    const counts = new Map<string, number>()
    for (const d of dates) {
      const key = dayKey(new Date(d))
      counts.set(key, (counts.get(key) ?? 0) + 1)
    }
    return { weeks: buildWeeks(counts), streak: getStreak(new Set(counts.keys())), activeDays: counts.size }
  }, [dates])

  const percent = Math.min(100, Math.round((watched.size / SITE_STATS.episodes) * 100))
  const hours = Math.round(seconds / 3600)

  return (
    <section aria-labelledby="progress-title" className="grid grid-cols-1 overflow-hidden rounded-3xl border border-pirate-border bg-ocean-surface lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="p-5 sm:p-8 lg:p-10">
        <h2 id="progress-title" className="text-xl font-extrabold text-pirate-text sm:text-2xl">İlerlemen</h2>

        <p className="mt-5 flex items-baseline gap-3">
          <span className="stat-number text-7xl font-extrabold leading-none text-pirate-text sm:text-8xl">{watched.size}</span>
          <span className="text-lg text-pirate-muted">/ {SITE_STATS.episodes} bölüm</span>
        </p>
        <div className="mt-6 flex items-center gap-4">
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-pirate-border/60">
            <div className="h-full origin-left rounded-full bg-gold" style={{ transform: `scaleX(${percent / 100})` }} />
          </div>
          <span className="stat-number text-lg font-extrabold text-pirate-text">%{percent}</span>
        </div>

        <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-pirate-border pt-6">
          {[
            { label: 'Saat', value: hours },
            { label: 'Biten arc', value: completedArcs },
            { label: 'Gün seri', value: streak },
          ].map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-pirate-muted">{s.label}</dt>
              <dd className="stat-number text-3xl font-extrabold leading-none text-pirate-text sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8">
          <h3 className="text-base font-bold text-pirate-text">Son {WEEKS} hafta</h3>
          <div className="mt-3 flex gap-1" role="img" aria-label={`Toplam ${activeDays} farklı günde bölüm izledin.`}>
            {weeks.map((week) => (
              <div key={dayKey(week[0].date)} className="flex flex-1 flex-col gap-1">
                {week.map((day) => (
                  <span
                    key={dayKey(day.date)}
                    title={`${day.date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })}: ${day.count} bölüm`}
                    className={cn('aspect-square w-full rounded-[3px]', tone(day.count))}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-pirate-border p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
        <h3 className="text-xl font-extrabold text-pirate-text sm:text-2xl">Saga Saga</h3>
        <ol className="mt-5 space-y-[1.15rem]">
          {sagas.map((s) => {
            const done = s.seen === s.total
            return (
              <li key={s.slug}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-base font-semibold text-pirate-text">{s.name}</span>
                  <span className={cn('stat-number text-sm font-semibold', done ? 'text-haki-deep' : 'text-pirate-muted')}>
                    {done ? 'Bitti' : `${s.seen}/${s.total}`}
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-pirate-border/60">
                  <div
                    className={cn('h-full origin-left rounded-full', done ? 'bg-haki' : 'bg-sea')}
                    style={{ transform: `scaleX(${s.seen / s.total})` }}
                  />
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
