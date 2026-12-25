import { memo } from 'react'
import Link from '@/components/ui/Link'
import { tidy } from '@/components/related/format'
import type { Battle } from '@/types'
import { arcName, battleTitle } from './battle-view'
import Clash from './Clash'

/* Savaş kartı: rakip kaydırınca yandan dalar, ortadaki çizgide çarpışır.
   Savaşlar'da pencereyi açar, arc sayfasında oraya götürür. */
function BattleCard({ battle, onOpen }: { battle: Battle; onOpen?: (b: Battle) => void }) {
  const body = (
    <>
      <Clash battle={battle} sizes="(min-width: 640px) 360px, 60vw" />
      <span className="card-body block">
        <span className="flex items-baseline justify-between gap-4">
          <span className="title-card">{battleTitle(battle)}</span>
          {onOpen && <span className="flex-shrink-0 text-sm text-pirate-muted">{arcName(battle)}</span>}
        </span>
        <span className="mt-1.5 line-clamp-2 text-base text-pirate-muted">{tidy(battle.significance)}</span>
      </span>
    </>
  )
  return onOpen
    ? <button type="button" aria-haspopup="dialog" onClick={() => onOpen(battle)} className="card h-full w-full text-left">{body}</button>
    : <Link href={`/battles#${battle.slug}`} className="card h-full">{body}</Link>
}

export default memo(BattleCard)
