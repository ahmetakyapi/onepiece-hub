import type { DevilFruitEntry } from '@/types'

/* Şeytan Meyvesi çizimi: düz zeminde tek meyve. Biçim ve renk türden,
   kıvrımlar slug'dan gelir. Kutusu `.still`. */

type FruitType = DevilFruitEntry['type']

const SHAPE: Record<FruitType, { tone: string; body: string }> = {
  /* Elma */
  Paramecia: { tone: '--fruit', body: 'M150 104C186 84 236 104 240 160C244 218 202 262 150 266C98 262 56 218 60 160C64 104 114 84 150 104Z' },
  /* Armut */
  Logia: { tone: '--sea-light', body: 'M150 98C182 98 188 130 202 156C246 204 224 270 150 270C76 270 54 204 98 156C112 130 118 98 150 98Z' },
  /* Yassı kabak */
  Zoan: { tone: '--accent-lime', body: 'M150 120C196 92 256 124 254 184C252 238 206 262 150 262C94 262 48 238 46 184C44 124 104 92 150 120Z' },
  /* Şeftali: altı sivri */
  'Mythical Zoan': { tone: '--accent-amber', body: 'M150 108C190 82 244 112 240 168C236 214 196 246 166 264Q150 273 134 264C104 246 64 214 60 168C56 112 110 82 150 108Z' },
  /* Kavun */
  'Ancient Zoan': { tone: '--accent-emerald', body: 'M150 102C212 102 246 140 246 186C246 234 208 266 150 266C92 266 54 234 54 186C54 140 88 102 150 102Z' },
  /* Uzun meyve */
  'Special Paramecia': { tone: '--accent-pink', body: 'M150 100C196 96 216 134 214 184C212 238 188 274 150 274C112 274 88 238 86 184C84 134 104 96 150 100Z' },
}

const round = (n: number) => Math.round(n * 10) / 10

function hash(text: string): number {
  let h = 7
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) % 9973
  return h
}

/** Merkezden dışa açılan kıvrım */
function spiral(cx: number, cy: number, radius: number, turns: number, start: number): string {
  const steps = Math.ceil(turns * 30)
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const a = start + t * turns * Math.PI * 2
    d += `${i === 0 ? 'M' : 'L'}${round(cx + Math.cos(a) * radius * t)} ${round(cy + Math.sin(a) * radius * t)}`
  }
  return d
}

export default function FruitArt({ type, seed }: { type: FruitType; seed: string }) {
  const { tone, body } = SHAPE[type]
  const h = hash(seed)
  const tilt = (h % 17) - 8
  const turn = (h % 63) / 10
  const id = `fruit-${seed}`

  return (
    <svg viewBox="20 38 260 260" aria-hidden className="absolute inset-0 h-full w-full p-[14%]">
      <defs><clipPath id={id}><path d={body} /></clipPath></defs>
      <g transform={`rotate(${tilt} 150 180)`}>
        <path d="M150 116C146 84 152 66 172 60C190 55 198 70 188 78C181 83 173 76 178 71" fill="none" stroke="rgb(var(--haki))" strokeWidth="7" strokeLinecap="round" />
        <g clipPath={`url(#${id})`}>
          <rect x="40" y="70" width="220" height="220" fill={`rgb(var(${tone}))`} />
          <g fill="none" stroke="rgb(var(--ocean-deep))" strokeWidth="6" strokeLinecap="round" opacity="0.5">
            <path d={spiral(112, 156, 34, 2.1, turn)} />
            <path d={spiral(188, 150, 32, 2, turn + 2)} />
            <path d={spiral(152, 218, 36, 2.2, turn + 4)} />
            <path d={spiral(74, 214, 26, 1.7, turn + 1)} />
            <path d={spiral(228, 212, 28, 1.8, turn + 3)} />
            <path d={spiral(150, 114, 20, 1.5, turn + 5)} />
          </g>
        </g>
      </g>
    </svg>
  )
}
