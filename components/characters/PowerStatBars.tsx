import { STAT_LABELS, type PowerStats } from '@/lib/constants/power-levels'

/** Altı özelliğin çubuk dökümü ve genel puan. Çubuk `scaleX` ile çizilir. */
export default function PowerStatBars({ power }: { power: PowerStats }) {
  const rows = Object.entries(power.stats) as [keyof PowerStats['stats'], number][]
  return (
    <div>
      <p className="flex items-baseline gap-2">
        <span className="stat-number text-5xl font-extrabold leading-none text-gold">{power.overall}</span>
        <span className="text-sm text-pirate-muted">genel güç, 100 üzerinden</span>
      </p>
      <dl className="mt-6 space-y-3.5">
        {rows.map(([key, value]) => {
          const meta = STAT_LABELS[key]
          return (
            <div key={key}>
              <div className="flex items-baseline justify-between text-sm">
                <dt className="font-semibold text-pirate-text">{meta.label}</dt>
                <dd className="font-mono tabular-nums text-pirate-text">{value === 0 ? 'Yok' : value}</dd>
              </div>
              <div aria-hidden className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink/10">
                <div className="h-full origin-left rounded-full" style={{ backgroundColor: meta.color, transform: `scaleX(${value / 100})` }} />
              </div>
            </div>
          )
        })}
      </dl>
    </div>
  )
}
