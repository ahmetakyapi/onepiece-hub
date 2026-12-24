'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import {
  ArrowLeft, ArrowRight, Check, Flame, RotateCcw, Volume2, VolumeX, X,
} from 'lucide-react'
import Link from '@/components/ui/Link'
import { cn } from '@/lib/utils'
import { QUIZZES, getQuizByArcSlug } from '@/lib/constants/quizzes'
import { ARCS, getArcBySlug } from '@/lib/constants/arcs'
import { getArcImage, getCharacterImage } from '@/lib/constants/images'
import { SFX, isSoundEnabled, setSoundEnabled } from '@/lib/audio'
import { useAuth } from '@/hooks/useAuth'
import { toast } from '@/lib/toast'

const Confetti = dynamic(() => import('@/components/ui/Confetti'), { ssr: false })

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

/**
 * Quiz oynatıcı. Sayfa server component, 32 quiz build'de statik üretilir.
 * Sahne `scene-dark`: arc kapağı iki temada da koyu zeminde durur.
 */
/** Telefonda alt gezinme çubuğunun altında kalan öğeyi görünür alana getirir */
function revealAndFocus(el: HTMLElement | null) {
  if (!el) return
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.focus({ preventScroll: true })
  el.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' })
}

export default function QuizClient({ arcSlug }: { arcSlug: string }) {
  const quiz = getQuizByArcSlug(arcSlug)
  const arc = getArcBySlug(arcSlug)

  /** Verilen cevaplar, soru sırasıyla. Skor ve seri buradan türer. */
  const [answers, setAnswers] = useState<number[]>([])
  const [currentQ, setCurrentQ] = useState(0)
  const [finished, setFinished] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [celebrate, setCelebrate] = useState(false)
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
    setCelebrate(pct >= 70 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    if (soundOn && pct >= 90) SFX.yonko()
  }, [currentQ, questions.length, score, soundOn])

  const handleRestart = () => {
    setAnswers([])
    setCurrentQ(0)
    setFinished(false)
    setCelebrate(false)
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
      <main className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="max-w-sm text-center">
          <h1 className="mb-3 text-3xl font-extrabold text-pirate-text">Bu Arc&apos;ın Quizi Yok</h1>
          <p className="mb-6 text-base text-pirate-muted">Hazır quizler arasından başka bir arc seçebilirsin.</p>
          <Link href="/quiz" className="btn-gold min-h-12">Quizlere Dön</Link>
        </div>
      </main>
    )
  }

  const cover = getArcImage(arc.slug)
  const question = questions[currentQ]
  const isCorrect = answered && selected === question.correctIndex
  const isLast = currentQ === questions.length - 1

  if (finished) {
    const rank = getRank((score / questions.length) * 100)
    const next = getNextQuizArc(arc.slug)
    return (
      <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
        {celebrate && <Confetti />}
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <section className="scene-dark relative overflow-hidden rounded-3xl bg-ocean-deep shadow-card md:grid md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
            <div className="relative h-64 overflow-hidden md:h-auto">
              <Image
                src={getCharacterImage(rank.face)}
                alt=""
                fill
                priority
                className="object-cover object-[50%_10%]"
                sizes="(min-width: 768px) 26rem, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/10 to-transparent md:bg-gradient-to-l md:from-ocean-deep md:via-transparent" />
            </div>

            <div className="relative -mt-16 px-5 pb-8 sm:px-8 md:mt-0 md:py-12 lg:px-12">
              <h1
                ref={resultRef}
                tabIndex={-1}
                className="animate-fade-in-up text-4xl font-extrabold text-pirate-text focus-visible:!outline-none sm:text-5xl lg:text-6xl"
              >
                Rütben {rank.label}
              </h1>
              <p className="mt-3 text-base text-pirate-text/80">{rank.line}</p>

              <div className="mt-7 flex flex-wrap items-end gap-x-6 gap-y-3">
                <p className="stat-number text-7xl font-extrabold leading-none text-gold sm:text-8xl">
                  {score}
                  <span className="text-4xl text-pirate-text/50 sm:text-5xl">/{questions.length}</span>
                </p>
                <p className="pb-1 text-base text-pirate-text/80">doğru cevap, {arc.name}</p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href={`/quiz/${next.slug}`} className="btn-gold min-h-12">
                  Sıradaki: {next.name}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button type="button" onClick={handleRestart} className="btn-ghost min-h-12">
                  <RotateCcw className="h-4 w-4" />
                  Tekrar Oyna
                </button>
              </div>

              {saveState === 'guest' && (
                <p className="mt-6 text-sm text-pirate-muted">
                  Skorun kaydedilmedi. En iyi skorunu saklamak için{' '}
                  <Link
                    href={`/login?from=${encodeURIComponent(`/quiz/${arc.slug}`)}`}
                    className="-my-2 inline-block py-2 font-semibold text-gold underline underline-offset-4"
                  >
                    giriş yap
                  </Link>
                  .
                </p>
              )}
              {saveState === 'saved' && (
                <p className="mt-6 flex items-center gap-2 text-sm text-pirate-muted">
                  <Check className="h-4 w-4 text-haki" />
                  En iyi skorun profilinde.
                </p>
              )}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="mb-5 text-2xl font-extrabold text-pirate-text sm:text-3xl">Cevapların</h2>
            <ol className="divide-y divide-pirate-border border-y border-pirate-border">
              {questions.map((q, i) => (
                <li key={q.question} className="flex gap-4 py-5">
                  <span
                    className={cn(
                      'mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full',
                      results[i] ? 'bg-haki/15 text-haki-deep' : 'bg-luffy/15 text-luffy',
                    )}
                  >
                    {results[i] ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                    <span className="sr-only">{results[i] ? 'Doğru' : 'Yanlış'}</span>
                  </span>
                  <div className="min-w-0 md:flex md:flex-1 md:items-baseline md:justify-between md:gap-10">
                    <p className="text-base font-semibold text-pirate-text">{q.question}</p>
                    <p className="mt-1 text-sm text-pirate-muted md:mt-0 md:max-w-[45%] md:text-right">
                      <span className="font-semibold text-pirate-text">{q.options[q.correctIndex]}</span>
                      {!results[i] && <span className="block">Senin cevabın: {q.options[answers[i]]}</span>}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <Link
              href={`/arcs/${arc.slug}`}
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-pirate-text underline decoration-gold decoration-2 underline-offset-4 hover:text-gold"
            >
              {arc.name} arc&apos;ına dön
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        </div>
      </main>
    )
  }

  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <section
          aria-label={`${arc.name} quizi`}
          className="scene-dark relative overflow-hidden rounded-3xl bg-ocean-deep shadow-card lg:grid lg:min-h-[41rem] lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)]"
        >
          {/* Kapak: masaüstünde sol sütun, telefonda başlığın zemini */}
          <div className="absolute inset-x-0 top-0 h-52 overflow-hidden lg:relative lg:inset-auto lg:h-auto">
            <Image
              src={cover}
              alt=""
              fill
              priority
              className="object-cover object-[50%_20%]"
              sizes="(min-width: 1024px) 25rem, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/50 to-ocean-deep/20" />
            <div className="absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-l from-ocean-deep to-transparent lg:block" />
          </div>

          <div className="relative flex flex-col px-5 pb-6 pt-5 sm:px-8 sm:pb-8 lg:px-10 lg:py-9">
            <div className="flex items-center justify-between gap-3">
              <Link
                href="/quiz"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ocean-deep/80 pl-3 pr-4 text-sm font-semibold text-pirate-text transition-colors hover:text-gold"
              >
                <ArrowLeft className="h-4 w-4" />
                Quizler
              </Link>
              <button
                type="button"
                onClick={toggleSound}
                aria-pressed={soundOn}
                aria-label="Ses efektleri"
                className={cn(
                  'flex h-11 w-11 items-center justify-center rounded-full bg-ocean-deep/80 transition-colors',
                  soundOn ? 'text-gold' : 'text-pirate-text hover:text-gold',
                )}
              >
                {soundOn ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
              </button>
            </div>

            <h1 className="mt-10 text-2xl font-extrabold text-pirate-text sm:text-3xl lg:mt-6">{arc.name} Quizi</h1>

            {/* İlerleme: her soru bir parça, cevabın rengini alır */}
            <div className="mt-4 flex items-center gap-4">
              <div
                role="progressbar"
                aria-label="Quiz ilerlemesi"
                aria-valuemin={0}
                aria-valuemax={questions.length}
                aria-valuenow={answers.length}
                className="flex flex-1 gap-1.5"
              >
                {questions.map((q, i) => (
                  <span
                    key={q.question}
                    className={cn(
                      'h-2 flex-1 rounded-full transition-colors duration-300',
                      results[i] === true && 'bg-haki',
                      results[i] === false && 'bg-luffy',
                      results[i] === undefined && (i === currentQ ? 'bg-gold' : 'bg-pirate-text/20'),
                    )}
                  />
                ))}
              </div>
              <span className="stat-number text-sm font-semibold text-pirate-text">
                {currentQ + 1} / {questions.length}
              </span>
            </div>

            <div key={currentQ} className="animate-fade-in-up flex flex-1 flex-col">
              <h2
                ref={questionRef}
                tabIndex={-1}
                className="mt-6 scroll-mt-28 text-2xl font-extrabold text-pirate-text focus-visible:!outline-none sm:text-3xl lg:mt-9 lg:min-h-[5.5rem] lg:text-4xl"
              >
                {question.question}
              </h2>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2 sm:gap-3">
                {question.options.map((option, i) => {
                  const right = answered && i === question.correctIndex
                  const wrong = answered && i === selected && !right
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleSelect(i)}
                      disabled={answered}
                      className={cn(
                        'flex min-h-[3.75rem] items-center gap-4 rounded-2xl border-2 px-4 py-3 text-left transition-[background-color,border-color,transform,opacity] duration-200 active:scale-[0.98] sm:min-h-[5.5rem] sm:px-5',
                        !answered && 'border-pirate-text/15 bg-ocean-elevated hover:border-gold hover:bg-ocean-mid',
                        right && 'border-haki bg-haki/20',
                        wrong && 'border-luffy bg-luffy/20',
                        answered && !right && !wrong && 'border-transparent bg-ocean-elevated opacity-50',
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-base font-extrabold',
                          right ? 'bg-haki text-ocean-deep' : wrong ? 'bg-luffy text-ocean-deep' : 'bg-pirate-text/10 text-pirate-text',
                        )}
                      >
                        {right ? <Check className="h-5 w-5" /> : wrong ? <X className="h-5 w-5" /> : LETTERS[i]}
                      </span>
                      <span className="text-base font-semibold text-pirate-text sm:text-lg">{option}</span>
                    </button>
                  )
                })}
              </div>

              {/* Yer baştan ayrılı: geri bildirim gelince şıklar oynamaz */}
              <div className="mt-5 flex min-h-[6.5rem] flex-col justify-between gap-4 sm:min-h-14 sm:flex-row sm:items-center lg:mt-auto lg:pt-6">
                <div aria-live="polite">
                  {answered ? (
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-pirate-text">
                      <span className={cn('text-xl font-extrabold', isCorrect ? 'text-haki' : 'text-luffy')}>
                        {isCorrect ? 'Doğru!' : 'Yanlış.'}
                      </span>
                      {!isCorrect && <span>Cevap: {question.options[question.correctIndex]}</span>}
                      {isCorrect && streak >= 2 && (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-gold">
                          <Flame className="h-4 w-4" />
                          {streak} doğru üst üste
                        </span>
                      )}
                    </p>
                  ) : (
                    <p className="hidden text-sm text-pirate-muted lg:block">
                      Klavyeden 1, 2, 3, 4 ile seçip Enter ile ilerleyebilirsin.
                    </p>
                  )}
                </div>
                {answered && (
                  <button ref={nextRef} type="button" onClick={handleNext} className="btn-gold min-h-12 scroll-mb-28 px-7 sm:min-w-[11rem]">
                    {isLast ? 'Sonucu Gör' : 'Sonraki Soru'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
