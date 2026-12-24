import type { Metadata } from 'next'
import AchievementsClient from '@/components/achievements/AchievementsClient'
import { SITE_STATS } from '@/lib/constants/stats'

export const metadata: Metadata = {
  title: 'Başarımlar',
  description: `İzledikçe, quiz çözdükçe ve yorum yazdıkça açılan ${SITE_STATS.achievements} rozet.`,
}

export default function AchievementsPage() {
  return <AchievementsClient />
}
