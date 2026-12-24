import Image from 'next/image'
import Link from '@/components/ui/Link'
import { getCharacterImage } from '@/lib/constants/images'
import type { RankedBounty } from './bounty-data'

/** Kâğıt iki temada da aynı: afiş gerçek bir nesne, temayla dönmez. */
export default function WantedPoster({ entry }: { entry: RankedBounty }) {
  const amount = entry.amount.toLocaleString('tr-TR')
  return (
    <Link href={`/characters/${entry.slug}`} aria-label={`${entry.name}, ödül ${amount} Berry`} className="poster-paper block rounded-sm p-4 text-center !shadow-none">
      <p className="pb-2 text-5xl font-extrabold tracking-[0.06em]">WANTED</p>
      <div className="relative aspect-[4/4.2] overflow-hidden border-2 border-current">
        <Image src={getCharacterImage(entry.slug ?? '')} alt="" fill sizes="272px" className="object-cover object-top sepia-[0.35]" />
      </div>
      <p className="mt-3 text-sm font-bold tracking-wide">DEAD OR ALIVE</p>
      <p className="text-xl font-extrabold leading-tight">{entry.name}</p>
      <p className="mt-1 text-xl font-extrabold tabular-nums">{amount}</p>
    </Link>
  )
}
