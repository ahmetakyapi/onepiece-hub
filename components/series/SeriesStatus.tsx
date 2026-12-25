'use client'

import Link from '@/components/ui/Link'
import {
  SERIES_STATUS, WATCHABLE_THROUGH,
  getDaysUntil, getStatusFreshness, type SeriesTrack,
} from '@/lib/constants/series-status'

const TRACKS: readonly SeriesTrack[] = [SERIES_STATUS.onePace, SERIES_STATUS.anime, SERIES_STATUS.manga]

function nextLabel(track: SeriesTrack) {
  const days = getDaysUntil(track.nextReleaseISO)
  if (!track.next || days === null) return null
  return `Sıradaki: ${track.next}, ${days === 0 ? 'bugün' : days === 1 ? 'yarın' : `${days} gün sonra`}`
}

/* Serinin bugünü. Veri `lib/constants/series-status.ts`te elle güncellenir;
   tarih görünür ki eskiyen bilgi belli olsun. */
export default function SeriesStatus() {
  return (
    <section className="pb-28 pt-28 sm:pb-40 sm:pt-40">
      <div className="max-w-xl">
        <h2 className="fx-left text-3xl font-bold text-pirate-text sm:text-[2.75rem] sm:leading-[1.1]">Seri Nerede?</h2>
        <p className="mt-3 text-base text-pirate-muted sm:text-lg">
          Hikâye {SERIES_STATUS.currentArcName} adasında sürüyor. Buradan{' '}
          <Link href={`/arcs/${WATCHABLE_THROUGH.arcSlug}`} className="font-semibold text-pirate-text underline decoration-ink/25 underline-offset-4 hover:decoration-current">
            {WATCHABLE_THROUGH.arcName}
          </Link>{' '}
          arc&apos;ının sonuna kadar izleyebilirsin.
        </p>
      </div>
      <dl className="fx-rise fx-row mt-12 grid gap-3 sm:grid-cols-3 sm:gap-5">
        {TRACKS.map((t) => {
          const next = nextLabel(t)
          return (
            <div key={t.label} className="card card-pad">
              <dt className="text-base text-pirate-muted">{t.label}</dt>
              <dd className="mt-2">
                <p className="text-2xl font-bold tabular-nums tracking-[-0.02em] text-pirate-text">{t.current}</p>
                <p className="mt-2 text-base text-pirate-muted">{t.context}</p>
                {next && <p suppressHydrationWarning className="mt-1 text-base text-pirate-muted">{next}</p>}
              </dd>
            </div>
          )
        })}
      </dl>
      <p suppressHydrationWarning className="mt-10 text-sm text-pirate-muted">{getStatusFreshness()}</p>
    </section>
  )
}
