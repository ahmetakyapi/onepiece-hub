import HakiSection from '@/components/haki/HakiSection'
import { HAKI_TYPES } from '@/components/haki/haki-data'
import PageHero from '@/components/wiki/PageHero'

export default function HakiPage() {
  return (
    <main className="page">
      <PageHero emblem="rings" title="Haki" meta={`${HAKI_TYPES.length} tür`} description="Her canlının içinde uyuyan irade." />
      <div className="space-y-28 sm:space-y-40">
        {HAKI_TYPES.map((haki) => <HakiSection key={haki.id} haki={haki} />)}
      </div>
    </main>
  )
}
