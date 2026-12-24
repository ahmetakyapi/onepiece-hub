import Image from 'next/image'
import { ArrowRight, Lock } from 'lucide-react'
import Link from '@/components/ui/Link'
import { cn } from '@/lib/utils'
import { getCharacterThumb } from '@/lib/constants/images'
import { getBadges, getClosest, type Badge } from '@/components/achievements/progress'
import { TIER_CONFIG, type UserStats } from '@/lib/constants/achievements'

function BadgeRow({ badge }: { badge: Badge }) {
  const { achievement, unlocked } = badge
  return (
    <li className="flex items-center gap-4 rounded-2xl border border-pirate-border bg-ocean-surface p-3">
      <span className="scene-dark relative h-16 w-14 flex-shrink-0 overflow-hidden rounded-xl bg-ocean-deep">
        <Image
          src={getCharacterThumb(badge.face)}
          alt=""
          fill
          className={cn('object-cover object-[50%_8%]', !unlocked && 'opacity-55 grayscale')}
          sizes="56px"
        />
        {!unlocked && <Lock className="absolute inset-0 m-auto h-5 w-5 text-pirate-text" />}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-base font-bold text-pirate-text">{achievement.name}</span>
        <span className={cn('block text-sm', unlocked ? `font-semibold ${TIER_CONFIG[achievement.tier].color}` : 'text-pirate-muted')}>
          {unlocked ? TIER_CONFIG[achievement.tier].label : `${achievement.description}, ${badge.current}/${badge.target}`}
        </span>
      </span>
    </li>
  )
}

/** Profilde en değerli kazanılmış rozetler ve en yakın olanlar, toplam altı */
export default function ProfileBadges({ stats }: { stats: UserStats }) {
  const badges = getBadges(stats)
  const unlocked = badges.filter((b) => b.unlocked)
  const order = ['legendary', 'gold', 'silver', 'bronze']
  const best = [...unlocked]
    .sort((a, b) => order.indexOf(a.achievement.tier) - order.indexOf(b.achievement.tier))
    .slice(0, unlocked.length >= badges.length - 3 ? 6 : 3)
  const shown = [...best, ...getClosest(badges, 6 - best.length)]

  return (
    <section aria-labelledby="badges-title">
      <div className="mb-5 flex items-end justify-between gap-4">
        <h2 id="badges-title" className="text-2xl font-extrabold text-pirate-text sm:text-3xl">
          Rozetler
          <span className="stat-number ml-3 text-pirate-muted">
            {unlocked.length}/{badges.length}
          </span>
        </h2>
        <Link
          href="/achievements"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-pirate-text underline decoration-gold decoration-2 underline-offset-4 hover:text-gold"
        >
          Hepsini Gör
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((b) => (
          <BadgeRow key={b.achievement.id} badge={b} />
        ))}
      </ul>
    </section>
  )
}
