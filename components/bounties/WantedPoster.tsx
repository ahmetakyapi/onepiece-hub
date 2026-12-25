import { memo } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { getCharacterImage } from '@/lib/constants/images'
import { formatBounty } from '@/lib/utils'
import type { RankedBounty } from './bounty-data'

const BOX = 'poster-paper pinned block rounded-sm p-2.5 pt-5 text-center sm:p-4 sm:pt-6'

/** Kâğıt iki temada da aynı: afiş gerçek bir nesne, temayla dönmez. Çividen
 *  sallanır (`.pinned`). Portresi olmayanın yerinde adının ilk harfi durur. */
function WantedPoster({ entry, lean = 0 }: { entry: RankedBounty; lean?: number }) {
  const amount = entry.amount.toLocaleString('tr-TR')
  const src = entry.slug ? getCharacterImage(entry.slug) : ''
  const style = { '--lean': `${lean}deg` } as React.CSSProperties
  const body = (
    <>
      <p className="text-[1.75rem] font-extrabold leading-none tracking-[0.06em] sm:text-[2.6rem]">WANTED</p>
      <div className="relative mt-2 flex aspect-[4/4.2] items-center justify-center overflow-hidden border-2 border-current text-6xl font-extrabold">
        {src ? <Image src={src} alt="" fill sizes="(min-width: 1024px) 270px, 45vw" className="object-cover object-top sepia-[0.35]" /> : <span aria-hidden>{entry.name[0]}</span>}
      </div>
      <p className="mt-2 text-xs font-bold tracking-wide sm:text-sm">DEAD OR ALIVE</p>
      <p className="truncate text-base font-extrabold leading-tight sm:text-xl">{entry.name}</p>
      <p className="mt-1 text-base font-extrabold tabular-nums sm:text-lg">
        <span className="sm:hidden">{formatBounty(entry.amount)}</span>
        <span className="hidden sm:inline">{amount}</span>
      </p>
    </>
  )
  if (!entry.slug) return <div className={BOX} style={style}>{body}</div>
  return <Link href={`/characters/${entry.slug}`} aria-label={`${entry.rank}. ${entry.name}, ödül ${amount} Berry`} className={BOX} style={style}>{body}</Link>
}

export default memo(WantedPoster)
