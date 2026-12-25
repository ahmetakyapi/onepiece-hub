'use client'

import { useState } from 'react'
import Link from '@/components/ui/Link'
import type { Battle } from '@/types'

const PREVIEW = 6

function outcomeFor(battle: Battle, slug: string): string {
  if (battle.winner === 'draw') return 'Berabere'
  if (battle.winner === 'interrupted') return 'Yarım kaldı'
  return battle.participantSlugs?.[battle.winner].includes(slug) ? 'Zafer' : 'Yenilgi'
}

export default function CharacterBattles({ battles, slug }: { battles: Battle[]; slug: string }) {
  const [open, setOpen] = useState(false)
  const shown = open ? battles : battles.slice(0, PREVIEW)

  return (
    <>
      <ul className="fx-sides grid gap-3 sm:grid-cols-2">
        {shown.map((battle) => (
          <li key={battle.slug}>
            <Link href="/battles" className="card flex h-full items-baseline justify-between gap-6 px-5 py-4">
              <span className="min-w-0">
                <span className="block text-base font-semibold">{battle.name}</span>
                <span className="mt-0.5 block text-sm text-pirate-muted">{battle.arc}</span>
              </span>
              <span className="flex-shrink-0 text-sm text-pirate-muted">{outcomeFor(battle, slug)}</span>
            </Link>
          </li>
        ))}
      </ul>
      {battles.length > PREVIEW && !open && (
        <button type="button" onClick={() => setOpen(true)} className="btn-ghost mt-8">Daha Fazla Göster</button>
      )}
    </>
  )
}
