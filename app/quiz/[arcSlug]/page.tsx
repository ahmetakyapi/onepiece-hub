import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { QUIZZES, getQuizByArcSlug } from '@/lib/constants/quizzes'
import { getArcBySlug } from '@/lib/constants/arcs'
import QuizClient from '@/components/quiz/QuizClient'

type Props = {
  params: Promise<{ arcSlug: string }>
}

/** 32 quiz de statik veri — hepsi build-time'da üretilir */
export function generateStaticParams() {
  return QUIZZES.map((quiz) => ({ arcSlug: quiz.arcSlug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { arcSlug } = await params
  const arc = getArcBySlug(arcSlug)
  const quiz = getQuizByArcSlug(arcSlug)
  if (!arc || !quiz) return { title: 'Quiz Bulunamadı' }

  return {
    title: `${arc.name} Quiz`,
    description: `${arc.name} arc'ı hakkında ${quiz.questions.length} soruluk bilgi testi. Ne kadar iyi hatırlıyorsun?`,
  }
}

export default async function QuizPage({ params }: Props) {
  const { arcSlug } = await params
  const quiz = getQuizByArcSlug(arcSlug)
  const arc = getArcBySlug(arcSlug)
  if (!quiz || !arc) notFound()

  return <QuizClient arcSlug={arcSlug} />
}
