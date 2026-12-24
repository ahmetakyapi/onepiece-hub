import Link from '@/components/ui/Link'
import FavoriteButton from '@/components/ui/FavoriteButton'
import CrewCard from '@/components/crews/CrewCard'
import { crewPortraits } from '@/components/crews/CrewCover'
import { CREW_STATUS } from '@/components/crews/crew-text'
import DetailHero from '@/components/related/DetailHero'
import PortraitCard from '@/components/related/PortraitCard'
import Section from '@/components/related/Section'
import { bountyLabel, crewBountyLabel, resolveCharacterSlug, tidy, toParagraphs } from '@/components/related/format'
import { getCharacterBySlug } from '@/lib/constants/characters'
import { CREWS, CREW_TYPE_LABELS } from '@/lib/constants/crews'
import { getCharacterImage, getCharacterThumb } from '@/lib/constants/images'
import type { Crew } from '@/types'

/* Üye ızgarası hiç boşluk bırakmaz: tek sayılı kadroda ilk kart iki sütuna
   yayılır, beş ve üstünde masaüstünde iki satır da kaplar. */
function memberColumns(count: number): string {
  if (count === 7 || count === 10) return 'md:grid-cols-5'
  if (count < 4) return ['', 'md:grid-cols-1', 'md:grid-cols-2', 'md:grid-cols-3'][count]
  return 'md:grid-cols-4'
}

function featureClass(count: number): string {
  if (count % 2 === 0) return ''
  if (count === 1) return 'col-span-2 sm:aspect-[2/1] md:col-span-1 md:aspect-[3/4]'
  if (count === 3) return 'col-span-2 aspect-[4/3] md:col-span-1 md:aspect-[3/4]'
  return 'col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto md:h-full'
}

export default function CrewDetail({ crew }: { crew: Crew }) {
  const portraits = crewPortraits(crew)
  const members = crew.notableMembers.map((m) => ({ ...m, slug: resolveCharacterSlug(m.name, m.slug) }))
  const pictured = members.filter((m) => m.slug)
  const others = members.filter((m) => !m.slug)
  const status = CREW_STATUS[crew.status]
  const total = crewBountyLabel(crew.totalBounty)
  const sideList = others.length > 0 && pictured.length <= 4

  const index = CREWS.findIndex((c) => c.slug === crew.slug)
  const next = [1, 2].map((step) => CREWS[(index + step) % CREWS.length])

  return (
    <main className="relative z-10 min-h-screen pb-20">
      <DetailHero
        title={crew.name}
        japanese={crew.japaneseName}
        description={tidy(crew.description)}
        facts={[
          ...(total ? [{ label: 'Toplam ödül', value: `${total} Berry`, gold: true }] : []),
          ...(crew.captain ? [{ label: 'Kaptan', value: crew.captain }] : []),
          { label: 'Öne çıkan üye', value: String(crew.notableMembers.length) },
        ]}
        images={portraits.slice(0, 4).map((slug) => ({ src: getCharacterImage(slug), alt: getCharacterBySlug(slug)?.name ?? '' }))}
        ambient={getCharacterThumb(portraits[0] ?? '')}
        back={{ href: '/crews', label: 'Bütün topluluklar' }}
        actions={<FavoriteButton targetType="crew" targetSlug={crew.slug} />}
        badge={
          <span className="inline-flex gap-3 rounded-md bg-ocean-deep/70 px-3 py-1 text-sm font-bold text-pirate-text ring-1 ring-ink/15">
            {CREW_TYPE_LABELS[crew.type]}
            <span className={status.tone}>{status.label}</span>
          </span>
        }
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Section title="Kadro" note={`${members.length} öne çıkan üye`} className="mt-14">
          <div className={sideList ? `grid gap-8 lg:gap-12 ${pictured.length === 1 ? 'md:grid-cols-[20rem_minmax(0,1fr)]' : 'lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'}` : ''}>
            <div className={`grid grid-cols-2 gap-3 self-start sm:gap-4 ${memberColumns(pictured.length)} ${!sideList && pictured.length < 4 ? 'max-w-5xl' : ''}`}>
              {pictured.map((m, i) => (
                <PortraitCard
                  key={m.name}
                  slug={m.slug}
                  name={m.name.split(' / ')[0]}
                  line={tidy(m.role)}
                  lineClass="text-pirate-text/85"
                  meta={bountyLabel(getCharacterBySlug(m.slug)?.bounty) || undefined}
                  className={i === 0 ? featureClass(pictured.length) : undefined}
                />
              ))}
            </div>
            {others.length > 0 && (
              <ul className={sideList ? 'self-start' : 'mt-8 grid gap-x-10 sm:grid-cols-2'}>
                {others.map((m) => (
                  <li key={m.name} className="border-t border-pirate-border py-3.5 last:border-b sm:last:odd:col-span-2">
                    <p className="text-base font-bold text-pirate-text">{m.name}</p>
                    <p className="text-sm text-pirate-muted">{tidy(m.role)}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Section>

        <div className="mt-16 grid gap-12 sm:mt-20 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
          <section>
            <h2 className="text-2xl font-extrabold text-pirate-text sm:text-3xl">Tarihçe</h2>
            <div className="mt-5 max-w-[68ch] space-y-5 text-base leading-[1.8] text-pirate-text/90 sm:text-lg sm:leading-[1.8]">
              {toParagraphs(crew.history, 2).map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
            </div>
            {(crew.jollyRoger || (crew.territory && crew.territory.length > 0)) && (
              <dl className="mt-8 grid max-w-[68ch] gap-x-8 gap-y-4 border-t border-pirate-border pt-6 sm:grid-cols-2">
                {crew.jollyRoger && (
                  <div>
                    <dt className="text-sm text-pirate-muted">Bayrağı</dt>
                    <dd className="mt-0.5 text-base font-semibold text-pirate-text">{tidy(crew.jollyRoger)}</dd>
                  </div>
                )}
                {crew.territory && crew.territory.length > 0 && (
                  <div>
                    <dt className="text-sm text-pirate-muted">Toprakları</dt>
                    <dd className="mt-0.5 text-base font-semibold text-pirate-text">{crew.territory.map(tidy).join(', ')}</dd>
                  </div>
                )}
              </dl>
            )}
          </section>
          <section>
            <h2 className="text-2xl font-extrabold text-pirate-text">Yaptıkları</h2>
            <ol className="mt-5">
              {crew.achievements.map((text, i) => (
                <li key={text} className="reveal grid grid-cols-[2.25rem_minmax(0,1fr)] border-t border-pirate-border py-4">
                  <span aria-hidden className="font-mono text-base font-bold text-gold">{i + 1}</span>
                  <span className="text-base text-pirate-text">{tidy(text)}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <Section title="Sıradaki Topluluklar">
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {next.map((c) => <CrewCard key={c.slug} crew={c} wide />)}
          </div>
          <Link href="/crews" className="btn-ghost mt-6">Bütün topluluklara dön</Link>
        </Section>
      </div>
    </main>
  )
}
