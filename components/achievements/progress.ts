import { ACHIEVEMENTS, type Achievement, type AchievementTier, type UserStats } from '@/lib/constants/achievements'

export const EMPTY_STATS: UserStats = {
  totalWatched: 0,
  totalArcsCompleted: 0,
  quizzesTaken: 0,
  perfectQuizzes: 0,
  totalQuizScore: 0,
  favoritesCount: 0,
  commentsCount: 0,
}

/** Kademe sırası: vitrin yukarıdan aşağı zorlaşır */
export const TIERS: AchievementTier[] = ['bronze', 'silver', 'gold', 'legendary']

/** Rozetin yüzü */
const FACES: Record<string, string> = {
  'first-episode': 'luffy',
  'ten-episodes': 'koby',
  'fifty-episodes': 'shanks',
  'hundred-episodes': 'zoro',
  'arc-complete': 'nami',
  'five-arcs': 'sanji',
  'ten-arcs': 'jinbe',
  'all-arcs': 'roger',
  'first-quiz': 'chopper',
  'five-quizzes': 'robin',
  'perfect-quiz': 'vegapunk',
  'quiz-master': 'rayleigh',
  'first-favorite': 'vivi',
  'ten-favorites': 'franky',
  'first-comment': 'brook',
  'ten-comments': 'usopp',
}

type Goal = { metric: keyof UserStats; target: number }

/* Eşik `check` fonksiyonunun içinde gizli. İkinci bir hedef listesi tutmak
   yerine her sayaç tek tek artırılıp rozetin açıldığı ilk değer bulunur;
   eşik değişirse ilerleme çubuğu kendiliğinden doğru kalır. */
function findGoal(a: Achievement): Goal | null {
  for (const metric of Object.keys(EMPTY_STATS) as (keyof UserStats)[]) {
    for (let n = 1; n <= 500; n++) {
      if (a.check({ ...EMPTY_STATS, [metric]: n })) return { metric, target: n }
    }
  }
  return null
}

const GOALS = new Map(ACHIEVEMENTS.map((a) => [a.id, findGoal(a)]))

export type Badge = {
  achievement: Achievement
  face: string
  unlocked: boolean
  current: number
  target: number
}

export function getBadges(stats: UserStats): Badge[] {
  return ACHIEVEMENTS.map((achievement) => {
    const goal = GOALS.get(achievement.id)
    const target = goal?.target ?? 1
    return {
      achievement,
      face: FACES[achievement.id] ?? 'luffy',
      unlocked: achievement.check(stats),
      current: goal ? Math.min(stats[goal.metric], target) : 0,
      target,
    }
  })
}

/** Açılmaya en yakın kilitli rozetler */
export function getClosest(badges: Badge[], count: number): Badge[] {
  return badges
    .filter((b) => !b.unlocked)
    .sort((a, b) => b.current / b.target - a.current / a.target || a.target - b.target)
    .slice(0, count)
}
