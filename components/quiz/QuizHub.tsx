'use client'

import { useEffect, useMemo, useState } from 'react'
import Sift from '@/components/motion/Sift'
import FilterChip, { FilterRail } from '@/components/related/FilterChip'
import { QUIZZES } from '@/lib/constants/quizzes'
import { ARCS } from '@/lib/constants/arcs'
import { useAuth } from '@/hooks/useAuth'
import QuizCard, { type BestScore } from './QuizCard'

const PAGE_SIZE = 24

/* On saga süzgeci tek quizlik sonuçlar (Thriller Bark, Final) veriyordu;
   üç deniz, hikâyenin gerçek bölünmesi ve hiçbiri boş durmuyor. */
const SEAS = [
  { id: 'all', label: 'Tümü', sagas: null },
  { id: 'east-blue', label: 'East Blue', sagas: ['east-blue'] },
  {
    id: 'grand-line',
    label: 'Grand Line',
    sagas: ['alabasta', 'sky-island', 'water-7', 'thriller-bark', 'summit-war'],
  },
  {
    id: 'new-world',
    label: 'Yeni Dünya',
    sagas: ['fish-man-island', 'dressrosa', 'four-emperors', 'final'],
  },
] as const

/** Hikâye sırasında, quizi olan arc'lar */
const ITEMS = ARCS.flatMap((arc) => {
  const quiz = QUIZZES.find((q) => q.arcSlug === arc.slug)
  return quiz ? [{ arc, questionCount: quiz.questions.length }] : []
})

export default function QuizHub() {
  const { user } = useAuth()
  const [sea, setSea] = useState<(typeof SEAS)[number]['id']>('all')
  const [expanded, setExpanded] = useState(false)
  const [best, setBest] = useState<Record<string, BestScore> | null>(null)

  /* Skorlar yalnız DB'de; misafirde istek atılmaz */
  useEffect(() => {
    if (!user) {
      setBest(null)
      return
    }
    let cancelled = false
    fetch('/api/quiz-scores')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data?.data?.scores) return
        const map: Record<string, BestScore> = {}
        for (const s of data.data.scores as ({ arcSlug: string } & BestScore)[]) {
          map[s.arcSlug] = { score: s.score, totalQ: s.totalQ }
        }
        setBest(map)
      })
      .catch(() => {
        /* Skorlar ek bilgi, liste onlarsız da çalışır */
      })
    return () => {
      cancelled = true
    }
  }, [user])

  const filtered = useMemo(() => {
    const sagas: readonly string[] | null = SEAS.find((s) => s.id === sea)?.sagas ?? null
    return sagas ? ITEMS.filter(({ arc }) => sagas.includes(arc.saga)) : ITEMS
  }, [sea])

  const collapsed = sea === 'all' && !expanded && filtered.length > PAGE_SIZE
  const visible = collapsed ? filtered.slice(0, PAGE_SIZE) : filtered

  return (
    <section aria-label="Quiz listesi">
      <FilterRail label="Denize göre süz">
        {SEAS.map((s) => <FilterChip key={s.id} active={sea === s.id} onClick={() => setSea(s.id)} label={s.label} />)}
      </FilterRail>

      <Sift as="ul" sift={visible.map(({ arc }) => arc.slug).join()} className="fx-flip fx-row mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {visible.map(({ arc, questionCount }) => (
          <li key={arc.slug}>
            <QuizCard slug={arc.slug} name={arc.name} questionCount={questionCount} best={best?.[arc.slug]} />
          </li>
        ))}
      </Sift>

      {collapsed && (
        <button type="button" onClick={() => setExpanded(true)} className="btn-ghost mx-auto mt-12 flex">Daha Fazla Göster</button>
      )}
    </section>
  )
}
