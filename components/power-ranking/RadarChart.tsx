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

export type RadarSeries = { name: string; stats: PowerStats['stats']; color: string }

/** Altı özelliğin radarı; ikinci seri verilirse üst üste biner. */
export default function RadarChart({ series }: { series: readonly RadarSeries[] }) {
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`${series.map((s) => s.name).join(' ve ')} özellik grafiği`} className="mx-auto w-full max-w-[30rem]">
      {[25, 50, 75, 100].map((level) => (
        <polygon key={level} points={ring(() => level)} fill={level === 100 ? 'rgb(var(--ink) / 0.04)' : 'none'} stroke="rgb(var(--ink) / 0.18)" strokeWidth="1" />
      ))}
      {STAT_KEYS.map((key, i) => {
        const end = point(i, 100)
        const label = point(i, 119)
        const anchor = Math.abs(label.x - CX) < 4 ? 'middle' : label.x > CX ? 'start' : 'end'
        const nudge = anchor === 'middle' ? 0 : anchor === 'start' ? -10 : 10
        return (
          <g key={key}>
            <line x1={CX} y1={CY} x2={end.x} y2={end.y} stroke="rgb(var(--ink) / 0.14)" />
            <text x={label.x + nudge} y={label.y} textAnchor={anchor} dominantBaseline="middle" fontSize="13" fontWeight="600" fill="rgb(var(--pirate-text))">
              {key === 'devilFruit' ? 'Meyve' : statLabel(key)}
            </text>
          </g>
        )
      })}
      {series.map((s) => (
        <g key={s.name}>
          <polygon points={ring((i) => s.stats[STAT_KEYS[i]])} fill={s.color} fillOpacity="0.22" stroke={s.color} strokeWidth="2.5" strokeLinejoin="round" />
          {STAT_KEYS.map((key, i) => { const p = point(i, s.stats[key]); return <circle key={key} cx={p.x} cy={p.y} r="4" fill={s.color} /> })}
        </g>
      ))}
    </svg>
  )
}
