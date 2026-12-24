import Image from 'next/image'
import Link from '@/components/ui/Link'
import { trNumber } from '@/components/lore/text'
import { getCharacterImage } from '@/lib/constants/images'
import { cn } from '@/lib/utils'
import type { RankedBounty } from './types'

/* Kâğıt ve mürekkep iki temada da aynı: afiş gerçek bir nesne, temayla
   dönmez (CLAUDE.md → "Kasıtlı olarak tema DIŞI"). */
const PAPER = 'radial-gradient(120% 90% at 50% 42%, rgb(238 219 178) 0%, rgb(222 194 141) 62%, rgb(176 137 82) 100%)'
const INK = 'rgb(56 33 17)'

/** Yazılar kabın genişliğine göre ölçeklenir (cqw): en uzun ödül de sığar. */
export default function WantedPoster({ entry, className, tilt, priority }: { entry: RankedBounty; className?: string; tilt?: string; priority?: boolean }) {
  const poster = (
    <div className={cn('[container-type:inline-size]', tilt)}>
      <div className="p-[5cqw] text-center shadow-card" style={{ background: PAPER, color: INK }}>
        <p className="text-[19.6cqw] font-extrabold leading-[0.95] tracking-[0.01em]">WANTED</p>
        <div className="relative mt-[2.5cqw] aspect-[5/4.4] overflow-hidden border-[1.2cqw]" style={{ borderColor: INK }}>
          <Image
            src={getCharacterImage(entry.slug ?? '')}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1024px) 380px, 90vw"
            className="object-cover object-[50%_6%] sepia-[0.35] transition-transform duration-700 ease-expo-out group-hover:scale-105"
          />
        </div>
        <p className="mt-[3cqw] text-[6.4cqw] font-bold leading-none tracking-[0.12em]">DEAD OR ALIVE</p>
        <h3 className="mt-[3cqw] whitespace-nowrap text-[9.6cqw] font-extrabold leading-none tracking-tight">{entry.name}</h3>
        <p className="mt-[3.5cqw] flex items-baseline justify-center gap-[1.5cqw] border-t-[0.6cqw] pt-[3cqw] text-[11.4cqw] font-extrabold leading-none tracking-[-0.03em]" style={{ borderColor: INK }}>
          <span aria-hidden className="text-[9cqw]">฿</span>
          <span className="tabular-nums">{trNumber(entry.amount)}</span>
          <span className="sr-only">berry</span>
        </p>
      </div>
    </div>
  )

  return (
    <li className={cn('group', className)}>
      <Link href={`/characters/${entry.slug}`} className="block transition-transform duration-500 ease-expo-out hover:-translate-y-2">
        {poster}
      </Link>
      <p className="mt-4 text-center text-base font-bold text-pirate-text">
        {entry.rank}. sıra <span className="block font-normal text-pirate-muted sm:inline">{entry.epithet}</span>
      </p>
    </li>
  )
}
