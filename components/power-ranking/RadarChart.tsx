import { STAT_KEYS, statLabel } from '@/components/power/roster'
import type { PowerStats } from '@/lib/constants/power-levels'

const WIDTH = 360
const HEIGHT = 320
const CX = WIDTH / 2
const CY = HEIGHT / 2
const RADIUS = 108

const round = (n: number) => Math.round(n * 10) / 10

function point(index: number, value: number) {
  const angle = (index / STAT_KEYS.length) * Math.PI * 2 - Math.PI / 2
  const r = (value / 100) * RADIUS
  return { x: round(CX + r * Math.cos(angle)), y: round(CY + r * Math.sin(angle)) }
}

const ring = (value: (i: number) => number) =>
  STAT_KEYS.map((_, i) => { const p = point(i, value(i)); return `${p.x},${p.y}` }).join(' ')

/** Altı özelliğin radarı: nötr iki halka, tek altın alan. */
export default function RadarChart({ name, stats }: { name: string; stats: PowerStats['stats'] }) {
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`${name} özellik grafiği`} className="mx-auto my-4 w-full max-w-[28rem]">
      {[50, 100].map((level) => (
        <polygon key={level} points={ring(() => level)} fill="none" stroke="rgb(var(--ink) / 0.16)" strokeWidth="1" />
      ))}
      {STAT_KEYS.map((key, i) => {
        const label = point(i, 119)
        const anchor = Math.abs(label.x - CX) < 4 ? 'middle' : label.x > CX ? 'start' : 'end'
        const nudge = anchor === 'middle' ? 0 : anchor === 'start' ? -10 : 10
        return (
          <text key={key} x={label.x + nudge} y={label.y} textAnchor={anchor} dominantBaseline="middle" fontSize="14" fill="rgb(var(--pirate-muted))">
            {key === 'devilFruit' ? 'Meyve' : statLabel(key)}
          </text>
        )
      })}
      <polygon className="draw-now" points={ring((i) => stats[STAT_KEYS[i]])} fill="rgb(var(--gold) / 0.18)" stroke="rgb(var(--gold))" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}
