const SHORT = 'M0,-24 L5,-5 L0,0 Z M24,0 L5,5 L0,0 Z M0,24 L-5,5 L0,0 Z M-24,0 L-5,-5 L0,0 Z'

/** Pusula gülü: durağan, bütün boyası altın token'ından. */
export default function CompassRose({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="rgb(var(--gold))">
      <circle r="38" fill="rgb(var(--map-ground-outer))" stroke="rgb(var(--gold))" strokeWidth="1.5" />
      <circle r="31" fill="none" stroke="rgb(var(--gold) / 0.5)" strokeWidth="1" strokeDasharray="1.5 4" />
      <path d={SHORT} transform="rotate(45) scale(0.8)" opacity="0.45" />
      <path d="M0,-34 L6,-6 L34,0 L6,6 L0,34 L-6,6 L-34,0 L-6,-6 Z" opacity="0.6" />
      <path d="M0,-34 L6,-6 L0,0 L-6,-6 Z" />
    </g>
  )
}
