import Image from 'next/image'
import Link from '@/components/ui/Link'
import { getCharacterImage, getCharacterThumb } from '@/lib/constants/images'
import HakiAura from './HakiAura'
import { HAKI_LEVELS, type HakiType } from './haki-data'

/** Bir haki türü: kuvveti üstünde oynayan portre, ne yaptığı, ileri formları, kimlerin hangi seviyede kullandığı. */
export default function HakiSection({ haki }: { haki: HakiType }) {
  const levels = HAKI_LEVELS
    .map((level) => ({ ...level, users: haki.users.filter((u) => u.level === level.id) }))
    .filter((level) => level.users.length > 0)

  return (
    <section aria-labelledby={haki.id} className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-20">
      <div className="still fx-left aspect-[4/3] self-start lg:sticky lg:top-24 lg:aspect-[4/5]">
        <Image src={getCharacterImage(haki.hero)} alt="" fill sizes="(min-width: 1024px) 480px, 100vw" className="object-top" />
        <HakiAura id={haki.id} />
      </div>
      <div>
        <h2 id={haki.id} className="fx-left text-3xl font-bold leading-tight text-pirate-text sm:text-[2.75rem]">{haki.meaning}</h2>
        <p className="mt-2 text-lg text-pirate-muted">{haki.name}, <span lang="ja">{haki.japaneseName}</span></p>
        <div className="fx-read">
          <p className="mt-6 text-lg leading-relaxed text-pirate-text">{haki.description}</p>
          <p className="mt-4 text-base leading-relaxed text-pirate-muted">{haki.howItWorks}</p>
        </div>

        <h3 className="mt-12 text-lg font-semibold text-pirate-text">İleri Formlar</h3>
        <dl className="fx-rise mt-4 space-y-3">
          {haki.advancedForms.map((form) => (
            <div key={form.name} className="card mark px-5 py-4 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-6">
              <dt className="text-base font-semibold text-pirate-text">{form.name}</dt>
              <dd className="mt-1 text-base text-pirate-muted sm:mt-0">{form.description}</dd>
            </div>
          ))}
        </dl>

        <h3 className="mt-10 text-lg font-semibold text-pirate-text">Kullananlar</h3>
        <p className="mt-1 text-base text-pirate-muted">{haki.rarity}. İlk görünüm: {haki.firstSeen}.</p>
        <dl className="mt-4 space-y-5">
          {levels.map((level) => (
            <div key={level.id}>
              <dt className="text-base font-semibold text-pirate-text">{level.label}</dt>
              <dd className="fx-grow mt-2.5 flex flex-wrap gap-2">
                {level.users.map((u) => (
                  <Link key={u.slug} href={`/characters/${u.slug}`} className="card flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-sm font-semibold">
                    <Image src={getCharacterThumb(u.slug)} alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover object-top" />
                    {u.name}
                  </Link>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
