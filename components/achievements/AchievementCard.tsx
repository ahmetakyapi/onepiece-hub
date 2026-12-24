import { memo } from 'react'
import Image from 'next/image'
import { Check, Lock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getCharacterImage } from '@/lib/constants/images'
import { TIER_CONFIG, type AchievementTier } from '@/lib/constants/achievements'
import type { Badge } from './progress'

/* Tailwind sınıfları tam yazılı olmalı; TIER_CONFIG'teki soluk tonlar
   vitrin çerçevesi için yetersiz kalıyordu */
const FRAME: Record<AchievementTier, { border: string; bar: string }> = {
  bronze: { border: 'border-accent-bronze', bar: 'bg-accent-bronze' },
  silver: { border: 'border-accent-silver', bar: 'bg-accent-silver' },
  gold: { border: 'border-gold', bar: 'bg-gold' },
  legendary: { border: 'border-fruit', bar: 'bg-fruit' },
}

type Props = {
  badge: Badge
  /** Üst kademelerde görsel yanda, kart yatay ve büyük */
  wide?: boolean
}

function AchievementCard({ badge, wide }: Props) {
  const { achievement, face, unlocked, current, target } = badge
  const frame = FRAME[achievement.tier]

  return (
    <article
      className={cn(
        'grid h-full grid-cols-[6rem_minmax(0,1fr)] overflow-hidden rounded-2xl border-2 bg-ocean-surface',
        wide ? 'md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]' : 'md:grid-cols-1 md:grid-rows-[auto_1fr]',
        unlocked ? frame.border : 'border-pirate-border',
      )}
    >
      <div className={cn('scene-dark relative min-h-[7.5rem] overflow-hidden bg-ocean-deep', wide ? 'md:min-h-[13rem]' : 'md:aspect-[4/5]')}>
        <Image
          src={getCharacterImage(face)}
          alt=""
          fill
          className={cn('object-cover object-[50%_8%]', !unlocked && 'opacity-55 grayscale')}
          sizes="(min-width: 768px) 16rem, 6rem"
        />
        <span
          className={cn(
            'absolute bottom-2.5 left-2.5 flex h-9 w-9 items-center justify-center rounded-full md:bottom-3 md:left-3',
            unlocked ? `${frame.bar} text-ocean-deep` : 'bg-ocean-deep text-pirate-text',
          )}
        >
          {unlocked ? <Check className="h-5 w-5" strokeWidth={3} /> : <Lock className="h-4 w-4" />}
        </span>
      </div>

      <div className={cn('flex min-w-0 flex-col justify-center p-4', wide ? 'md:p-6' : 'md:justify-start')}>
        <h3 className={cn('text-base font-extrabold leading-snug text-pirate-text', wide && 'md:text-2xl')}>{achievement.name}</h3>
        <p className={cn('mt-1 text-sm text-pirate-muted', wide && 'md:text-base')}>{achievement.description}</p>
        <div className={cn('pt-3', !wide && 'md:mt-auto')}>
          {unlocked ? (
            <p className={cn('text-sm font-bold', TIER_CONFIG[achievement.tier].color)}>Kazanıldı</p>
          ) : (
            <div className="flex items-center gap-3">
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-pirate-border">
                <span
                  className={cn('block h-full origin-left rounded-full', frame.bar)}
                  style={{ transform: `scaleX(${current / target})` }}
                />
              </span>
              <span className="stat-number text-sm font-semibold text-pirate-text">
                {current}/{target}
              </span>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export default memo(AchievementCard)
