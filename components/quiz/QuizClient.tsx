'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { Check, Volume2, VolumeX, X } from 'lucide-react'
import Link from '@/components/ui/Link'
import PageHero from '@/components/wiki/PageHero'
import Section from '@/components/related/Section'
import { cn } from '@/lib/utils'
import { QUIZZES, getQuizByArcSlug } from '@/lib/constants/quizzes'
import { ARCS, getArcBySlug } from '@/lib/constants/arcs'
import { getCharacterImage } from '@/lib/constants/images'
import { SFX, isSoundEnabled, setSoundEnabled } from '@/lib/audio'
import { useAuth } from '@/hooks/useAuth'
import { toast } from '@/lib/toast'

const LETTERS = ['A', 'B', 'C', 'D'] as const

type SaveState = 'idle' | 'saved' | 'guest' | 'error'

/** Skora göre rütbe; sonuç ekranının yüzü de buradan gelir */
function getRank(percentage: number) {
  if (percentage >= 90) return { label: 'Yonko', face: 'shanks', line: 'Tek bir ayrıntıyı bile kaçırmamışsın.' }
  if (percentage >= 70) return { label: 'Supernova', face: 'law', line: 'Çok iyi. Zirveye bir iki soru kalmış.' }
  if (percentage >= 50) return { label: 'Çaylak Korsan', face: 'usopp', line: 'Fena değil ama bu arc bir tekrar istiyor.' }
  return { label: 'Miço', face: 'koby', line: 'Herkes bir yerden başlar. Koby de miçoydu.' }
}

/** Hikâye sırasındaki sonraki quiz; son arc'ta başa döner */
function getNextQuizArc(arcSlug: string) {
  const playable = ARCS.filter((a) => QUIZZES.some((q) => q.arcSlug === a.slug))
  const index = playable.findIndex((a) => a.slug === arcSlug)
  return playable[(index + 1) % playable.length]
}

/** Telefonda alt gezinme çubuğunun altında kalan öğeyi görünür alana getirir */
function revealAndFocus(el: HTMLElement | null) {
  if (!el) return
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.focus({ preventScroll: true })
  el.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' })
}

/* Quiz oynatıcı: ekranda yalnız ilerleme, soru ve seçenekler. */
export default function QuizClient({ arcSlug }: { arcSlug: string }) {
  const quiz = getQuizByArcSlug(arcSlug)
  const arc = getArcBySlug(arcSlug)

  /** Verilen cevaplar, soru sırasıyla. Skor ve seri buradan türer. */
  const [answers, setAnswers] = useState<number[]>([])
  const [currentQ, setCurrentQ] = useState(0)
  const [finished, setFinished] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [saveState, setSaveState] = useState<SaveState>('idle')
  const { user, loading: authLoading } = useAuth()
  const scoreSaved = useRef(false)
  const nextRef = useRef<HTMLButtonElement>(null)
  const questionRef = useRef<HTMLHeadingElement>(null)
  const resultRef = useRef<HTMLHeadingElement>(null)

  const questions = useMemo(() => quiz?.questions ?? [], [quiz])
  const results = answers.map((a, i) => a === questions[i]?.correctIndex)
  const score = results.filter(Boolean).length
  const streak = results.length - 1 - results.lastIndexOf(false)
  const answered = answers.length > currentQ
  const selected = answered ? answers[currentQ] : null

  useEffect(() => {
    setSoundOn(isSoundEnabled())
  }, [])

  const toggleSound = () => {
    const next = !soundOn
    setSoundEnabled(next)
    setSoundOn(next)
    if (next) SFX.correct()
  }

  /* Skor yalnız bitince ve bir kez kaydedilir; misafire kaydedilmediği söylenir */
  useEffect(() => {
    if (!finished || scoreSaved.current || !questions.length || authLoading) return
    scoreSaved.current = true
    if (!user) {
      setSaveState('guest')
      return
    }
    fetch('/api/quiz-scores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ arcSlug, score, totalQ: questions.length }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status))
        setSaveState('saved')
      })
      .catch(() => {
        setSaveState('error')
        toast({ kind: 'error', title: 'Skor kaydedilemedi', message: 'Bağlantını kontrol edip quizi tekrar oynayabilirsin.' })
      })
  }, [finished, arcSlug, score, questions.length, user, authLoading])

  const handleSelect = useCallback((index: number) => {
    if (answered || !questions[currentQ]) return
    setAnswers((prev) => [...prev, index])
    if (!soundOn) return
    if (index !== questions[currentQ].correctIndex) SFX.wrong()
    else if ((streak + 1) % 3 === 0) SFX.streak(streak + 1)
    else SFX.correct()
  }, [answered, questions, currentQ, soundOn, streak])

  const handleNext = useCallback(() => {
    if (currentQ < questions.length - 1) {
      setCurrentQ((q) => q + 1)
      return
    }
    setFinished(true)
    const pct = (score / questions.length) * 100
    if (soundOn && pct >= 90) SFX.yonko()
  }, [currentQ, questions.length, score, soundOn])

  const handleRestart = () => {
    setAnswers([])
    setCurrentQ(0)
    setFinished(false)
    setSaveState('idle')
    scoreSaved.current = false
  }

  /* Odak akışı: cevaptan sonra şıklar kapanır, odak ilerleme düğmesine geçer;
     yeni soruda soruya, bitince sonuca. Ekran okuyucu ve klavye yerini kaybetmez. */
  useEffect(() => {
    if (answered && !finished) revealAndFocus(nextRef.current)
  }, [answered, finished])
  useEffect(() => {
    if (currentQ > 0 && !finished) revealAndFocus(questionRef.current)
  }, [currentQ, finished])
  useEffect(() => {
    if (!finished) return
    window.scrollTo({ top: 0 })
    resultRef.current?.focus({ preventScroll: true })
  }, [finished])

  /* Klavye: 1-4 ya da A-D seçer, Enter veya sağ ok ilerletir. Odak bir
     düğmedeyken Enter tarayıcıya kalır, yoksa soru iki kez ilerler. */
  useEffect(() => {
    if (!questions.length || finished) return
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return
      const target = e.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable="true"], [role="dialog"]')) return
      const key = e.key.toLocaleLowerCase('tr-TR')
      const index = /^[1-4]$/.test(key) ? Number(key) - 1 : key.length === 1 ? 'abcd'.indexOf(key) : -1
      if (!answered && index >= 0) {
        e.preventDefault()
        handleSelect(index)
        return
      }
      if (answered && (e.key === 'Enter' || e.key === 'ArrowRight')) {
        if (e.key === 'Enter' && target?.closest('button, a')) return
        e.preventDefault()
        handleNext()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [questions.length, finished, answered, handleSelect, handleNext])

  if (!quiz || !arc) {
    return (
      <main className="page">
        <PageHero title="Bu Arc'ın Quizi Yok" description="Hazır quizlerden birini seçebilirsin.">
          <Link href="/quiz" className="btn-gold">Quizlere Dön</Link>
        </PageHero>
      </main>
    )
  }

  const question = questions[currentQ]
  const isCorrect = answered && selected === question.correctIndex
  const isLast = currentQ === questions.length - 1

  if (finished) {
    const rank = getRank((score / questions.length) * 100)
    const next = getNextQuizArc(arc.slug)
    return (
      <main className="page">
        <div className="mx-auto max-w-4xl">
          <Link href={`/arcs/${arc.slug}`} className="crumb">{arc.name}</Link>
          <header className="card page-rise mt-4 grid p-6 sm:p-10 items-center gap-8 sm:grid-cols-[1fr_16rem] sm:gap-14">
            <div className="order-last sm:order-none">
              <h1 ref={resultRef} tabIndex={-1} className="text-[2.5rem] font-bold leading-[1.05] tabular-nums text-pirate-text focus-visible:!outline-none sm:text-6xl">
                {questions.length} Soruda {score} Doğru
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-pirate-muted sm:text-xl sm:leading-relaxed">Rütben {rank.label}. {rank.line}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/quiz/${next.slug}`} className="btn-gold">Sıradaki: {next.name}</Link>
                <button type="button" onClick={handleRestart} className="btn-ghost">Tekrar Oyna</button>
              </div>
              {saveState === 'guest' && (
                <p className="mt-5 text-sm text-pirate-muted">
                  Skorun kaydedilmedi.{' '}
                  <Link href={`/login?from=${encodeURIComponent(`/quiz/${arc.slug}`)}`} className="-my-3 inline-block py-3 font-semibold text-pirate-text underline underline-offset-4">Giriş yap</Link>
                </p>
              )}
              {saveState === 'saved' && <p className="mt-5 text-sm text-pirate-muted">Skorun kaydedildi.</p>}
            </div>
            <div className="still shine swap-in aspect-[16/10] !rounded-2xl sm:aspect-[4/5]">
              <Image src={getCharacterImage(rank.face)} alt="" fill priority className="object-[50%_10%]" sizes="(min-width: 640px) 16rem, 100vw" />
            </div>
          </header>

          <Section title="Cevapların">
            <ol className="fx-rise space-y-3">
              {questions.map((q, i) => (
                <li key={q.question} className="card flex gap-4 px-5 py-4">
                  {results[i]
                    ? <Check aria-label="Doğru" className="mt-0.5 h-5 w-5 flex-shrink-0 text-haki-deep" />
                    : <X aria-label="Yanlış" className="mt-0.5 h-5 w-5 flex-shrink-0 text-luffy" />}
                  <div className="min-w-0">
                    <p className="text-base font-semibold text-pirate-text">{q.question}</p>
                    <p className="mt-1 text-base text-pirate-muted">
                      {q.options[q.correctIndex]}
                      {!results[i] && <>, sen <s>{q.options[answers[i]]}</s> dedin</>}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>
        </div>
      </main>
    )
  }

  return (
    <main className="page">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center justify-between gap-4">
          <Link href="/quiz" className="crumb">Quizler</Link>
          <button type="button" onClick={toggleSound} aria-pressed={soundOn} aria-label="Ses efektleri" className="-mr-3 flex h-11 w-11 items-center justify-center rounded-full text-pirate-muted transition-colors hover:text-pirate-text">
            {soundOn ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </button>
        </div>

        <div
          role="progressbar"
          aria-label="Quiz ilerlemesi"
          aria-valuemin={0}
          aria-valuemax={questions.length}
          aria-valuenow={answers.length}
          className="mt-3 h-2 overflow-hidden rounded-full bg-ink/10"
        >
          <span className="block h-full rounded-full bg-sun transition-[width] duration-300" style={{ width: `${(answers.length / questions.length) * 100}%` }} />
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4 text-sm text-pirate-muted">
          <h1 className="font-medium tracking-normal">{arc.name} Quizi</h1>
          <p className="tabular-nums">{currentQ + 1}/{questions.length}</p>
        </div>

        <div key={currentQ} className="quiz-in">
          <h2 ref={questionRef} tabIndex={-1} className="mt-10 scroll-mt-28 text-[1.75rem] font-bold leading-tight text-pirate-text focus-visible:!outline-none sm:mt-14 sm:text-4xl sm:leading-tight">
            {question.question}
          </h2>

          <div className="quiz-in mt-8 grid gap-3">
            {question.options.map((option, i) => {
              const right = answered && i === question.correctIndex
              const wrong = answered && i === selected && !right
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleSelect(i)}
                  disabled={answered}
                  style={{ '--i': i + 1 } as React.CSSProperties}
                  className={cn(
                    'flex min-h-[3.75rem] items-center gap-4 rounded-2xl px-5 py-3 text-left transition-[background-color,opacity,translate] duration-200',
                    !answered && 'bg-ocean-surface hover:translate-x-2 hover:bg-ocean-elevated active:scale-[0.98]',
                    right && 'is-right bg-haki/25',
                    wrong && 'is-wrong bg-luffy/25',
                    answered && !right && !wrong && 'bg-ocean-surface opacity-50',
                  )}
                >
                  <span aria-hidden className="flex w-5 flex-shrink-0 justify-center text-base text-pirate-muted">
                    {right ? <Check className="h-5 w-5 text-haki-deep" /> : wrong ? <X className="h-5 w-5 text-luffy" /> : LETTERS[i]}
                  </span>
                  <span className="text-lg font-semibold leading-snug text-pirate-text">{option}</span>
                </button>
              )
            })}
          </div>

          {/* Yer baştan ayrılı: geri bildirim gelince şıklar oynamaz */}
          <div className="mt-6 flex min-h-12 items-center justify-between gap-4">
            <p aria-live="polite" className="text-lg font-semibold">
              {answered && <span className={isCorrect ? 'text-haki-deep' : 'text-luffy'}>{isCorrect ? 'Doğru' : 'Yanlış'}</span>}
              {answered && !isCorrect && <span className="sr-only">, cevap {question.options[question.correctIndex]}</span>}
            </p>
            {answered && (
              <button ref={nextRef} type="button" onClick={handleNext} className="btn-gold scroll-mb-28">{isLast ? 'Sonucu Gör' : 'Sonraki Soru'}</button>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
