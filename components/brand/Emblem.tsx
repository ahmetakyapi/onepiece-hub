/* Her konunun kendi çizimi. Üç yerde aynı çizim: sayfa başı, rota perdesi ve
   o sayfaya götüren kart. Çizgi `currentColor`, dolgu güneş altını; hareketi
   `app/cards.css` → `.e-*`. */

const SUN = 'rgb(var(--sun))'
const RED = 'rgb(var(--luffy))'

const SWORD = 'M22 74 66 22l8-4-2 9-46 51ZM18 66l14 13M20 76l-6 7'
const POSTER = (
  <g className="e-swing">
    <path className="e-fill" d="M24 16h48v64H24Z" fill={SUN} stroke="none" />
    <path className="e-line" pathLength={1} d="M24 16h48v64H24Z" />
    <path className="e-line" pathLength={1} d="M34 26h28M32 34h32v24H32ZM38 66h20M34 73h28" />
    <circle cx="48" cy="45" r="6" />
  </g>
)

const ART = {
  ship: (
    <>
      <g className="e-bob">
        <path className="e-fill" d="M49 18c17 5 23 17 21 34H49Z" fill={SUN} stroke="none" />
        <path className="e-line" pathLength={1} d="M48 60V12M49 18c17 5 23 17 21 34H49M47 24c-13 4-19 13-19 28h19M14 60h68c-4 13-14 19-34 19S18 73 14 60Z" />
        <path className="e-fill" d="M48 12l-12 4 12 5Z" fill={RED} stroke="none" />
      </g>
      <path className="e-line" pathLength={1} d="M6 85q10-6 21 0t21 0 21 0 21 0" />
    </>
  ),
  hat: (
    <g className="e-bob">
      <path className="e-fill" d="M24 58c0-24 9-36 24-36s24 12 24 36c14 1 19 4 19 7 0 6-19 10-43 10S5 71 5 65c0-3 5-6 19-7Z" fill={SUN} stroke="none" />
      <path className="e-fill" d="M24 47c15 6 33 6 48 0v11c-15 6-33 6-48 0Z" fill={RED} stroke="none" />
      <path className="e-line" pathLength={1} d="M24 58c0-24 9-36 24-36s24 12 24 36c14 1 19 4 19 7 0 6-19 10-43 10S5 71 5 65c0-3 5-6 19-7Z" />
    </g>
  ),
  flag: (
    <>
      <path className="e-line" pathLength={1} d="M18 10v78" />
      <g className="e-swing">
        <path className="e-line" pathLength={1} d="M18 16c16-7 28 7 44 2 7-2 13-3 20-2v42c-15-3-20 6-36 4-12-2-18-5-28-1Z" />
        <path d="M34 28l28 22M62 28 34 50" />
        <path className="e-fill" d="M48 24c10 0 14 6 14 13 0 5-3 7-6 8v6H40v-6c-3-1-6-3-6-8 0-7 4-13 14-13Z" fill={SUN} />
        <path d="M43 38v1M53 38v1M46 51v-4M50 51v-4" strokeWidth="4" />
      </g>
    </>
  ),
  poster: POSTER,
  pen: (
    <>
      {POSTER}
      <path className="e-fill" d="M88 42 66 68l-9 5 3-10 22-26Z" fill={RED} />
    </>
  ),
  bars: (
    <>
      <path className="e-pulse" d="M14 56h18v28H14Z" />
      <path className="e-pulse" style={{ '--w': '0.3s' } as React.CSSProperties} d="M39 34h18v50H39Z" fill={SUN} />
      <path className="e-pulse" style={{ '--w': '0.6s' } as React.CSSProperties} d="M64 46h18v38H64Z" />
      <path className="e-line" pathLength={1} d="M38 24l-3-13 7 5 6-8 6 8 7-5-3 13Z" />
    </>
  ),
  fruit: (
    <g className="e-bob">
      <path className="e-fill" d="M48 32c12-8 32 0 32 24S64 86 48 86 16 80 16 56s20-32 32-24Z" fill={SUN} stroke="none" />
      <path className="e-line" pathLength={1} d="M48 32c12-8 32 0 32 24S64 86 48 86 16 80 16 56s20-32 32-24ZM48 32c-2-11 2-20 11-22 7-1 10 6 5 9" />
      <path className="e-line" pathLength={1} d="M36 52a6 6 0 1 0-6-6M36 52a11 11 0 0 1-11-9M62 50a6 6 0 1 1 6 7M62 50a11 11 0 0 0-6 11M46 74a6 6 0 1 0-5-9M46 74a11 11 0 0 0 11-7" />
    </g>
  ),
  rings: (
    <>
      <circle className="e-ring" cx="48" cy="48" r="38" />
      <circle className="e-ring" style={{ animationDelay: '-1s' }} cx="48" cy="48" r="38" />
      <circle className="e-line" pathLength={1} cx="48" cy="48" r="24" />
      <circle className="e-fill" cx="48" cy="48" r="13" fill={SUN} />
    </>
  ),
  slash: (
    <>
      <path className="e-fill" d="M14 78C28 40 50 20 84 12 62 32 44 52 14 78Z" fill={SUN} stroke="none" />
      <path className="e-line" pathLength={1} d="M14 78C28 40 50 20 84 12 62 32 44 52 14 78Z" />
      <path className="e-line" pathLength={1} d="M30 86c20-14 38-30 52-50" />
      <path className="e-line" pathLength={1} d="M54 86c12-8 22-18 30-30" />
    </>
  ),
  swords: (
    <>
      <path className="e-hit-l" d={SWORD} fill={SUN} />
      <g transform="matrix(-1 0 0 1 96 0)"><path className="e-hit-l" d={SWORD} /></g>
    </>
  ),
  book: (
    <>
      <path className="e-fill" d="M48 28c10-9 24-9 36-6v50c-12-3-26-3-36 6Z" fill={SUN} stroke="none" />
      <path className="e-line" pathLength={1} d="M48 28c-10-9-24-9-36-6v50c12-3 26-3 36 6 10-9 24-9 36-6V22c-12-3-26-3-36 6ZV78" />
      <path className="e-line" pathLength={1} d="M21 36c7-1 13 0 18 3M21 48c7-1 13 0 18 3M57 39c5-3 11-4 18-3M57 51c5-3 11-4 18-3" />
    </>
  ),
  compass: (
    <>
      <circle className="e-line" pathLength={1} cx="48" cy="48" r="38" />
      <path d="M48 14v6M48 76v6M14 48h6M76 48h6" />
      <g className="e-needle">
        <path d="M48 22l9 26H39Z" fill={SUN} />
        <path d="M48 74l9-26H39Z" />
      </g>
    </>
  ),
  hourglass: (
    <g className="e-turn">
      <path className="e-fill" d="M32 76c4-12 10-16 16-18 6 2 12 6 16 18Z" fill={SUN} stroke="none" />
      <path className="e-line" pathLength={1} d="M22 12h52M22 84h52M28 12c0 20 8 28 18 36-10 8-18 16-18 36M68 12c0 20-8 28-18 36 10 8 18 16 18 36" />
    </g>
  ),
  question: (
    <g className="e-bob">
      <path className="e-fill" d="M18 14h60a6 6 0 0 1 6 6v42a6 6 0 0 1-6 6H46L30 84V68H18a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6Z" fill={SUN} />
      <path className="e-line" pathLength={1} d="M38 32c1-7 6-10 11-9 7 1 10 8 6 13-3 4-7 4-7 10" strokeWidth="4.5" />
      <path d="M48 56v.5" strokeWidth="6" />
    </g>
  ),
  medal: (
    <g className="e-swing">
      <path className="e-line" pathLength={1} d="M30 10l12 30M66 10 54 40M30 10h36" />
      <circle className="e-fill" cx="48" cy="62" r="23" fill={SUN} />
      <path className="e-line" pathLength={1} d="M48 49l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z" />
    </g>
  ),
  radar: (
    <>
      <path className="e-line" pathLength={1} d="M48 10l33 19v38L48 86 15 67V29Z" />
      <path className="e-fill" d="M48 20l21 16 4 26-25 10-17-14-4-20Z" fill={SUN} />
      <path d="M48 10v76M15 29l66 38M81 29 15 67" strokeWidth="1.5" opacity="0.5" />
    </>
  ),
  route: (
    <>
      <path className="e-line" pathLength={1} d="M14 80c18 4 30-4 26-16s-14-18 2-24 26 6 30-14" />
      <circle className="e-fill" cx="14" cy="80" r="6" fill={SUN} />
      <g className="e-swing"><path className="e-fill" d="M72 26V8l16 6-16 7" fill={RED} /></g>
    </>
  ),
  scales: (
    <>
      <path className="e-line" pathLength={1} d="M48 14v70M32 84h32" />
      <g className="e-swing">
        <path className="e-line" pathLength={1} d="M16 26h64M20 26 8 54M20 26l12 28M76 26 64 54M76 26l12 28" />
        <path className="e-fill" d="M6 54h28c-1 9-7 13-14 13S7 63 6 54Z" fill={SUN} />
        <path className="e-fill" d="M62 54h28c-1 9-7 13-14 13s-13-4-14-13Z" fill={SUN} />
      </g>
      <circle cx="48" cy="14" r="5" fill={RED} />
    </>
  ),
  spyglass: (
    <g className="e-swing">
      <path className="e-fill" d="M10 56 34 42l12 21-24 14Z" fill={SUN} stroke="none" />
      <path className="e-line" pathLength={1} d="M10 56 34 42l12 21-24 14ZM37 45l22-13 9 16-22 13M62 35l17-10 6 11-17 10" />
      <path className="e-line" pathLength={1} d="M50 60 38 88M52 59l14 29" />
    </g>
  ),
  bottle: (
    <>
      <g className="e-bob">
        <path className="e-fill" d="M40 36h20l4 26H36Z" fill={SUN} stroke="none" />
        <path className="e-line" pathLength={1} d="M42 10h14v14c0 6 14 8 14 22v22c0 5-3 8-8 8H36c-5 0-8-3-8-8V46c0-14 14-16 14-22Z" />
        <path className="e-line" pathLength={1} d="M42 46h15M41 54h16" />
        <path className="e-fill" d="M43 5h12v8H43Z" fill={RED} />
      </g>
      <path className="e-line" pathLength={1} d="M6 87q10-6 21 0t21 0 21 0 21 0" />
    </>
  ),
  anchor: (
    <g className="e-swing">
      <circle className="e-fill" cx="48" cy="18" r="8" fill={SUN} />
      <path className="e-line" pathLength={1} d="M48 26v58M32 38h32M14 56c2 18 16 28 34 28s32-10 34-28M14 56l-5 10M14 56l10 6M82 56l5 10M82 56l-10 6" />
    </g>
  ),
}

export type EmblemName = keyof typeof ART

/** Sayfa yolundan çizim: perde ve kartlar aynı eşlemeyi okur. */
const BY_ROUTE: Record<string, EmblemName> = {
  arcs: 'ship', sagas: 'book', characters: 'hat', crews: 'flag', bounties: 'poster', power: 'bars',
  'devil-fruits': 'fruit', haki: 'rings', techniques: 'slash', vs: 'scales', battles: 'swords', world: 'compass',
  timeline: 'hourglass', quiz: 'question', achievements: 'medal', 'power-ranking': 'radar',
  'wanted-poster': 'pen', guide: 'route', explore: 'spyglass', about: 'bottle', login: 'anchor', profile: 'anchor',
}
export const emblemFor = (path: string): EmblemName => BY_ROUTE[path.split('/')[1] ?? ''] ?? 'ship'

export default function Emblem({ name, className }: { name: EmblemName; className?: string }) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={`emblem ${className ?? ''}`}>
      {ART[name]}
    </svg>
  )
}
