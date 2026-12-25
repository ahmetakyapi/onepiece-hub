/* Kayan üç dalga. En öndeki sayfa zeminiyle aynı renk: kahraman sayfaya
   düz çizgiyle değil denizle bağlanır. Yol iki kez döner, kayma dikişsiz. */
const WAVE = 'M0 24 Q75 0 150 24 T300 24 T450 24 T600 24 T750 24 T900 24 T1050 24 T1200 24 V120 H0Z'
const LAYERS = [
  { fill: '--wave-1', h: '100%', t: '34s' },
  { fill: '--wave-2', h: '68%', t: '24s' },
  { fill: '--ocean-deep', h: '34%', t: '17s' },
]

export default function Sea() {
  return (
    <div aria-hidden className="sea">
      {LAYERS.map((l) => (
        <svg key={l.fill} viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ '--h': l.h, '--t': l.t } as React.CSSProperties}>
          <path d={WAVE} fill={`rgb(var(${l.fill}))`} />
        </svg>
      ))}
    </div>
  )
}
