import { STAT_LABELS, type PowerStats } from '@/lib/constants/power-levels'

/** Altı özelliğin tek renk çubuk dökümü. */
export default function PowerStatBars({ power }: { power: PowerStats }) {
  const rows = Object.entries(power.stats) as [keyof PowerStats['stats'], number][]
  return (
    <dl className="space-y-4">
      {rows.map(([key, value]) => (
        <div key={key}>
          <div className="flex items-baseline justify-between text-base">
            <dt className="text-pirate-muted">{STAT_LABELS[key].label}</dt>
            <dd className="font-semibold tabular-nums text-pirate-text">{value === 0 ? 'Yok' : value}</dd>
          </div>
          <div aria-hidden className="mt-2 h-1 overflow-hidden rounded-full bg-ink/10">
            <div className="h-full rounded-full bg-pirate-text" style={{ width: `${value}%` }} />
          </div>
        </div>
      ))}
    </dl>
  )
}
