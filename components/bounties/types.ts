import type { BountyEntry } from '@/types'

export type RankedBounty = BountyEntry & { rank: number; amount: number }

export type BountyTier = { id: string; label: string; min: number; bar: string }
