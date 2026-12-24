import CompassRose from './CompassRose'
import { generateJourneyPath, MAP_HEIGHT, MAP_WIDTH } from './map-data'

/* Zemin `--map-ground-*` token'ından gelir: sayfa zemininden ayrı, light
   temada da deniz gibi görünür. Şeritler tuvalin dışına taşar (`BLEED`):
   kamera uzaklaşınca kenarda boşluk kalmaz, `overflow-visible` gösterir. */
const BLEED = 1400
const WIDE = { x: -BLEED, width: MAP_WIDTH + BLEED * 2 }
const TALL = { y: -BLEED, height: MAP_HEIGHT + BLEED * 2 }

const SEAS = [
  { text: 'West Blue', x: 250, y: 150, fill: 'rgb(var(--accent-orange))' },
  { text: 'North Blue', x: 860, y: 150, fill: 'rgb(var(--accent-cyan))' },
  { text: 'South Blue', x: 250, y: 580, fill: 'rgb(var(--accent-lime))' },
  { text: 'East Blue', x: 860, y: 675, fill: 'rgb(var(--sea))' },
]

/* Kıyı şeridi: aynı lekeden üç ölçek, elle konumlanmış küçük adalar */
const ISLE = 'M-26,4 C-30,-10 -12,-18 0,-16 C14,-20 30,-10 26,2 C30,14 10,18 -2,15 C-14,20 -28,16 -26,4 Z'
const ISLES = [
  [120, 90, 1.5, 12], [330, 210, 1, 80], [405, 95, 1.8, -20], [90, 215, 0.9, 40],
  [640, 95, 1.3, 30], [1010, 90, 1.9, -10], [1120, 205, 1, 60], [745, 215, 0.8, 0],
  [110, 520, 1.7, 25], [385, 560, 1.4, -35], [300, 655, 1, 10], [420, 480, 0.8, 70],
  [700, 660, 1.1, 15], [1130, 640, 1.5, -25],
] as const

export default function MapCanvas() {
  return (
    <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
      <defs>
        <pattern id="map-swell" width="80" height="40" patternUnits="userSpaceOnUse">
          <path d="M0,20 Q20,10 40,20 Q60,30 80,20" fill="none" stroke="rgb(var(--sea) / 0.14)" strokeWidth="1" />
        </pattern>
        <pattern id="map-graticule" width="100" height="100" patternUnits="userSpaceOnUse">
          <path d="M100,0 H0 V100" fill="none" stroke="rgb(var(--sea) / 0.16)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect {...WIDE} {...TALL} fill="rgb(var(--map-ground-inner))" />
      <rect {...WIDE} {...TALL} fill="url(#map-swell)" />
      <rect {...WIDE} {...TALL} fill="url(#map-graticule)" />

      {/* Calm Belt kuşakları ve aralarında Grand Line */}
      <rect {...WIDE} y="230" height="240" fill="rgb(var(--accent-silver) / 0.12)" />
      <rect {...WIDE} y="280" height="140" fill="rgb(var(--gold) / 0.16)" />
      <path d={`M${-BLEED},280 H${MAP_WIDTH + BLEED} M${-BLEED},420 H${MAP_WIDTH + BLEED}`} stroke="rgb(var(--gold) / 0.55)" strokeWidth="1.5" strokeDasharray="14 8" />

      {ISLES.map(([x, y, s, r]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
          <path d={ISLE} transform="scale(1.35)" fill="rgb(var(--sea) / 0.12)" />
          <path d={ISLE} fill="rgb(var(--accent-lime) / 0.28)" stroke="rgb(var(--accent-lime) / 0.5)" strokeWidth="1" />
        </g>
      ))}

      {/* Red Line: iki kıyısı kırık kıta */}
      <path
        d={`M492,${-BLEED} V-20 L486,60 L496,130 L484,210 L495,290 L486,360 L497,440 L485,520 L494,610 L488,720 V${MAP_HEIGHT + BLEED} H532 V720 L526,640 L536,560 L524,480 L535,400 L525,320 L537,240 L526,160 L534,80 L528,-20 V${-BLEED} Z`}
        fill="rgb(var(--luffy) / 0.42)"
        stroke="rgb(var(--luffy) / 0.8)"
        strokeWidth="1.5"
      />

      <g fontFamily="var(--font-sans)" fontWeight="800">
        {SEAS.map((s) => (
          <text key={s.text} x={s.x} y={s.y} textAnchor="middle" fontSize="44" letterSpacing="-1" fill={s.fill} opacity="0.55">
            {s.text}
          </text>
        ))}
        <text x="516" y="600" textAnchor="middle" fontSize="20" fill="rgb(var(--luffy))" transform="rotate(-90 516 600)">Red Line</text>
        <text x="600" y="262" fontSize="18" fill="rgb(var(--pirate-muted))">Calm Belt</text>
      </g>

      <path d={generateJourneyPath()} fill="none" stroke="rgb(var(--gold))" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
      <CompassRose x={1125} y={95} />
    </svg>
  )
}
