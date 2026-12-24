'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import SearchField from '@/components/related/SearchField'
import { ROSTER, getFighter } from '@/components/power/roster'
import { CHARACTERS } from '@/lib/constants/characters'
import { getCharacterThumb } from '@/lib/constants/images'
import { matchesSearch } from '@/lib/utils'
import type { Character } from '@/types'

type Props = {
  title: string
  disabledSlug: string
  onSelect: (character: Character) => void
  onClose: () => void
}

/* Güç verisi olanlar önde: onlarla çubuklar da dolar. */
const OPTIONS: readonly Character[] = [
  ...ROSTER.map((f) => f.character),
  ...CHARACTERS.filter((c) => !getFighter(c.slug)),
]

/** Yerel `<dialog>`: odak tuzağı, Esc ve arka plan kilidi tarayıcıdan gelir. */
export default function CharacterPicker({ title, disabledSlug, onSelect, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [])

  const results = useMemo(() => OPTIONS.filter((c) => matchesSearch(search, c.name, c.epithet)), [search])

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      data-lenis-prevent
      className="m-auto h-[min(42rem,88dvh)] w-[min(44rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-2xl border border-pirate-border bg-ocean-surface p-0 text-pirate-text shadow-card backdrop:bg-black/70"
    >
      <div className="flex h-full flex-col">
        <div className="border-b border-pirate-border p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h2 className="text-xl font-extrabold">{title}</h2>
            <button type="button" onClick={onClose} aria-label="Kapat" className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-pirate-muted transition-colors hover:text-pirate-text">
              <X aria-hidden className="h-5 w-5" />
            </button>
          </div>
          <div className="flex"><SearchField autoFocus value={search} onChange={setSearch} label="Karakter ara" /></div>
        </div>
        <div className="scrollbar-thin flex-1 overflow-y-auto p-4 sm:p-5">
          {results.length === 0 ? (
            <p className="py-10 text-center text-base text-pirate-muted">Bu ada uyan karakter yok.</p>
          ) : (
            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
              {results.map((c) => (
                <li key={c.slug}>
                  <button type="button" disabled={c.slug === disabledSlug} onClick={() => onSelect(c)} className="group w-full text-left disabled:cursor-not-allowed disabled:opacity-40">
                    <span className="relative block aspect-[4/5] overflow-hidden rounded-lg bg-ocean-elevated ring-gold group-enabled:group-hover:ring-2">
                      <Image src={getCharacterThumb(c.slug)} alt="" fill sizes="130px" className="object-cover object-top" />
                    </span>
                    <span className="mt-1.5 line-clamp-2 text-sm font-semibold leading-tight">{c.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  )
}
