'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Shuffle } from 'lucide-react'
import Link from '@/components/ui/Link'
import { ARCS } from '@/lib/constants/arcs'
import { CHARACTERS, CREW_LABELS } from '@/lib/constants/characters'
import { DEVIL_FRUITS } from '@/lib/constants/devil-fruits'
import { getArcImage, getCharacterImage } from '@/lib/constants/images'
import { getSagaName } from '@/lib/constants/sagas'

type Pick = { href: string; image: string; name: string; detail: string }

/* Yalnız görseli olan öğeler: rastgele kart hiçbir zaman boş kutu çıkmaz */
const CHARACTER_PICKS: Pick[] = CHARACTERS.filter((c) => getCharacterImage(c.slug)).map((c) => ({
  href: `/characters/${c.slug}`,
  image: getCharacterImage(c.slug),
  name: c.name,
  detail: c.epithet ?? CREW_LABELS[c.crew],
}))
const FRUIT_PICKS: Pick[] = DEVIL_FRUITS.filter((f) => f.userSlug && getCharacterImage(f.userSlug)).map((f) => ({
  href: `/devil-fruits/${f.slug}`,
  image: getCharacterImage(f.userSlug ?? ''),
  name: f.name,
  detail: `Şeytan Meyvesi, kullanıcısı ${f.user}`,
}))
const ARC_PICKS: Pick[] = ARCS.map((a) => ({
  href: `/arcs/${a.slug}`,
  image: getArcImage(a.slug),
  name: a.name,
  detail: `Arc, ${getSagaName(a.saga)} sagası`,
}))

/* İlk üçlü sabit: sunucu ve istemci aynı kartı basar */
const FIRST: [Pick, Pick, Pick] = [
  CHARACTER_PICKS.find((p) => p.href.endsWith('/yamato')) ?? CHARACTER_PICKS[0],
  FRUIT_PICKS.find((p) => p.image.includes('/law')) ?? FRUIT_PICKS[0],
  ARC_PICKS.find((p) => p.href.endsWith('/skypiea')) ?? ARC_PICKS[0],
]

/** Listeden, ekranda duran görsellerden farklı bir öğe */
function draw(list: Pick[], avoid: string[]): Pick {
  const pool = list.filter((p) => !avoid.includes(p.image))
  return pool[Math.floor(Math.random() * pool.length)] ?? list[0]
}

export default function RandomTrio() {
  const [picks, setPicks] = useState(FIRST)
  const [round, setRound] = useState(0)

  const shuffle = () => {
    const seen = picks.map((p) => p.image)
    const character = draw(CHARACTER_PICKS, seen)
    const fruit = draw(FRUIT_PICKS, [...seen, character.image])
    setPicks([character, fruit, draw(ARC_PICKS, seen)])
    setRound((r) => r + 1)
  }

  return (
    <section className="mt-16 sm:mt-24" aria-labelledby="random-title">
      <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
        <div>
          <h2 id="random-title" className="text-2xl font-extrabold text-pirate-text sm:text-4xl">Şansına Bırak</h2>
          <p className="mt-2 text-sm text-pirate-muted sm:text-base">Bir karakter, bir meyve, bir arc.</p>
        </div>
        <button type="button" onClick={shuffle} className="btn-ghost group min-h-11 flex-shrink-0 !px-5">
          <Shuffle className="h-4 w-4 transition-transform duration-500 group-hover:rotate-180" />
          Karıştır
        </button>
      </div>

      <ul key={round} aria-live="polite" className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        {picks.map((p, i) => (
          <li
            key={p.href}
            className={`hero-rise ${i === 2 ? 'col-span-2 md:col-span-1' : ''}`}
            style={{ '--d': `${i * 80}ms` } as React.CSSProperties}
          >
            <Link
              href={p.href}
              className={`scene-dark group relative block overflow-hidden rounded-2xl bg-ocean-deep shadow-card ${
                i === 2 ? 'aspect-[16/10] md:aspect-[4/5]' : 'aspect-[3/4] md:aspect-[4/5]'
              }`}
            >
              <Image
                src={p.image}
                alt=""
                fill
                className="object-cover object-[50%_12%] transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
                sizes="(min-width: 768px) 26rem, 50vw"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ocean-deep from-5% via-ocean-deep/40 via-40% to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <span className="block text-lg font-extrabold leading-tight tracking-tight text-pirate-text sm:text-2xl">{p.name}</span>
                <span className="mt-1 block text-sm text-pirate-text/80">{p.detail}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
