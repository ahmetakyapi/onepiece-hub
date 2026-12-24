import { cn } from '@/lib/utils'
import { TIER_CONFIG, type AchievementTier } from '@/lib/constants/achievements'
import AchievementCard from './AchievementCard'
import { TIERS, type Badge } from './progress'

/* Kademe yükseldikçe kart büyür: altı bronz, beş gümüş, üç altın, iki efsane.
   Sütun sayısı kademedeki rozet sayısı kadar, tek kalan kart olmaz. */
const GRID: Record<AchievementTier, string> = {
  bronze: 'md:grid-cols-3 lg:grid-cols-6',
  silver: 'md:grid-cols-5',
  gold: 'md:grid-cols-3',
  legendary: 'md:grid-cols-2',
}

const TIER_TEXT: Record<AchievementTier, string> = {
  bronze: 'İlk adımlar. Bir akşamda birkaçını birden açabilirsin.',
  silver: 'Düzenli izleyenlerin rozetleri.',
  gold: 'Yolu yarılayanlara.',
  legendary: 'Rotanın sonunu görenlere.',
}

export default function AchievementShowcase({ badges }: { badges: Badge[] }) {
  return (
    <div className="space-y-14 sm:space-y-20">
      {TIERS.map((tier) => {
        const items = badges.filter((b) => b.achievement.tier === tier)
        const open = items.filter((b) => b.unlocked).length
        const wide = tier === 'gold' || tier === 'legendary'
        return (
          <section key={tier} aria-labelledby={`tier-${tier}`}>
            <div className="mb-5 flex items-end justify-between gap-4 sm:mb-7">
              <div>
                <h2 id={`tier-${tier}`} className={cn('text-3xl font-extrabold sm:text-5xl', TIER_CONFIG[tier].color)}>
                  {TIER_CONFIG[tier].label}
                </h2>
                <p className="mt-1.5 text-sm text-pirate-muted sm:text-base">{TIER_TEXT[tier]}</p>
              </div>
              <p className="stat-number flex-shrink-0 text-xl font-extrabold text-pirate-text sm:text-3xl">
                {open}
                <span className="text-pirate-muted"> / {items.length}</span>
              </p>
            </div>
            <ul className={cn('grid gap-3 sm:gap-4', GRID[tier])}>
              {items.map((badge) => (
                <li key={badge.achievement.id} className="reveal">
                  <AchievementCard badge={badge} wide={wide} />
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
