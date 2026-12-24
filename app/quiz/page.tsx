import PageHero from '@/components/wiki/PageHero'
import QuizHub from '@/components/quiz/QuizHub'

export default function QuizHubPage() {
  return (
    <main className="page">
      <PageHero title="Quiz" description="Bir arc seç, ne kadar hatırladığını gör." />
      <QuizHub />
    </main>
  )
}
