import Link from '@/components/ui/Link'
import FavoriteButton from '@/components/ui/FavoriteButton'
import { CREW_STATUS, crewFace, crewPortrait, shortMember } from '@/components/crews/crew-text'
import DetailHero from '@/components/related/DetailHero'
import Neighbors from '@/components/related/Neighbors'
import PortraitCard from '@/components/related/PortraitCard'
import Section from '@/components/related/Section'
import { crewBountyLabel, resolveCharacterSlug, tidy, toParagraphs } from '@/components/related/format'
import { CREWS, CREW_TYPE_LABELS } from '@/lib/constants/crews'
import { getCharacterThumb } from '@/lib/constants/images'
import type { Crew } from '@/types'

const stop = (crew?: Crew) => crew && { href: `/crews/${crew.slug}`, name: crew.name, image: getCharacterThumb(crewFace(crew)) }

export default function CrewDetail({ crew }: { crew: Crew }) {
  const members = crew.notableMembers.map((m) => ({ ...m, slug: resolveCharacterSlug(m.name, m.slug) }))
  /* Tek iki portre için ızgara kurulmaz (kaptan zaten yukarıda), kadro listeye iner */
  const withPortrait = members.filter((m) => m.slug)
  const pictured = withPortrait.length > 2 ? withPortrait : []
  const others = members.filter((m) => !pictured.includes(m))
  const total = crewBountyLabel(crew.totalBounty)
  const index = CREWS.findIndex((c) => c.slug === crew.slug)

  const facts = [
    { label: 'Tür', value: CREW_TYPE_LABELS[crew.type] },
    { label: 'Durum', value: CREW_STATUS[crew.status] },
    { label: 'Kaptan', value: crew.captain ?? '' },
    { label: 'Toplam ödül', value: total && `${total} Berry` },
    { label: 'Bayrak', value: crew.jollyRoger ? tidy(crew.jollyRoger) : '' },
    { label: 'Topraklar', value: crew.territory?.map(tidy).join(', ') ?? '' },
  ].filter((f) => f.value)

  return (
    <main className="page">
      <DetailHero
        title={crew.name}
        description={tidy(crew.description)}
        facts={facts}
        image={{ src: crewPortrait(crew), alt: crew.captain ? shortMember(crew.captain) : '' }}
        back={{ href: '/crews', label: 'Mürettebatlar' }}
        actions={<FavoriteButton targetType="crew" targetSlug={crew.slug} className="!h-11 !w-11" />}
      />

      <Section title="Kadro">
        {pictured.length > 0 && (
          <div className="fx-flip fx-row mb-5 grid grid-cols-2 gap-3 last:mb-0 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {pictured.map((m) => (
              <div key={m.name}><PortraitCard slug={m.slug} name={shortMember(m.name)} line={tidy(m.role)} sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw" /></div>
            ))}
          </div>
        )}
        {others.length > 0 && (
          <ul className="fx-sides grid gap-3 sm:grid-cols-2">
            {others.map((m) => (
              <li key={m.name} className="card flex items-baseline justify-between gap-6 px-5 py-4">
                {m.slug
                  ? <Link href={`/characters/${m.slug}`} className="row-link -my-3 inline-block py-3 text-base font-semibold">{shortMember(m.name)}</Link>
                  : <span className="text-base font-semibold text-pirate-text">{m.name}</span>}
                <span className="text-right text-sm text-pirate-muted">{tidy(m.role)}</span>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section title="Tarihçe">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="fx-read max-w-[42rem] space-y-5 text-lg leading-relaxed text-pirate-muted">
            {toParagraphs(crew.history, 2).map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-pirate-text">Yaptıkları</h3>
            <ul className="fx-right mt-4 space-y-2.5">
              {crew.achievements.map((text) => <li key={text} className="card mark px-5 py-4 text-base text-pirate-text">{tidy(text)}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      <Neighbors label="Diğer mürettebatlar" prev={stop(CREWS[index - 1])} next={stop(CREWS[index + 1])} />
    </main>
  )
}
