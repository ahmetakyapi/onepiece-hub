import type { DevilFruitEntry } from '@/types'

/* Şeytan Meyvesi çizimi. Portresi olmayan kullanıcının kartında ve meyve
   bölümlerinde boş kutu yerine durur. Her türün kendi zemin motifi var:
   Paramecia halka, Zoan pençe izi, Logia akıntı, Efsanevi ışık huzmesi,
   Kadim ammonit, Özel Paramecia damla. Kıvrımlar slug'dan türer, iki meyve
   aynı görünmez. `scene-dark` kutusunda kullanılır. */

type FruitType = DevilFruitEntry['type']

const TONE: Record<FruitType, string> = {
  Paramecia: '--fruit',
  Zoan: '--accent-lime',
  Logia: '--sea-light',
  'Mythical Zoan': '--accent-amber',
  'Ancient Zoan': '--accent-emerald',
  'Special Paramecia': '--accent-pink',
}

const round = (n: number) => Math.round(n * 10) / 10

function hash(text: string): number {
  let h = 7
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) % 9973
  return h
}

/** Merkezden dışa açılan kıvrım */
function spiral(cx: number, cy: number, radius: number, turns: number, start: number): string {
  const steps = Math.ceil(turns * 16)
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const a = start + t * turns * Math.PI * 2
    d += `${i === 0 ? 'M' : 'L'}${round(cx + Math.cos(a) * radius * t)} ${round(cy + Math.sin(a) * radius * t)}`
  }
  return d
}

function Motif({ type, color }: { type: FruitType; color: string }) {
  const line = { fill: 'none', stroke: color, strokeLinecap: 'round' as const }
  switch (type) {
    case 'Paramecia':
      return <g {...line} strokeWidth="3" opacity="0.28">{[105, 140, 178, 218, 260].map((r) => <circle key={r} cx="150" cy="170" r={r} />)}</g>
    case 'Zoan':
      return (
        <g fill={color} opacity="0.3">
          {[0, 72, 144, 216].map((x) => <path key={x} d={`M${x + 62} -10 Q${x + 26} 190 ${x - 34} 410 Q${x + 4} 190 ${x + 36} -10Z`} />)}
        </g>
      )
    case 'Logia':
      return (
        <g {...line} strokeWidth="9" opacity="0.26">
          {Array.from({ length: 11 }, (_, i) => i * 40 - 10).map((y) => (
            <path key={y} d={`M-20 ${y} C40 ${y - 44} 90 ${y + 44} 150 ${y} S260 ${y - 44} 320 ${y}`} />
          ))}
        </g>
      )
    case 'Mythical Zoan':
      return (
        <g fill={color} opacity="0.26">
          {Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * Math.PI * 2
            const w = 0.105
            return <path key={i} d={`M150 170 L${round(150 + Math.cos(a - w) * 420)} ${round(170 + Math.sin(a - w) * 420)} L${round(150 + Math.cos(a + w) * 420)} ${round(170 + Math.sin(a + w) * 420)}Z`} />
          })}
        </g>
      )
    case 'Ancient Zoan':
      return (
        <g {...line} opacity="0.3">
          <path d={spiral(150, 170, 290, 4.2, 0.6)} strokeWidth="12" />
          <path d={spiral(150, 170, 290, 4.2, 0.85)} strokeWidth="3" />
        </g>
      )
    case 'Special Paramecia':
      return (
        <g fill={color} opacity="0.28">
          {[[-6, 150], [38, 250], [84, 120], [130, 200], [178, 90], [222, 230], [268, 150]].map(([x, h]) => (
            <path key={x} d={`M${x} -10 V${h} a19 19 0 0 0 38 0 V-10Z`} />
          ))}
        </g>
      )
  }
}

/** `wide`: yatay kutuda meyve kırpılmasın diye kadraj daralır. */
export default function FruitArt({ type, seed, wide }: { type: FruitType; seed: string; wide?: boolean }) {
  const color = `rgb(var(${TONE[type]}))`
  const h = hash(seed)
  const tilt = (h % 17) - 8
  const turn = (h % 63) / 10
  const id = `fruit-${seed}`

  return (
    <svg viewBox={wide ? '0 25 300 275' : '0 0 300 400'} preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 h-full w-full bg-ocean-elevated">
      <defs>
        <clipPath id={id}>
          <path d="M150 104 C186 84 236 104 240 160 C244 218 202 262 150 266 C98 262 56 218 60 160 C64 104 114 84 150 104Z" />
        </clipPath>
      </defs>
      <rect width="300" height="400" fill={color} opacity="0.16" />
      <Motif type={type} color={color} />
      <g transform={`rotate(${tilt} 150 180)`}>
        <path d="M150 110 C146 84 152 66 172 60 C190 55 198 70 188 78 C181 83 173 76 178 71" fill="none" stroke="rgb(var(--haki))" strokeWidth="8" strokeLinecap="round" />
        <path d="M150 104 C130 74 96 70 78 84 C92 106 124 114 150 104Z" fill="rgb(var(--haki-deep))" />
        <g clipPath={`url(#${id})`}>
          <rect x="50" y="80" width="200" height="200" fill={color} />
          <g fill="none" stroke="rgb(var(--ocean-deep))" strokeWidth="6" strokeLinecap="round" opacity="0.62">
            <path d={spiral(112, 150, 34, 2.1, turn)} />
            <path d={spiral(188, 144, 32, 2, turn + 2)} />
            <path d={spiral(152, 212, 36, 2.2, turn + 4)} />
            <path d={spiral(70, 212, 26, 1.7, turn + 1)} />
            <path d={spiral(232, 208, 28, 1.8, turn + 3)} />
            <path d={spiral(150, 108, 20, 1.5, turn + 5)} />
          </g>
          <path d="M50 80 H140 C92 130 84 208 120 280 H50Z" fill="rgb(var(--ink))" opacity="0.14" />
          <path d="M250 80 C262 190 220 256 130 272 L250 290Z" fill="rgb(var(--ocean-deep))" opacity="0.28" />
        </g>
      </g>
    </svg>
  )
}
