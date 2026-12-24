'use client'

import Image from 'next/image'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, RefreshCw, X } from 'lucide-react'
import Link from '@/components/ui/Link'
import { EASE } from '@/lib/variants'

export type HomeQuestion = {
  arcSlug: string
  arcName: string
  image: string
  question: string
  options: string[]
  correctIndex: number
}

/* Gerçek quiz havuzundan sorular: tanıtım değil, doğrudan oynanır. */
export default function HomeQuiz({ questions }: { questions: HomeQuestion[] }) {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const q = questions[index]
  const correct = picked === q.correctIndex

  const nextQuestion = () => {
    setPicked(null)
    setIndex((i) => (i + 1) % questions.length)
  }

  return (
    <div className="scene-dark relative grid h-full overflow-hidden rounded-3xl bg-ocean-surface md:grid-cols-[0.7fr_1fr]">
      <div className="relative h-44 overflow-hidden md:h-auto md:[clip-path:polygon(0_0,100%_0,84%_100%,0_100%)]">
        <AnimatePresence initial={false}>
          <motion.div
            key={q.image}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <Image src={q.image} alt="" fill sizes="(min-width: 768px) 32vw, 100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-surface to-transparent md:hidden" />
      </div>

      <div className="flex flex-col justify-center p-5 sm:p-8 md:min-h-[28rem]">
        <p className="text-sm text-pirate-muted">{q.arcName} Arc</p>
        <h3 className="mt-2 text-2xl font-extrabold text-pirate-text sm:text-3xl">{q.question}</h3>
        <div className="mt-6 grid gap-2.5">
          {q.options.map((opt, i) => {
            const isRight = picked !== null && i === q.correctIndex
            const isWrong = picked === i && !correct
            return (
              <button
                key={opt}
                type="button"
                disabled={picked !== null}
                onClick={() => setPicked(i)}
                className={`flex min-h-12 items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-base font-semibold transition-colors ${
                  isRight
                    ? 'border-haki bg-haki/15 text-pirate-text'
                    : isWrong
                      ? 'border-luffy bg-luffy/15 text-pirate-text'
                      : 'border-ink/10 bg-ink/[0.04] text-pirate-text enabled:hover:border-gold/50 enabled:hover:bg-gold/10 disabled:opacity-50'
                }`}
              >
                {opt}
                {isRight && <Check className="h-5 w-5 flex-shrink-0 text-haki" />}
                {isWrong && <X className="h-5 w-5 flex-shrink-0 text-luffy" />}
              </button>
            )
          })}
        </div>
        <div className="mt-5 flex min-h-11 flex-wrap items-center gap-x-5 gap-y-2" aria-live="polite">
          {picked !== null && (
            <p className={`text-base font-bold ${correct ? 'text-haki' : 'text-luffy'}`}>{correct ? 'Doğru bildin.' : 'Bu sefer olmadı.'}</p>
          )}
          <button type="button" onClick={nextQuestion} className="inline-flex items-center gap-2 py-2 text-base font-bold text-gold">
            <RefreshCw className="h-4 w-4" />
            Başka soru
          </button>
          <Link href={`/quiz/${q.arcSlug}`} className="group inline-flex items-center gap-2 py-2 text-base font-bold text-pirate-text">
            Tüm quiz
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  )
}
