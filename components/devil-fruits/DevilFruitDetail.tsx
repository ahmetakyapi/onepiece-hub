import Link from '@/components/ui/Link'
import FavoriteButton from '@/components/ui/FavoriteButton'
import FruitArt from '@/components/devil-fruits/FruitArt'
import FruitCard from '@/components/devil-fruits/FruitCard'
import { shortUser, splitFruitName } from '@/components/devil-fruits/fruit-text'
import DetailHero from '@/components/related/DetailHero'
import PortraitCard from '@/components/related/PortraitCard'
import Section from '@/components/related/Section'
import { bountyLabel, resolveCharacterSlug, tidy } from '@/components/related/format'
import { getCharacterBySlug } from '@/lib/constants/characters'
import { DEVIL_FRUIT_TYPE_INFO, DEVIL_FRUITS } from '@/lib/constants/devil-fruits'
import { getCharacterImage, getCharacterThumb } from '@/lib/constants/images'
import type { DevilFruitEntry } from '@/types'

/** Aynı türden meyveler; tür kalabalık değilse listedeki komşularla dörde tamamlanır. */
function similarFruits(fruit: DevilFruitEntry): DevilFruitEntry[] {
  const others = DEVIL_FRUITS.filter((f) => f.slug !== fruit.slug)
  const same = others.filter((f) => f.type === fruit.type)
  return [...same, ...others.filter((f) => f.type !== fruit.type)].slice(0, 4)
}

export default function DevilFruitDetail({ fruit }: { fruit: DevilFruitEntry }) {
  const info = DEVIL_FRUIT_TYPE_INFO[fruit.type]
  const userSlug = resolveCharacterSlug(fruit.user, fruit.userSlug)
  const user = userSlug ? getCharacterBySlug(userSlug) : undefined
  const { title, model } = splitFruitName(fruit.name)
  const extras = [
    { title: 'Uyanışı', text: fruit.awakening, tone: 'text-gold' },
    { title: 'Zayıf Noktası', text: fruit.weakness, tone: 'text-luffy' },
  ].filter((e) => e.text)

  return (
    <main className="relative z-10 min-h-screen pb-20">
      <DetailHero
        title={title}
        subtitle={model || tidy(fruit.meaning)}
        japanese={fruit.japaneseName}
        description={tidy(fruit.description)}
        facts={[
          { label: 'Kullanıcısı', value: shortUser(fruit.user) },
          { label: 'İlk göründüğü yer', value: tidy(fruit.firstAppearance) },
          ...(fruit.status === 'deceased' ? [{ label: 'Kullanıcının durumu', value: 'Öldü' }] : []),
        ]}
        images={userSlug ? [{ src: getCharacterImage(userSlug), alt: fruit.user }] : []}
        ambient={getCharacterThumb(userSlug)}
        art={<FruitArt type={fruit.type} seed={fruit.slug} />}
        back={{ href: '/devil-fruits', label: 'Bütün meyveler' }}
        actions={<FavoriteButton targetType="devil-fruit" targetSlug={fruit.slug} />}
        badge={<span className={`inline-flex rounded-md border border-current/30 bg-ocean-deep/70 px-3 py-1 text-sm font-bold ${info.color}`}>{info.label}</span>}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className={`mt-14 grid gap-12 sm:mt-20 ${user ? 'lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16' : ''}`}>
          <div>
            <h2 className="text-2xl font-extrabold text-pirate-text sm:text-3xl">Neler Yapabilir?</h2>
            <ol className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {fruit.abilities.map((ability, i) => (
                <li key={ability} className="reveal grid grid-cols-[2.25rem_minmax(0,1fr)] border-t border-pirate-border py-4 sm:last:odd:col-span-2">
                  <span aria-hidden className="font-mono text-base font-bold text-gold">{i + 1}</span>
                  <span className="text-base text-pirate-text">{tidy(ability)}</span>
                </li>
              ))}
            </ol>

            {extras.length > 0 && (
              <div className={`mt-10 grid gap-4 ${extras.length > 1 ? 'sm:grid-cols-2' : ''}`}>
                {extras.map((e) => (
                  <section key={e.title} className="reveal rounded-xl border border-pirate-border bg-ocean-surface p-6">
                    <h2 className={`text-xl font-extrabold ${e.tone}`}>{e.title}</h2>
                    <p className="mt-2 text-base text-pirate-text/90">{tidy(e.text ?? '')}</p>
                  </section>
                ))}
              </div>
            )}

            <section className="reveal mt-10 border-t border-pirate-border pt-6">
              <h2 className="text-xl font-extrabold text-pirate-text">{info.label} Nedir?</h2>
              <p className="mt-2 max-w-[68ch] text-base text-pirate-muted">{tidy(info.description)}</p>
            </section>
          </div>

          {user && (
            <aside className="self-start">
              <h2 className="mb-5 text-2xl font-extrabold text-pirate-text">Kullanıcısı</h2>
              <PortraitCard
                slug={user.slug}
                name={user.name}
                line={user.epithet}
                lineClass="text-pirate-text/85"
                meta={bountyLabel(user.bounty) ? `${bountyLabel(user.bounty)} Berry` : undefined}
                sizes="(min-width: 1024px) 320px, 100vw"
                className="aspect-[5/4] sm:aspect-[2/1] lg:aspect-[4/5]"
              />
              {fruit.user !== user.name && <p className="mt-3 text-sm text-pirate-muted">{tidy(fruit.user)}</p>}
            </aside>
          )}
        </div>

        <Section title="Diğer Meyveler">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {similarFruits(fruit).map((f) => <FruitCard key={f.slug} fruit={f} />)}
          </div>
          <Link href="/devil-fruits" className="btn-ghost mt-6">Bütün meyvelere dön</Link>
        </Section>
      </div>
    </main>
  )
}
