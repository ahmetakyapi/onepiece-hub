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
    <ol className="fx-rise space-y-3">
      {groups.map(({ saga, arcs }) => (
        <li key={saga.slug} className="card grid px-5 py-3 lg:grid-cols-[14rem_1fr] lg:items-center lg:gap-10">
          <h3 className="flex min-h-11 items-center text-base text-pirate-muted">{saga.name}</h3>
          <ul className="flex flex-wrap gap-2">
            {arcs.map((arc) => (
              <li key={arc.slug}>
                <Link href={`/arcs/${arc.slug}`} className="flex min-h-11 items-center gap-2 rounded-full bg-ink/[0.06] px-4 text-sm font-semibold text-pirate-text transition-colors duration-150 hover:bg-ink/[0.14]">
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
