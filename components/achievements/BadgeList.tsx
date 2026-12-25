import Image from 'next/image'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getCharacterThumb } from '@/lib/constants/images'
import type { Badge } from './progress'

/* Rozet kartları: yüz, ad, koşul, durum. Kazanılanın üstünden ışık geçer,
   kalanlar gri; ilerleme varsa altın çubuk. */
export default function BadgeList({ badges }: { badges: readonly Badge[] }) {
  return (
    <ul className="fx-flip grid gap-3 sm:gap-4 md:grid-cols-2">
      {badges.map(({ achievement, face, unlocked, current, target }) => (
        <li key={achievement.id} className={cn('card flex items-center gap-4 p-4 sm:p-5', unlocked && 'shine')}>
          <Image
            src={getCharacterThumb(face)}
            alt=""
            width={56}
            height={56}
            className={cn('h-14 w-14 flex-shrink-0 rounded-full object-cover object-top', !unlocked && 'opacity-60 grayscale')}
          />
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-semibold leading-snug text-pirate-text">{achievement.name}</h3>
            <p className="text-base text-pirate-muted">{achievement.description}</p>
            {!unlocked && current > 0 && (
              <span aria-hidden className="mt-2 block h-1.5 overflow-hidden rounded-full bg-ink/10">
                <span className="fx-bar block h-full rounded-full bg-sun" style={{ width: `${(current / target) * 100}%` }} />
              </span>
            )}
          </div>
          {unlocked
            ? <Check aria-label="Kazanıldı" className="h-5 w-5 flex-shrink-0 text-gold" />
            : target > 1 && <span className="flex-shrink-0 text-base tabular-nums text-pirate-muted">{current}/{target}</span>}
        </li>
      ))}
    </ul>
  )
}
