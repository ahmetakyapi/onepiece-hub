'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useEffect } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { Compass, Play } from 'lucide-react'
import Link from '@/components/ui/Link'
import { EASE_REVEAL } from '@/lib/motion'
import { useIntroReady } from '@/hooks/useIntroReady'
import { useLastWatched } from '@/hooks/useLastWatched'
import { useMotionGate } from '@/hooks/useMotionGate'

const Embers = dynamic(() => import('@/components/home/Embers'), { ssr: false })

type Props = {
  firstEpisodeHref: string
  stats: readonly { value: string | number; label: string }[]
}

const rise = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_REVEAL, delay: 0.15 + i * 0.1 },
  }),
}

const line = {
  hidden: { y: '110%', rotate: 4 },
  visible: (i: number) => ({
    y: '0%',
    rotate: 0,
    transition: { duration: 1.1, ease: EASE_REVEAL, delay: 0.1 + i * 0.11 },
  }),
}

/* Ana sayfa açılışı. Sahne iki temada da koyu (`scene-dark`). Görsel sağa
   kaydırılır ki Luffy metnin yanında kalsın; fareyle hafif derinlik,
   kaydırmayla yavaş uzaklaşma (yalnız md+). */
export default function HomeHero({ firstEpisodeHref, stats }: Props) {
  const ready = useIntroReady()
  const gate = useMotionGate()
  const { lastWatched } = useLastWatched()

  const { scrollY } = useScroll()
  const drift = useTransform(scrollY, [0, 900], [0, 130])
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })

  useEffect(() => {
    if (!gate) return
    const onMove = (e: PointerEvent) => {
      if (window.scrollY > window.innerHeight) return
      mx.set((e.clientX / window.innerWidth - 0.5) * -26)
      my.set((e.clientY / window.innerHeight - 0.5) * -16)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [gate, mx, my])

  const state = ready ? 'visible' : 'hidden'

  return (
    <section className="hero-cut scene-dark relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ocean-deep md:justify-center">
      <motion.div aria-hidden className="absolute inset-0 -z-10" style={gate ? { y: drift } : undefined}>
        <motion.div
          className="absolute inset-x-0 -top-4 bottom-[40%] md:-inset-4 md:left-[13%]"
          style={gate ? { x: mx, y: my } : undefined}
          initial={{ scale: 1.14 }}
          animate={{ scale: ready ? 1.03 : 1.14 }}
          transition={{ duration: 2.4, ease: EASE_REVEAL }}
        >
          <Image
            src="/hero.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[52%_30%] md:object-[50%_38%]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep from-[42%] via-ocean-deep/60 via-[56%] to-transparent to-[78%] md:bg-gradient-to-r md:from-ocean-deep md:from-[18%] md:via-ocean-deep/65 md:via-[42%] md:to-transparent md:to-[66%]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ocean-deep/90 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ocean-deep/80 to-transparent" />
        <Embers />
      </motion.div>

      <div className="mx-auto w-full max-w-7xl px-5 pb-28 pt-72 sm:px-6 md:pb-28 md:pt-36">
        <h1 className="max-w-[13ch] text-[clamp(2.9rem,7.6vw,6.75rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-pirate-text">
          <span className="sr-only">One Piece&apos;i filler&apos;sız yaşa</span>
          {["One Piece'i", "Filler'sız", 'Yaşa'].map((text, i) => (
            <span key={text} aria-hidden className="block overflow-hidden pb-[0.13em] -mb-[0.13em]">
              <motion.span
                className={`block origin-bottom-left ${i === 1 ? 'text-gold' : ''}`}
                variants={line}
                custom={i}
                initial="hidden"
                animate={state}
              >
                {text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          variants={rise}
          custom={3}
          initial="hidden"
          animate={state}
          className="mt-6 max-w-md text-base text-pirate-text/85 sm:text-lg sm:leading-relaxed"
        >
          Türkçe altyazılı One Pace bölümleri, karakter ansiklopedisi ve izleme takibi tek yerde. Dolgu yok, tekrar yok, sadece hikâye.
        </motion.p>

        <motion.div variants={rise} custom={4} initial="hidden" animate={state} className="mt-7 flex flex-wrap gap-3">
          {lastWatched ? (
            <Link href={`/arcs/${lastWatched.arcSlug}/${lastWatched.episodeSlug}`} className="btn-gold w-full !px-7 !py-4 !text-base sm:w-auto">
              <Play className="h-5 w-5 fill-current" />
              {lastWatched.arcName}, Bölüm {lastWatched.episodeNumber}
            </Link>
          ) : (
            <Link href={firstEpisodeHref} className="btn-gold w-full !px-7 !py-4 !text-base sm:w-auto">
              <Play className="h-5 w-5 fill-current" />
              İzlemeye Başla
            </Link>
          )}
          <Link href="/arcs" className="btn-ghost !hidden !border-white/20 !bg-black/30 !px-6 sm:!inline-flex !py-4 !text-base">
            <Compass className="h-5 w-5" />
            Arc Seç
          </Link>
        </motion.div>

        <motion.dl
          variants={rise}
          custom={5}
          initial="hidden"
          animate={state}
          className="mt-8 grid max-w-xl grid-cols-4 gap-4 sm:mt-14 sm:gap-8"
        >
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-xs text-pirate-muted sm:text-sm">{s.label}</dt>
              <dd className="stat-number text-2xl font-extrabold leading-none text-pirate-text sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
