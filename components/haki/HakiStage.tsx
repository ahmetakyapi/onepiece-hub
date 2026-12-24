'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import Meter from '@/components/lore/Meter'
import { getCharacterImage } from '@/lib/constants/images'
import { cn } from '@/lib/utils'
import { HAKI_LEVELS, HAKI_TONE, HAKI_TYPES, type HakiType } from './haki-data'

function HakiPanel({ haki }: { haki: HakiType }) {
  const tone = HAKI_TONE[haki.id]
  return (
    <div role="tabpanel" id={`haki-${haki.id}`} aria-labelledby={`haki-tab-${haki.id}`} className="page-enter pt-8 sm:pt-10">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <h2 className="text-3xl font-extrabold text-pirate-text sm:text-4xl">{haki.name}</h2>
          <p lang="ja" className={cn('mt-1 text-lg font-semibold', tone.text)}>{haki.japaneseName}</p>
          <p className="mt-4 text-lg leading-relaxed text-pirate-text">{haki.description}</p>
        </div>
        <div>
          <h3 className="text-lg font-bold text-pirate-text">Nasıl Çalışır?</h3>
          <p className="mt-2 text-base text-pirate-muted">{haki.howItWorks}</p>
          <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-ink/10 pt-4">
            <div>
              <dt className="text-sm text-pirate-muted">İlk görünüm</dt>
              <dd className="mt-0.5 text-base font-bold text-pirate-text">{haki.firstSeen}</dd>
            </div>
            <div>
              <dt className="text-sm text-pirate-muted">Nadirlik</dt>
              <dd className="mt-0.5 text-base font-bold text-pirate-text">{haki.rarity}</dd>
            </div>
          </dl>
        </div>
      </div>

      <h3 className="mb-5 mt-12 text-2xl font-extrabold text-pirate-text">İleri Formlar</h3>
      <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
        {haki.advancedForms.map((form) => (
          <li key={form.name} className="grid grid-cols-[7rem_1fr] overflow-hidden rounded-2xl bg-ocean-surface shadow-card md:grid-cols-1 md:grid-rows-[auto_1fr]">
            <div className="relative min-h-40 bg-ocean-elevated md:h-56">
              <Image src={getCharacterImage(form.image)} alt="" fill sizes="(min-width: 768px) 400px, 112px" className="object-cover object-[50%_8%]" />
            </div>
            <div className="p-4 sm:p-5">
              <h4 className="text-lg font-extrabold text-pirate-text">{form.name}</h4>
              <p className="mt-1.5 text-sm text-pirate-muted">{form.description}</p>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="mb-5 mt-12 text-2xl font-extrabold text-pirate-text">Kimler Kullanıyor?</h3>
      <ul
        className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))] lg:px-0"
        style={{ '--cols': haki.users.length > 10 ? 8 : haki.users.length } as React.CSSProperties}
      >
        {haki.users.map((user) => (
          <li key={user.name} className="w-28 shrink-0 snap-start sm:w-32 lg:w-auto">
            <Link href={`/characters/${user.slug}`} className="group block">
              <span className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-ocean-elevated">
                <Image src={getCharacterImage(user.slug)} alt="" fill sizes="145px" className="object-cover object-[50%_8%] transition-transform duration-700 ease-expo-out group-hover:scale-105" />
              </span>
              <span className="mt-2 block text-sm font-bold leading-snug text-pirate-text transition-colors group-hover:text-gold">{user.name}</span>
              <span className="mt-1 flex items-center gap-2 text-sm text-pirate-muted">
                <Meter label="Seviye" value={HAKI_LEVELS[user.level].value} max={3} tone={tone.bar} />
                {HAKI_LEVELS[user.level].label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Üç haki türü, üç afiş. Afiş aynı zamanda sekmedir. */
export default function HakiStage() {
  const [active, setActive] = useState(0)

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    const next = (active + step + HAKI_TYPES.length) % HAKI_TYPES.length
    setActive(next)
    document.getElementById(`haki-tab-${HAKI_TYPES[next].id}`)?.focus()
  }

  return (
    <section aria-label="Haki türleri">
      <div role="tablist" aria-label="Haki türü seç" onKeyDown={onKeyDown} className="grid grid-cols-3 gap-2 sm:gap-4">
        {HAKI_TYPES.map((haki, i) => {
          const selected = i === active
          return (
            <button
              key={haki.id}
              id={`haki-tab-${haki.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={selected ? `haki-${haki.id}` : undefined}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className="group scene-dark relative h-52 overflow-hidden rounded-2xl bg-ocean-deep text-left shadow-card sm:h-80 lg:h-[27rem]"
            >
              <Image
                src={getCharacterImage(haki.hero)}
                alt=""
                fill
                sizes="(min-width: 1280px) 400px, 33vw"
                className={cn(
                  'object-cover object-[50%_8%] transition duration-700 ease-expo-out group-hover:scale-105',
                  !selected && 'opacity-55 saturate-50 group-hover:opacity-90',
                )}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/30 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-3 sm:p-6">
                <span className="block text-base font-extrabold leading-tight text-pirate-text sm:text-3xl">{haki.short}</span>
                <span className="mt-1 hidden text-base text-pirate-text/85 sm:block">{haki.users.length} bilinen kullanıcı</span>
              </span>
              <span className={cn('absolute inset-x-0 bottom-0 h-1.5 origin-left transition-transform duration-500 ease-expo-out', HAKI_TONE[haki.id].bar, selected ? 'scale-x-100' : 'scale-x-0')} />
            </button>
          )
        })}
      </div>
      <HakiPanel key={HAKI_TYPES[active].id} haki={HAKI_TYPES[active]} />
    </section>
  )
}
