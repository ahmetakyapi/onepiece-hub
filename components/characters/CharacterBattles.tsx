'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Swords } from 'lucide-react'
import Link from '@/components/ui/Link'
import { getCharacterThumb } from '@/lib/constants/images'
import type { Battle } from '@/types'

const PREVIEW = 6

type Outcome = { label: string; className: string }

function outcomeFor(battle: Battle, slug: string): Outcome {
  if (battle.winner === 'draw') return { label: 'Berabere', className: 'text-gold' }
  if (battle.winner === 'interrupted') return { label: 'Yarım kaldı', className: 'text-pirate-muted' }
  return battle.participantSlugs?.[battle.winner].includes(slug)
    ? { label: 'Zafer', className: 'text-haki' }
    : { label: 'Yenilgi', className: 'text-luffy' }
}

export default function CharacterBattles({ battles, slug }: { battles: Battle[]; slug: string }) {
  const [open, setOpen] = useState(false)
  const shown = open ? battles : battles.slice(0, PREVIEW)

  return (
    <>
      <ul className="grid gap-3 lg:grid-cols-2">
        {shown.map((battle) => {
          const outcome = outcomeFor(battle, slug)
          const sides = battle.participantSlugs
          const rivals = (sides?.side1.includes(slug) ? sides?.side2 : sides?.side1) ?? []
          const rivalImg = getCharacterThumb(rivals.find((r) => getCharacterThumb(r)) ?? '')
          return (
            <li key={battle.slug} className="lg:last:odd:col-span-2">
              <Link
                href="/battles"
                className="group grid grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-4 rounded-xl border border-pirate-border bg-ocean-surface p-3 pr-4 transition-colors hover:border-gold/60"
              >
                <span className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg bg-ocean-elevated">
                  {rivalImg
                    ? <Image src={rivalImg} alt="" fill sizes="64px" className="object-cover object-top" />
                    : <Swords aria-hidden className="h-6 w-6 text-pirate-muted" />}
                </span>
                <span className="min-w-0">
                  <span className="line-clamp-2 text-base font-bold leading-snug text-pirate-text transition-colors group-hover:text-gold">{battle.name}</span>
                  <span className="block truncate text-sm text-pirate-muted">{battle.arc}</span>
                </span>
                <span className={`text-sm font-bold ${outcome.className}`}>{outcome.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
      {battles.length > PREVIEW && (
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="btn-ghost mt-5">
          {open ? 'Daha az göster' : `${battles.length - PREVIEW} savaş daha göster`}
        </button>
      )}
    </>
  )
}
