import Link from '@/components/ui/Link'
import { getArcsBySaga } from '@/lib/constants/arcs'
import { SAGAS } from '@/lib/constants/sagas'

type Props = { firstArc: string; appearances: string[] }

/** Göründüğü arc'lar, izleme sırasıyla saga saga. */
export default function CharacterArcJourney({ firstArc, appearances }: Props) {
  const seen = new Set(appearances)
  const groups = SAGAS
    .map((saga) => ({ saga, arcs: getArcsBySaga(saga.slug).filter((a) => seen.has(a.slug)) }))
    .filter(({ arcs }) => arcs.length > 0)

  return (
    <ol>
      {groups.map(({ saga, arcs }) => (
        <li key={saga.slug} className="grid border-t border-ink/10 py-3 lg:py-1.5 lg:grid-cols-[15rem_1fr] lg:gap-12">
          <h3 className="flex min-h-11 items-center text-base text-pirate-muted">{saga.name}</h3>
          <ul className="flex flex-wrap gap-x-8">
            {arcs.map((arc) => (
              <li key={arc.slug}>
                <Link href={`/arcs/${arc.slug}`} className="row-link flex min-h-11 items-center gap-2 text-base font-semibold">
                  {arc.name}
                  {arc.slug === firstArc && <span className="text-sm font-normal text-pirate-muted">ilk görünüş</span>}
                </Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}
