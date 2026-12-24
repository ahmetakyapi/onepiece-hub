import { BOUNTIES } from '@/lib/constants/bounties'
import { parseBounty } from '@/lib/utils'
import type { BountyEntry } from '@/types'

export type RankedBounty = BountyEntry & { rank: number; amount: number }

/** Ödülü bilinenler, yüksekten düşüğe. */
export const RANKED: RankedBounty[] = BOUNTIES.map((b) => ({ ...b, amount: parseBounty(b.bounty) }))
  .filter((b) => b.amount > 0)
  .sort((a, b) => b.amount - a.amount)
  .map((b, i) => ({ ...b, rank: i + 1 }))
