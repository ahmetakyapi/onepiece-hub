import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import CommentSection from '@/components/ui/CommentSection'
import FavoriteButton from '@/components/ui/FavoriteButton'
import CharacterArcJourney from '@/components/characters/CharacterArcJourney'
import CharacterBattles from '@/components/characters/CharacterBattles'
import PowerStatBars from '@/components/characters/PowerStatBars'
import FruitArt from '@/components/devil-fruits/FruitArt'
import DetailHero, { type HeroFact } from '@/components/related/DetailHero'
import RelatedCharacters from '@/components/related/RelatedCharacters'
import Section from '@/components/related/Section'
import { bountyLabel, resolveCharacterSlug, tidy, toParagraphs } from '@/components/related/format'
import { getArcBySlug } from '@/lib/constants/arcs'
import { BATTLES } from '@/lib/constants/battles'
import { CREW_LABELS } from '@/lib/constants/characters'
import { CREW_COLORS } from '@/lib/constants/crew-styles'
import { DEVIL_FRUIT_TYPE_INFO, DEVIL_FRUITS } from '@/lib/constants/devil-fruits'
import { getCharacterImage, getCharacterThumb } from '@/lib/constants/images'
import { POWER_LEVELS } from '@/lib/constants/power-levels'
import { getRelatedCharacters } from '@/lib/related'
import type { Ability, Character } from '@/types'

function groupAbilities(abilities: Ability[]): [string, Ability[]][] {
  const groups = new Map<string, Ability[]>()
  for (const ability of abilities) {
    const key = ability.category ?? 'Özel'
    groups.set(key, [...(groups.get(key) ?? []), ability])
  }
  return [...groups]
}

const known = (value?: string) => (value && !value.startsWith('Bilinmiyor') ? value : '')

export default function CharacterDetail({ character }: { character: Character }) {
  const { slug, devilFruit } = character
  const image = getCharacterImage(slug)
  const power = POWER_LEVELS.find((p) => p.slug === slug)
  const firstArc = getArcBySlug(character.firstArc)
  const tone = CREW_COLORS[character.crew] ?? CREW_COLORS.other
  const battles = BATTLES.filter(
    (b) => b.participantSlugs?.side1.includes(slug) || b.participantSlugs?.side2.includes(slug),
  )
  const fruitPage = devilFruit && DEVIL_FRUITS.find((f) => resolveCharacterSlug(f.user, f.userSlug) === slug)
  const bounty = bountyLabel(character.bounty)

  const facts: HeroFact[] = [
    ...(bounty ? [{ label: 'Ödül', value: `${bounty} Berry`, gold: true }] : []),
    ...(known(character.age) ? [{ label: 'Yaş', value: character.age ?? '' }] : []),
    ...(known(character.height) ? [{ label: 'Boy', value: character.height ?? '' }] : []),
  ]

  const profile = [
    { label: 'Görevi', value: tidy(character.role) },
    { label: 'Memleketi', value: known(character.origin) },
  ].filter((row) => row.value)

  const profileRows = (
    <>
      {profile.map((row) => (
        <div key={row.label}>
          <dt className="text-sm text-pirate-muted">{row.label}</dt>
          <dd className="mt-0.5 text-base font-semibold text-pirate-text">{row.value}</dd>
        </div>
      ))}
      {firstArc && (
        <div>
          <dt className="text-sm text-pirate-muted">İlk göründüğü arc</dt>
          <dd className="mt-0.5 text-base font-semibold">
            <Link href={`/arcs/${firstArc.slug}`} className="-my-2 inline-block py-2 text-gold hover:underline">{firstArc.name}</Link>
          </dd>
        </div>
      )}
    </>
  )

  return (
    <main className="relative z-10 min-h-screen pb-20">
      <DetailHero
        title={character.name}
        subtitle={character.epithet && tidy(character.epithet)}
        description={tidy(character.description)}
        facts={facts}
        images={image ? [{ src: image, alt: character.name }] : []}
        ambient={getCharacterThumb(slug)}
        back={{ href: '/characters', label: 'Bütün karakterler' }}
        actions={<FavoriteButton targetType="character" targetSlug={slug} />}
        badge={CREW_LABELS[character.crew] === character.epithet ? undefined : <span className={`inline-flex rounded-md border px-3 py-1 text-sm font-bold ${tone.border} ${tone.text} bg-ocean-deep/70`}>{CREW_LABELS[character.crew]}</span>}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mt-14 grid gap-10 sm:mt-20 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
          <section>
            <h2 className="text-2xl font-extrabold text-pirate-text sm:text-3xl">Hikâyesi</h2>
            <div className="mt-5 max-w-[68ch] space-y-5 text-base leading-[1.8] text-pirate-text/90 sm:text-lg sm:leading-[1.8]">
              {toParagraphs(character.backstory).map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
            </div>
            {power && <dl className="mt-8 grid max-w-[68ch] gap-x-8 gap-y-4 border-t border-pirate-border pt-6 sm:grid-cols-2">{profileRows}</dl>}
          </section>

          {power ? (
            <aside className="reveal self-start rounded-2xl border border-pirate-border bg-ocean-surface p-6 sm:p-7">
              <h2 className="mb-5 text-xl font-extrabold text-pirate-text">Güç Dökümü</h2>
              <PowerStatBars power={power} />
              <Link href="/vs" className="btn-ghost mt-6 w-full">Bir rakiple karşılaştır</Link>
            </aside>
          ) : (
            <aside className="reveal self-start rounded-2xl border border-pirate-border bg-ocean-surface p-6 sm:p-7">
              <h2 className="mb-5 text-xl font-extrabold text-pirate-text">Künye</h2>
              <dl className="space-y-5">{profileRows}</dl>
            </aside>
          )}
        </div>

        {devilFruit && (
          <section className="scene-dark reveal relative mt-16 overflow-hidden rounded-2xl bg-ocean-surface sm:mt-20">
            <div className="grid sm:grid-cols-[15rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)]">
              <div className="relative h-52 sm:h-auto sm:min-h-[17rem] sm:[clip-path:polygon(0_0,100%_0,82%_100%,0_100%)]">
                <FruitArt wide type={devilFruit.type} seed={fruitPage?.slug ?? slug} />
              </div>
              <div className="flex flex-col items-start justify-center p-6 sm:p-10">
                <h2 className="text-2xl font-extrabold leading-tight text-pirate-text sm:text-3xl">{devilFruit.name}</h2>
                <p className={`mt-1 text-base font-bold ${DEVIL_FRUIT_TYPE_INFO[devilFruit.type]?.color ?? ''}`}>
                  {DEVIL_FRUIT_TYPE_INFO[devilFruit.type]?.label ?? devilFruit.type}
                </p>
                <p className="mt-3 max-w-2xl text-base text-pirate-text/85">{tidy(devilFruit.description)}</p>
                {fruitPage && (
                  <Link href={`/devil-fruits/${fruitPage.slug}`} className="group mt-4 inline-flex min-h-11 items-center gap-2 text-base font-bold text-gold hover:underline">
                    Meyvenin ayrıntıları
                    <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                )}
              </div>
            </div>
          </section>
        )}

        <Section title="Yetenekleri" note={`${character.abilities.length} teknik`}>
          <div className="space-y-10">
            {groupAbilities(character.abilities).map(([category, abilities]) => (
              <div key={category} className="reveal grid gap-x-10 gap-y-3 border-t border-pirate-border pt-5 lg:grid-cols-[12rem_minmax(0,1fr)]">
                <h3 className="text-lg font-extrabold text-gold">{category}</h3>
                <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                  {abilities.map((ability) => (
                    <div key={ability.name} className="sm:last:odd:col-span-2">
                      <dt className="text-base font-bold text-pirate-text">{ability.name}</dt>
                      <dd className="mt-1 max-w-[60ch] text-base text-pirate-muted">{tidy(ability.description)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </Section>

        {character.appearances.length > 0 && (
          <Section title="Göründüğü Arc'lar" note={`${character.appearances.length} arc`}>
            <CharacterArcJourney firstArc={character.firstArc} appearances={character.appearances} />
          </Section>
        )}

        {battles.length > 0 && (
          <Section title="Savaşları" note={`${battles.length} savaş`}>
            <CharacterBattles battles={battles} slug={slug} />
          </Section>
        )}

        <RelatedCharacters characters={getRelatedCharacters(slug, 6)} title="Yolu Kesişenler" />

        <div className="mt-16 sm:mt-20">
          <CommentSection targetType="character" targetSlug={slug} />
        </div>
      </div>
    </main>
  )
}
