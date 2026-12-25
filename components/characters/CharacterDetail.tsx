import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import CommentSection from '@/components/ui/CommentSection'
import FavoriteButton from '@/components/ui/FavoriteButton'
import BondList from '@/components/characters/BondList'
import CharacterArcJourney from '@/components/characters/CharacterArcJourney'
import CharacterBattles from '@/components/characters/CharacterBattles'
import PowerStatBars from '@/components/characters/PowerStatBars'
import { getBonds } from '@/components/characters/bonds'
import DetailHero from '@/components/related/DetailHero'
import RelatedCharacters from '@/components/related/RelatedCharacters'
import Section from '@/components/related/Section'
import { bountyLabel, resolveCharacterSlug, tidy, toParagraphs } from '@/components/related/format'
import { BATTLES } from '@/lib/constants/battles'
import { CREW_LABELS } from '@/lib/constants/characters'
import { DEVIL_FRUIT_TYPE_INFO, DEVIL_FRUITS } from '@/lib/constants/devil-fruits'
import { getCharacterImage } from '@/lib/constants/images'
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
  const battles = BATTLES.filter(
    (b) => b.participantSlugs?.side1.includes(slug) || b.participantSlugs?.side2.includes(slug),
  )
  const fruitPage = devilFruit && DEVIL_FRUITS.find((f) => resolveCharacterSlug(f.user, f.userSlug) === slug)
  const bounty = bountyLabel(character.bounty)
  const bonds = getBonds(slug)
  const related = bonds.length < 6
    ? getRelatedCharacters(slug, 12).filter((c) => !bonds.some((b) => b.slug === c.slug)).slice(0, 6)
    : []

  const facts = [
    { label: 'Grup', value: CREW_LABELS[character.crew] === character.epithet ? '' : CREW_LABELS[character.crew] ?? '' },
    { label: 'Ödül', value: bounty && `${bounty} Berry` },
    { label: 'Yaş', value: known(character.age) },
    { label: 'Boy', value: known(character.height) },
    { label: 'Memleket', value: known(character.origin) },
  ].filter((f) => f.value)

  return (
    <main className="page">
      <DetailHero
        title={character.name}
        subtitle={character.epithet && tidy(character.epithet)}
        description={tidy(character.description)}
        facts={facts}
        image={image ? { src: image, alt: character.name } : undefined}
        back={{ href: '/characters', label: 'Karakterler' }}
        actions={<FavoriteButton targetType="character" targetSlug={slug} className="!h-11 !w-11" />}
      />

      <Section title="Hikâyesi">
        <div className={power ? 'grid gap-14 lg:grid-cols-[1fr_20rem] lg:gap-24' : ''}>
          <div className="fx-read max-w-[42rem] space-y-5 text-lg leading-relaxed text-pirate-muted">
            <p className="font-semibold text-pirate-text">{tidy(character.role)}</p>
            {toParagraphs(character.backstory).map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
          </div>
          {power && (
            <aside className="card card-pad self-start">
              <h3 className="mb-5 flex items-baseline justify-between text-lg font-semibold text-pirate-text">
                Genel Güç
                <span className="tabular-nums">{power.overall}<span className="text-base font-normal text-pirate-muted"> / 100</span></span>
              </h3>
              <PowerStatBars power={power} />
              <Link href="/vs" className="more-link mt-5">Karşılaştır <ArrowRight aria-hidden /></Link>
            </aside>
          )}
        </div>
      </Section>

      <Section title="Yetenekleri">
        <div className="fx-rise space-y-3 sm:space-y-4">
          {devilFruit && (
            <div className="card card-pad grid gap-3 lg:grid-cols-[13rem_1fr] lg:gap-10">
              <h3 className="text-base text-pirate-muted">{DEVIL_FRUIT_TYPE_INFO[devilFruit.type]?.label ?? devilFruit.type} meyvesi</h3>
              <div className="max-w-2xl">
                <p className="text-lg font-semibold text-pirate-text">{devilFruit.name}</p>
                <p className="mt-1 text-base text-pirate-muted">{tidy(devilFruit.description)}</p>
                {fruitPage && <Link href={`/devil-fruits/${fruitPage.slug}`} className="more-link mt-1">Meyveyi İncele <ArrowRight aria-hidden /></Link>}
              </div>
            </div>
          )}
          {groupAbilities(character.abilities).map(([category, abilities]) => (
            <div key={category} className="card card-pad grid gap-3 lg:grid-cols-[13rem_1fr] lg:gap-10">
              <h3 className="text-base text-pirate-muted">{category}</h3>
              <dl className="grid gap-x-12 gap-y-7 sm:grid-cols-2">
                {abilities.map((ability) => (
                  <div key={ability.name} className="mark">
                    <dt className="text-lg font-semibold text-pirate-text">{ability.name}</dt>
                    <dd className="mt-1 text-base text-pirate-muted">{tidy(ability.description)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Section>

      {bonds.length > 0 && <Section title="Bağları"><BondList bonds={bonds} /></Section>}

      {character.appearances.length > 0 && (
        <Section title="Yolculuğu">
          <CharacterArcJourney firstArc={character.firstArc} appearances={character.appearances} />
        </Section>
      )}

      {battles.length > 0 && <Section title="Dövüşleri"><CharacterBattles battles={battles} slug={slug} /></Section>}

      <RelatedCharacters characters={related} title="Yolu Kesişenler" />

      <div className="mt-20 sm:mt-28"><CommentSection targetType="character" targetSlug={slug} /></div>
    </main>
  )
}
