import { Play } from 'lucide-react'
import Link from '@/components/ui/Link'
import PageHero from '@/components/wiki/PageHero'
import QuizHub from '@/components/quiz/QuizHub'
import { QUIZZES } from '@/lib/constants/quizzes'
import { SITE_STATS } from '@/lib/constants/stats'

export default function QuizHubPage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Quiz"
          subtitle="Hatırla ve kanıtla"
          description="Her arc için beş soruluk kısa bir sınav. Cevabı anında görürsün, sonunda rütben belli olur."
          cast={['robin', 'usopp', 'vegapunk', 'chopper', 'rayleigh']}
          stats={[
            { value: SITE_STATS.quizzes, label: 'Quiz' },
            { value: SITE_STATS.quizQuestions, label: 'Soru' },
          ]}
        >
          <Link href={`/quiz/${QUIZZES[0].arcSlug}`} className="btn-gold min-h-12">
            <Play className="h-4 w-4 fill-current" />
            İlk Quizi Çöz
          </Link>
        </PageHero>
        <QuizHub />
      </div>
    </main>
  )
}
