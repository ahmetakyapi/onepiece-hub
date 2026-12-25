import type { HakiId } from './haki-data'

/* Üç hakinin kuvveti portrenin üstünde: gözlem halka halka yayılır, silahlanma
   bedeni karartır, fatih şimşek çakar (`app/cards.css` → `.aura-*`). */
const BOLTS = [
  'polygon(12% 0, 16% 0, 24% 22%, 18% 24%, 34% 52%, 26% 50%, 30% 78%, 15% 46%, 21% 46%, 9% 21%, 15% 21%)',
  'polygon(82% 0, 88% 0, 80% 26%, 87% 27%, 70% 58%, 76% 58%, 62% 92%, 67% 55%, 61% 55%, 76% 24%, 71% 24%)',
  'polygon(0 62%, 22% 66%, 20% 71%, 44% 74%, 42% 79%, 66% 88%, 38% 83%, 40% 78%, 16% 74%, 18% 69%, 0 66%)',
]

export default function HakiAura({ id }: { id: HakiId }) {
  return (
    <span aria-hidden className={`aura aura-${id}`}>
      {BOLTS.map((bolt, i) => <i key={bolt} style={{ '--i': i, '--bolt': bolt } as React.CSSProperties} />)}
    </span>
  )
}
