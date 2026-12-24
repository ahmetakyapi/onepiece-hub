import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import BountyBoard from '@/components/bounties/BountyBoard'
import type { BountyTier, RankedBounty } from '@/components/bounties/types'
import { trNumber } from '@/components/lore/text'
import Link from '@/components/ui/Link'
import PageHero from '@/components/wiki/PageHero'
import { BOUNTIES } from '@/lib/constants/bounties'
import { getCharacterImage } from '@/lib/constants/images'
import { parseBounty } from '@/lib/utils'

const TIERS: BountyTier[] = [
  { id: 'emperor', label: 'İmparator Seviyesi', min: 3_000_000_000, bar: 'bg-gold' },
  { id: 'commander', label: 'Komutan Seviyesi', min: 1_000_000_000, bar: 'bg-sea' },
  { id: 'supernova', label: 'Supernova Seviyesi', min: 300_000_000, bar: 'bg-luffy' },
  { id: 'rookie', label: 'Çaylak Seviyesi', min: 0, bar: 'bg-accent-silver' },
]

const RANKED: RankedBounty[] = BOUNTIES.map((b) => ({ ...b, amount: parseBounty(b.bounty) }))
  .filter((b) => b.amount > 0)
  .sort((a, b) => b.amount - a.amount)
  .map((b, i) => ({ ...b, rank: i + 1 }))

const TOTAL_BILLIONS = RANKED.reduce((sum, b) => sum + b.amount, 0) / 1_000_000_000

export default function BountiesPage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Aranıyor"
          subtitle="Ölü ya da diri"
          description="Dünya Hükümeti'nin başına ödül koyduğu herkes, en pahalıdan en ucuza."
          cast={['luffy', 'hancock', 'blackbeard', 'shanks', 'law']}
          stats={[
            { value: RANKED.length, label: 'Aranan korsan' },
            { value: `${TOTAL_BILLIONS.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} milyar`, label: 'Toplam ödül' },
          ]}
        />
        <BountyBoard entries={RANKED} tiers={TIERS} />

        <aside className="reveal mt-14 grid overflow-hidden rounded-3xl bg-ocean-surface shadow-card sm:grid-cols-[18rem_1fr]">
          <div className="relative h-56 sm:h-full sm:min-h-[16rem]">
            <Image src={getCharacterImage('chopper')} alt="Tony Tony Chopper" fill sizes="(min-width: 640px) 288px, 100vw" className="object-cover object-[50%_20%]" />
          </div>
          <div className="self-center p-6 sm:p-10">
            <h2 className="text-2xl font-extrabold text-pirate-text sm:text-3xl">Chopper Neden Yalnızca {trNumber(1000)} Berry?</h2>
            <p className="mt-3 max-w-2xl text-base text-pirate-muted">
              Dünya Hükümeti onu geminin doktoru değil, evcil hayvanı sanıyor. Bu yüzden Yonko mürettebatının en düşük ödülü hâlâ onda.
            </p>
            <Link href="/wanted-poster" className="btn-ghost mt-6">
              Kendi Afişini Yap
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </div>
    </main>
  )
}
