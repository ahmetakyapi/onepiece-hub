import type { Metadata } from 'next'
import PageHero from '@/components/wiki/PageHero'
import AchievementsClient from '@/components/achievements/AchievementsClient'
import { SITE_STATS } from '@/lib/constants/stats'

export const metadata: Metadata = {
  title: 'Başarımlar',
  description: `İzledikçe, quiz çözdükçe ve yorum yazdıkça açılan ${SITE_STATS.achievements} rozet. Bronzdan efsaneviye dört kademe.`,
}

export default function AchievementsPage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Başarımlar"
          subtitle="Rozetini kazan"
          description="İzlediğin her bölüm, çözdüğün her quiz ve yazdığın her yorum sayılır. Dört kademe, en tepede Korsan Kralı."
          cast={['roger', 'whitebeard', 'mihawk', 'yamato', 'ace']}
        />
        <AchievementsClient />
      </div>
    </main>
  )
}
