import Image from 'next/image'
import Link from '@/components/ui/Link'
import { getCharacterImage } from '@/lib/constants/images'
import { HAKI_LEVELS, type HakiType } from './haki-data'

/** Bir haki türü: portre, ne yaptığı, ileri formları, kimlerin hangi seviyede kullandığı. */
export default function HakiSection({ haki }: { haki: HakiType }) {
  const levels = HAKI_LEVELS
    .map((level) => ({ ...level, users: haki.users.filter((u) => u.level === level.id) }))
    .filter((level) => level.users.length > 0)

  return (
    <section aria-labelledby={haki.id} className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-20">
      <div className="still aspect-[4/3] self-start lg:sticky lg:top-24 lg:aspect-[4/5]">
        <Image src={getCharacterImage(haki.hero)} alt="" fill sizes="(min-width: 1024px) 480px, 100vw" className="object-top" />
      </div>
      <div>
        <h2 id={haki.id} className="text-3xl font-bold leading-tight text-pirate-text sm:text-[2.75rem]">{haki.meaning}</h2>
        <p className="mt-2 text-lg text-pirate-muted">{haki.name}, <span lang="ja">{haki.japaneseName}</span></p>
        <p className="mt-6 text-lg leading-relaxed text-pirate-text">{haki.description}</p>
        <p className="mt-4 text-base leading-relaxed text-pirate-muted">{haki.howItWorks}</p>

        <h3 className="mt-12 text-lg font-semibold text-pirate-text">İleri Formlar</h3>
        <dl className="mt-3">
          {haki.advancedForms.map((form) => (
            <div key={form.name} className="border-t border-ink/10 py-4 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-6">
              <dt className="text-base font-semibold text-pirate-text">{form.name}</dt>
              <dd className="mt-1 text-base text-pirate-muted sm:mt-0">{form.description}</dd>
            </div>
          ))}
        </dl>

        <h3 className="mt-10 text-lg font-semibold text-pirate-text">Kullananlar</h3>
        <p className="mt-1 text-base text-pirate-muted">{haki.rarity}. İlk görünüm: {haki.firstSeen}.</p>
        <dl className="mt-3">
          {levels.map((level) => (
            <div key={level.id} className="border-t border-ink/10 py-4 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-6">
              <dt className="text-base font-semibold text-pirate-text">{level.label}</dt>
              <dd className="mt-1 text-base leading-loose text-pirate-muted sm:mt-0 sm:leading-relaxed">
                {level.users.map((u, i) => (
                  <span key={u.slug}>
                    {i > 0 && ', '}
                    <Link href={`/characters/${u.slug}`} className="py-1.5 underline decoration-ink/20 underline-offset-4 transition-colors duration-150 hover:text-pirate-text">{u.name}</Link>
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
