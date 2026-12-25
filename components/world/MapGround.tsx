import { generateJourneyPath, MAP_HEIGHT, MAP_POSITIONS, MAP_WIDTH } from './map-data'

const ISLE = 'M-26,4 C-30,-10 -12,-18 0,-16 C14,-20 30,-10 26,2 C30,14 10,18 -2,15 C-14,20 -28,16 -26,4 Z'

const LABELS = [
  { text: 'West Blue', x: 22, y: 13 },
  { text: 'North Blue', x: 73, y: 13 },
  { text: 'New World', x: 22, y: 30 },
  { text: 'Grand Line', x: 73, y: 30 },
  { text: 'South Blue', x: 22, y: 83 },
  { text: 'East Blue', x: 91, y: 93 },
]

const SWELLS = [70, 190, 640, 790]

/** Haritanın zemini: salınan deniz, Grand Line kuşağı, Red Line, adalar ve yol;
 *  geminin geçtiği yol altın. Kutu
 *  hangi orandaysa ona yayılır (`preserveAspectRatio="none"`), yazılar bu
 *  yüzden SVG'de değil. */
export default function MapGround({ reached }: { reached: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {SWELLS.map((y, i) => (
          <path key={y} className="map-swell" style={{ animationDelay: `${i * -2.3}s` }} d={`M-80 ${y} q30 -14 60 0 ${"t60 0 ".repeat(24)}`} fill="none" stroke="rgb(var(--ink) / 0.09)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        ))}
        <rect y="290" width={MAP_WIDTH} height="250" fill="rgb(var(--ink) / 0.04)" />
        <path
          d="M512,0 L518,70 L508,150 L516,230 L507,310 L517,400 L508,480 L516,570 L510,650 L517,740 L511,860 H550 L545,770 L553,680 L543,600 L552,510 L544,430 L553,340 L545,260 L552,180 L544,90 L550,0 Z"
          fill="rgb(var(--ink) / 0.1)"
        />
        {Object.entries(MAP_POSITIONS).map(([slug, { x, y }], i) => (
          <path key={slug} d={ISLE} transform={`translate(${x} ${y}) rotate(${i * 67}) scale(${1 + (i % 3) * 0.15})`} fill="rgb(var(--ink) / 0.09)" />
        ))}
        <path d={generateJourneyPath()} fill="none" stroke="rgb(var(--ink) / 0.22)" strokeWidth="1.5" strokeDasharray="1 6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path d={generateJourneyPath(reached)} fill="none" stroke="rgb(var(--sun))" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      {LABELS.map((l) => (
        <span key={l.text} className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-base font-semibold text-pirate-muted" style={{ left: `${l.x}%`, top: `${l.y}%` }}>
          {l.text}
        </span>
      ))}
    </div>
  )
}
