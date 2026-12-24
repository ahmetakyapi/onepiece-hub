'use client'

import { useState } from 'react'
import Image from 'next/image'
import BondList from '@/components/characters/BondList'
import { getBonds } from '@/components/characters/bonds'
import { getCharacterBySlug } from '@/lib/constants/characters'
import { getCharacterThumb } from '@/lib/constants/images'
import { GRAPH_CHARACTERS } from '@/lib/constants/relationships'
import { cn } from '@/lib/utils'

/** "Monkey D. Luffy" → "Luffy": dar etikette ayırt eden kısım son sözcük. */
const shortName = (name: string) => name.replace(/\s*\(.*\)/, '').split(' ').at(-1) ?? name

const PEOPLE = GRAPH_CHARACTERS.flatMap((slug) => getCharacterBySlug(slug) ?? [])

/** Kişi seç, bağlarını gör. */
export default function RelationshipExplorer() {
  const [selected, setSelected] = useState('luffy')
  const person = getCharacterBySlug(selected)

  return (
    <>
      <div role="group" aria-label="Karakter seç" className="-mx-5 flex gap-1 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:gap-y-4 sm:px-0">
        {PEOPLE.map((c) => {
          const active = c.slug === selected
          return (
            <button key={c.slug} type="button" aria-pressed={active} aria-label={c.name} onClick={() => setSelected(c.slug)} className="w-20 flex-shrink-0 rounded-lg pb-1 pt-1.5">
              <Image
                src={getCharacterThumb(c.slug)}
                alt=""
                width={56}
                height={56}
                className={cn('mx-auto h-14 w-14 rounded-full object-cover object-top transition-opacity duration-150', active ? 'ring-2 ring-pirate-text ring-offset-2 ring-offset-ocean-deep' : 'opacity-60 hover:opacity-100')}
              />
              <span className={cn('mt-2 block truncate text-sm', active ? 'font-semibold text-pirate-text' : 'text-pirate-muted')}>{shortName(c.name)}</span>
            </button>
          )
        })}
      </div>

      <section aria-live="polite" className="mt-12 border-t border-ink/10 pt-10">
        <h2 className="mb-6 text-2xl font-bold text-pirate-text sm:text-[2rem] sm:leading-tight">{person?.name}</h2>
        <BondList bonds={getBonds(selected)} />
      </section>
    </>
  )
}
