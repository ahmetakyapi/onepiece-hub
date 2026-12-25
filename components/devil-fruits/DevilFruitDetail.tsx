import FavoriteButton from '@/components/ui/FavoriteButton'
import FruitArt from '@/components/devil-fruits/FruitArt'
import FruitCard from '@/components/devil-fruits/FruitCard'
import { shortUser, splitFruitName } from '@/components/devil-fruits/fruit-text'
import DetailHero from '@/components/related/DetailHero'
import PortraitCard from '@/components/related/PortraitCard'
import Section from '@/components/related/Section'
import { resolveCharacterSlug, tidy } from '@/components/related/format'
import { getCharacterBySlug } from '@/lib/constants/characters'
import { DEVIL_FRUIT_TYPE_INFO, DEVIL_FRUITS } from '@/lib/constants/devil-fruits'
import type { DevilFruitEntry } from '@/types'

/** Aynı türden meyveler; tür kalabalık değilse listedeki komşularla altıya tamamlanır. */
function similarFruits(fruit: DevilFruitEntry): DevilFruitEntry[] {
  const others = DEVIL_FRUITS.filter((f) => f.slug !== fruit.slug)
  const same = others.filter((f) => f.type === fruit.type)
  return [...same, ...others.filter((f) => f.type !== fruit.type)].slice(0, 6)
}

export default function DevilFruitDetail({ fruit }: { fruit: DevilFruitEntry }) {
  const info = DEVIL_FRUIT_TYPE_INFO[fruit.type]
  const userSlug = resolveCharacterSlug(fruit.user, fruit.userSlug)
  const user = userSlug ? getCharacterBySlug(userSlug) : undefined
  const { title, model } = splitFruitName(fruit.name)
  const notes = [
    { title: 'Uyanışı', text: fruit.awakening },
    { title: 'Zayıf noktası', text: fruit.weakness },
    { title: `${info.label} nedir?`, text: info.description },
  ].filter((n) => n.text)

  return (
    <main className="page">
      <DetailHero
        title={title}
        subtitle={model || tidy(fruit.meaning)}
        description={tidy(fruit.description)}
        facts={[
          { label: 'Tür', value: info.label },
          { label: 'Kullanıcısı', value: `${shortUser(fruit.user)}${fruit.status === 'deceased' ? ', öldü' : ''}` },
          { label: 'İlk göründüğü yer', value: tidy(fruit.firstAppearance) },
        ]}
        art={<FruitArt type={fruit.type} seed={fruit.slug} />}
        back={{ href: '/devil-fruits', label: 'Şeytan Meyveleri' }}
        actions={<FavoriteButton targetType="devil-fruit" targetSlug={fruit.slug} className="!h-11 !w-11" />}
      />

      <Section title="Neler Yapabilir?">
        <div className={user ? 'grid gap-8 lg:grid-cols-[1fr_16rem] lg:gap-10' : ''}>
          <ul className="fx-rise grid content-start gap-3">
            {fruit.abilities.map((ability) => <li key={ability} className="card mark px-5 py-4 text-lg text-pirate-text">{tidy(ability)}</li>)}
          </ul>
          {user && <PortraitCard slug={user.slug} name={user.name} line="Kullanıcısı" sizes="256px" className="w-44 self-start lg:w-full" />}
        </div>
        <dl className="fx-sides mt-8 space-y-3">
          {notes.map((n) => (
            <div key={n.title} className="card mark card-pad grid gap-2 lg:grid-cols-[13rem_1fr] lg:gap-10">
              <dt className="text-base text-pirate-muted">{n.title}</dt>
              <dd className="max-w-2xl text-base text-pirate-text">{tidy(n.text ?? '')}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Diğer Meyveler">
        <ul className="fx-grow fx-row grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
          {similarFruits(fruit).map((f) => <li key={f.slug}><FruitCard fruit={f} /></li>)}
        </ul>
      </Section>
    </main>
  )
}
