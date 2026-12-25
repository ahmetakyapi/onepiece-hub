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
    <section aria-labelledby="random-title">
      <div className="flex items-center justify-between gap-4">
        <h2 id="random-title" className="fx-left text-2xl font-bold text-pirate-text sm:text-[2rem]">Şansına Bırak</h2>
        <button type="button" onClick={shuffle} className="btn-ghost">
          <Shuffle className="h-4 w-4" />
          Karıştır
        </button>
      </div>
      <ul key={round} aria-live="polite" className="flip-in mt-6 grid grid-cols-3 gap-3 [perspective:70rem] sm:mt-8 sm:gap-6">
        {picks.map((p, i) => (
          <li key={p.href} style={{ '--i': i } as React.CSSProperties}>
            <Link href={p.href} className="card tilt h-full">
              <span className="still block aspect-[4/5]">
                <Image src={p.image} alt="" fill className="object-top" sizes="(min-width: 640px) 26rem, 33vw" />
              </span>
              <span className="card-body !p-3 sm:!p-5">
              <span className="block text-sm font-semibold leading-snug sm:text-xl">{p.name}</span>
              <span className="mt-0.5 hidden text-base text-pirate-muted sm:block">{p.detail}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
