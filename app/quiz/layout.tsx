import type { Metadata } from 'next'
import { SITE_STATS } from '@/lib/constants/stats'

export const metadata: Metadata = {
  title: 'Quiz',
  description: `Arc arc One Piece quizleri: ${SITE_STATS.quizzes} quiz, ${SITE_STATS.quizQuestions} soru. Cevabını anında gör, en iyi skorunu profiline yaz.`,
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
