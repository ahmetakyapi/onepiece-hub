'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { FilterSelect } from '@/components/related/FilterChip'
import RadarChart from '@/components/power-ranking/RadarChart'
import { ROSTER, STAT_KEYS, getFighter, shortName, statLabel } from '@/components/power/roster'
import { tidy } from '@/components/related/format'
import { getCharacterImage } from '@/lib/constants/images'

const OPTIONS = ROSTER.map(({ character }) => ({ value: character.slug, label: shortName(character) }))

/* Tek karakter: portre, ad, grafik, altı değer. Karşılaştırma /vs'te, sıra /power'da. */
export default function PowerRankingClient() {
  const [slug, setSlug] = useState(ROSTER[0].character.slug)
  const { character, power } = getFighter(slug) ?? ROSTER[0]
  const name = shortName(character)

  return (
    <>
      <FilterSelect label="Karakter seç" value={slug} onChange={setSlug} options={OPTIONS} className="w-full sm:w-72" />

      <section aria-label={name} className="mt-10 grid gap-10 md:grid-cols-[5fr_7fr] md:items-center md:gap-16">
        <div key={slug} data-tilt className="card swap-in aspect-[16/10] md:aspect-[4/5]">
          <Image src={getCharacterImage(slug)} alt="" fill priority sizes="(min-width: 768px) 500px, 100vw" className="object-cover object-top" />
        </div>
        <div className="card card-pad">
          <h2 className="text-2xl font-bold text-pirate-text sm:text-[2rem]">
            <Link href={`/characters/${slug}`} className="hover:underline hover:decoration-ink/30 hover:underline-offset-4">{name}</Link>
          </h2>
          <p role="status" className="mt-1 text-base tabular-nums text-pirate-muted">
            {character.epithet && `${tidy(character.epithet)}, `}genel güç {power.overall}
          </p>
          <RadarChart key={slug} name={name} stats={power.stats} />
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:gap-x-10">
            {STAT_KEYS.map((key, i) => (
              <div key={key}>
                <div className="flex items-baseline justify-between gap-3">
                <dt className="text-sm text-pirate-muted sm:text-base">{statLabel(key)}</dt>
                <dd className="text-base font-semibold tabular-nums text-pirate-text">{power.stats[key] || 'Yok'}</dd>
                </div>
                <div aria-hidden className="mt-1.5 h-1.5 rounded-full bg-ink/10"><div key={slug} className="grow-now h-full rounded-full bg-sun" style={{ width: `${power.stats[key]}%`, '--i': i } as React.CSSProperties} /></div>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
