'use client'

import { useEffect, useMemo, useState } from 'react'
import MoreButton from '@/components/related/MoreButton'
import FilterBar from '@/components/related/FilterBar'
import Sift from '@/components/motion/Sift'
import { FilterSelect } from '@/components/related/FilterChip'
import NoResults from '@/components/related/NoResults'
import { QUIZZES } from '@/lib/constants/quizzes'
import { ARCS } from '@/lib/constants/arcs'
import { matchesSearch } from '@/lib/utils'
import { useAuth } from '@/hooks/useAuth'
import QuizCard, { type BestScore } from './QuizCard'

const PAGE_SIZE = 24

/* On saga süzgeci tek quizlik sonuçlar (Thriller Bark, Final) veriyordu;
   üç deniz, hikâyenin gerçek bölünmesi ve hiçbiri boş durmuyor. */
const SEAS = [
  { id: 'all', label: 'Bütün Denizler', sagas: null },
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

const SEA_OPTIONS = SEAS.map(({ id, label }) => ({ value: id, label }))

/** Hikâye sırasında, quizi olan arc'lar */
const ITEMS = ARCS.flatMap((arc) => {
  const quiz = QUIZZES.find((q) => q.arcSlug === arc.slug)
  return quiz ? [{ arc, questionCount: quiz.questions.length }] : []
})

export default function QuizHub() {
  const { user } = useAuth()
  const [sea, setSea] = useState<string>('all')
  const [query, setQuery] = useState('')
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
    return ITEMS.filter(({ arc }) => (!sagas || sagas.includes(arc.saga)) && matchesSearch(query, arc.name))
  }, [sea, query])
  const reset = () => { setSea('all'); setQuery('') }

  const collapsed = !expanded && filtered.length > PAGE_SIZE
  const visible = collapsed ? filtered.slice(0, PAGE_SIZE) : filtered

  return (
    <section aria-label="Quiz listesi">
      <FilterBar
        search={{ value: query, onChange: setQuery, label: 'Arc ara' }}
        result={`${filtered.length} quiz`}
        active={Boolean(query) || sea !== 'all'}
        onReset={reset}
      >
        <FilterSelect label="Deniz" value={sea} onChange={setSea} options={SEA_OPTIONS} className="flex-1 sm:flex-none" />
      </FilterBar>

      <Sift as="ul" sift={visible.map(({ arc }) => arc.slug).join()} className="fx-flip fx-row grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {visible.map(({ arc, questionCount }) => (
          <li key={arc.slug}>
            <QuizCard slug={arc.slug} name={arc.name} questionCount={questionCount} best={best?.[arc.slug]} />
          </li>
        ))}
      </Sift>
      {filtered.length === 0 && <NoResults title="Bu adla bir quiz yok" onReset={reset} />}

      <MoreButton left={filtered.length - visible.length} onClick={() => setExpanded(true)} />
    </section>
  )
}
