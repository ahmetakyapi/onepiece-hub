import Image from 'next/image'
import { Crown } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Battle } from '@/types'
import { shortName, sideImages, type Side } from './battle-view'

/* İki yarım, eğik kesimle ayrılır. Zemin altın: yarımların arasında kalan
   ince boşluk ayraç çizgisi olarak görünür. */
const HALF: Record<Side, string> = {
  side1: 'left-0 [clip-path:polygon(0_0,100%_0,85%_100%,0_100%)]',
  side2: 'right-0 [clip-path:polygon(15%_0,100%_0,100%_100%,0_100%)]',
}

function Half({ battle, side, faces, sizes }: { battle: Battle; side: Side; faces: number; sizes: string }) {
  const lost = battle.winner !== side && (battle.winner === 'side1' || battle.winner === 'side2')
  return (
    <div className={cn('absolute inset-y-0 flex w-[53.8%] bg-ocean-elevated', HALF[side])}>
      {sideImages(battle, side).slice(0, faces).map((src, i) => (
        <div key={src} className={cn('relative h-full flex-1 overflow-hidden', i > 0 && 'hidden sm:block')}>
          <Image
            src={src}
            alt=""
            fill
            sizes={sizes}
            className={cn(
              'object-cover object-[50%_10%] transition-transform duration-700 ease-expo-out group-hover:scale-105',
              lost && 'saturate-50',
            )}
          />
        </div>
      ))}
    </div>
  )
}

export default function VersusPoster({
  battle,
  size = 'card',
  className,
}: {
  battle: Battle
  size?: 'card' | 'stage'
  className?: string
}) {
  const stage = size === 'stage'
  const faces = stage ? 3 : 1
  const sizes = stage ? '(min-width: 1024px) 220px, 50vw' : '(min-width: 1024px) 220px, (min-width: 640px) 27vw, 54vw'

  return (
    <div className={cn('scene-dark relative overflow-hidden bg-gold', className)}>
      <Half battle={battle} side="side1" faces={faces} sizes={sizes} />
      <Half battle={battle} side="side2" faces={faces} sizes={sizes} />
      <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ocean-deep via-ocean-deep/70 to-transparent" />

      <span
        aria-hidden
        className={cn(
          'absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 -skew-x-12 bg-gold font-extrabold leading-none tracking-tight text-ocean-deep',
          stage ? 'px-4 py-2 text-4xl sm:px-6 sm:py-3 sm:text-6xl' : 'px-3 py-1.5 text-2xl',
        )}
      >
        VS
      </span>

      <div className={cn('absolute inset-x-0 bottom-0 grid grid-cols-2 items-end gap-4', stage ? 'p-5 sm:p-8' : 'p-4')}>
        {(['side1', 'side2'] as const).map((side) => (
          <div key={side} className={side === 'side2' ? 'text-right' : ''}>
            {battle.winner === side && (
              <span className={cn('mb-1 flex items-center gap-1.5 text-sm font-bold text-gold', side === 'side2' && 'justify-end')}>
                <Crown aria-hidden className="h-4 w-4" />
                Kazandı
              </span>
            )}
            <span className={cn('block font-extrabold leading-tight text-pirate-text', stage ? 'text-xl sm:text-3xl' : 'text-lg')}>
              {shortName(battle.participants[side][0])}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
