import { memo } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { getCharacterThumb } from '@/lib/constants/images'
import { formatBounty } from '@/lib/utils'
import type { RankedBounty } from './bounty-data'

const ROW = 'grid grid-cols-[1.5rem_3rem_minmax(0,1fr)_auto] items-center gap-3 py-3.5 sm:grid-cols-[2rem_3.5rem_minmax(0,1fr)_auto] sm:gap-5'

function BountyRow({ entry }: { entry: RankedBounty }) {
  const thumb = entry.slug ? getCharacterThumb(entry.slug) : ''
  const body = (
    <>
      <span className="text-sm tabular-nums text-pirate-muted sm:text-base">{entry.rank}</span>
      <span className="still flex h-12 w-12 items-center justify-center !rounded-xl text-base font-semibold text-pirate-muted sm:h-14 sm:w-14">
        {thumb ? <Image src={thumb} alt="" fill sizes="56px" className="object-top" /> : <span aria-hidden>{entry.name[0]}</span>}
      </span>
      <span className="min-w-0">
        <span className="block text-base font-semibold leading-snug sm:text-lg">{entry.name}</span>
        <span className="mt-0.5 block truncate text-sm text-pirate-muted">{entry.crew}</span>
      </span>
      <span className="text-right text-base tabular-nums sm:text-lg">
        <span className="sm:hidden">{formatBounty(entry.amount)}</span>
        <span className="hidden sm:inline">{entry.amount.toLocaleString('tr-TR')}</span>
      </span>
    </>
  )

  return (
    <li className="border-t border-ink/10">
      {entry.slug ? (
        <Link href={`/characters/${entry.slug}`} className={`row-link ${ROW}`}>{body}</Link>
      ) : (
        <div className={`text-pirate-text ${ROW}`}>{body}</div>
      )}
    </li>
  )
}

export default memo(BountyRow)
