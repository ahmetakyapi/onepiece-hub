'use client'

import { useEffect, useMemo, useState } from 'react'
import { cn } from '@/lib/utils'
import { QUIZZES } from '@/lib/constants/quizzes'
import { ARCS } from '@/lib/constants/arcs'
import { getSagaName } from '@/lib/constants/sagas'
import { useAuth } from '@/hooks/useAuth'
import QuizCard, { type BestScore } from './QuizCard'

const PAGE_SIZE = 16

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

/* Dört sütunda artan kart sayısına göre ilk kart(lar) büyür, ızgarada delik
   ya da tek kalan kart olmaz. Telefonda iki sütun: tek sayıda ilk kart tam satır. */
function spanFor(index: number, total: number): string {
  const rest = total % 4
  const mobile = index === 0 && total % 2 === 1 ? 'col-span-2' : ''
  if (rest === 1 && index === 0) return `${mobile} lg:col-span-2 lg:row-span-2`
  if (rest === 2 && index < 2) return 'lg:col-span-2'
  if (rest === 3 && index === 0) return `${mobile} lg:col-span-2`
  return mobile
}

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
  const solved = best ? filtered.filter(({ arc }) => best[arc.slug]).length : 0

  return (
    <section aria-label="Quiz listesi">
      <div className="mb-6 flex flex-col gap-4 sm:mb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-pirate-text sm:text-3xl">Arc&apos;ını Seç</h2>
          <p className="mt-1.5 text-sm text-pirate-muted" aria-live="polite">
            {filtered.length} quiz{best ? `, ${solved} tanesini çözdün.` : ' hikâye sırasıyla.'}
          </p>
        </div>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
          {SEAS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={sea === s.id}
              onClick={() => setSea(s.id)}
              className={cn(
                'min-h-11 flex-shrink-0 rounded-full border px-5 text-sm font-semibold transition-colors',
                sea === s.id
                  ? 'border-pirate-text bg-pirate-text text-ocean-deep'
                  : 'border-pirate-border bg-ocean-surface/60 text-pirate-muted hover:border-pirate-muted hover:text-pirate-text',
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <ul className="grid auto-rows-[13.5rem] grid-cols-2 gap-3 sm:auto-rows-[17rem] sm:gap-4 lg:grid-cols-4">
        {visible.map(({ arc, questionCount }, i) => {
          const span = spanFor(i, visible.length)
          return (
            <li key={arc.slug} className={cn('reveal', span)}>
              <QuizCard
                slug={arc.slug}
                name={arc.name}
                sagaName={getSagaName(arc.saga)}
                questionCount={questionCount}
                best={best?.[arc.slug]}
                large={span !== ''}
              />
            </li>
          )
        })}
      </ul>

      {collapsed && (
        <div className="mt-8 flex justify-center">
          <button type="button" onClick={() => setExpanded(true)} className="btn-ghost min-h-12 px-8">
            Daha Fazla Göster ({filtered.length - PAGE_SIZE} quiz)
          </button>
        </div>
      )}
    </section>
  )
}
