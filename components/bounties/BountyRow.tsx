import { memo } from 'react'
import Image from 'next/image'
import { Skull } from 'lucide-react'
import Link from '@/components/ui/Link'
import { trNumber } from '@/components/lore/text'
import { getCharacterThumb } from '@/lib/constants/images'
import { cn } from '@/lib/utils'
import type { RankedBounty } from './types'

const ROW =
  'grid min-h-[4.25rem] grid-cols-[1.75rem_2.75rem_minmax(0,1fr)] items-center gap-3 px-3 py-2.5 sm:grid-cols-[2.5rem_3rem_minmax(0,1fr)_auto] sm:gap-4 sm:px-5 lg:grid-cols-[2.5rem_3rem_minmax(0,1.1fr)_minmax(0,0.8fr)_minmax(0,1fr)_11rem]'

function BountyRow({ entry, top, bar }: { entry: RankedBounty; top: number; bar: string }) {
  const thumb = entry.slug ? getCharacterThumb(entry.slug) : ''
  const body = (
    <>
      <span className="text-right font-mono text-base font-bold text-pirate-muted">{entry.rank}</span>
      <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg bg-ocean-elevated text-pirate-muted sm:h-12 sm:w-12">
        {thumb ? <Image src={thumb} alt="" fill sizes="48px" className="object-cover object-top" /> : <Skull aria-hidden className="h-6 w-6" />}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-base font-bold text-pirate-text transition-colors group-hover:text-gold">{entry.name}</span>
        <span className="hidden truncate text-sm text-pirate-muted sm:block">{entry.epithet}</span>
        <span aria-hidden className="block font-mono text-sm font-bold text-pirate-muted sm:hidden">{trNumber(entry.amount)}</span>
      </span>
      <span className="hidden truncate text-sm text-pirate-muted lg:block">{entry.crew}</span>
      <span aria-hidden className="hidden h-2 overflow-hidden rounded-full bg-ink/10 lg:block">
        <span className={cn('block h-full origin-left rounded-full', bar)} style={{ transform: `scaleX(${Math.max(entry.amount / top, 0.004)})` }} />
      </span>
      <span className="sr-only text-right font-mono text-base font-bold tracking-tight text-pirate-text sm:not-sr-only">
        {trNumber(entry.amount)}
        <span className="sr-only"> berry</span>
      </span>
    </>
  )

  return (
    <li className="border-t border-ink/10 first:border-t-0">
      {entry.slug ? (
        <Link href={`/characters/${entry.slug}`} className={cn(ROW, 'group transition-colors hover:bg-ink/[0.04]')}>{body}</Link>
      ) : (
        <div className={ROW}>{body}</div>
      )}
    </li>
  )
}

export default memo(BountyRow)
