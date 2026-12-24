'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { INTRO_STORAGE_KEY } from '@/lib/theme-config'
import { EASE_CURTAIN, markIntroDone } from '@/lib/motion'

/* ═══ Açılış sekansı ═════════════════════════════════════════════════════
   Oturumun ilk sayfasında bir kez, ~2 sn: pusula çizilir, iğnesi oturur,
   altın rota bir kez geçer, ad yükselir, perde dalga kenarıyla kalkar.

   İKİ MOTOR, bilerek: çizim CSS keyframe'leri (`.op-i-*`, ilk boyamada
   başlar, hydration'ı beklemez); çıkış Framer (`load` + asgari süre).

   Görünürlük CSS'te: `html[data-intro] .op-preloader`. Attribute'u ilk
   boyamadan önce `INTRO_INIT_SCRIPT` yazar (lib/theme-config.ts); bu yüzden
   bileşen SSR'da render edilir ve `dynamic(ssr:false)` ile YÜKLENMEZ. */

const NAME = 'ONE PIECE'.split('')

/** Perde en erken bu anda kalkar (navigasyon başından, ms) — CSS sekansı
 *  ~1.45 sn'de oturur. Sayfa yavaşsa son kare `load`'a kadar bekler, üst
 *  sınırla yine kalkar. */
const EXIT_AT_MS = 1450
const MAX_WAIT_MS = 3200

/** Rota — 1440×240 bant, merkez (720,120) pusulanın altında kalır. */
const ROUTE = 'M-40 168 C 120 176, 220 92, 360 104 S 560 176, 720 120 S 920 60, 1080 92 S 1300 168, 1480 112'

type Phase = 'intro' | 'leaving' | 'gone'

/** Perdenin dalga kenarı. Katmanın altına taşar; durağanken ekran dışında. */
function WaveEdge({ className, leaving }: { className: string; leaving: boolean }) {
  // Ölçek saran div'de: Framer kök <svg>'ye transform yazınca orijini
  // fill-box'tan hesaplıyor, dalga katmandan kopup arada şerit açılıyordu.
  return (
    <motion.div
      className="absolute inset-x-0 top-[calc(100%-16vh)] h-[16vh]"
      initial={{ scaleY: 0.35 }}
      animate={leaving ? { scaleY: 1 } : { scaleY: 0.35 }}
      transition={{ duration: 0.85, ease: EASE_CURTAIN }}
      style={{ originY: 0 }}
    >
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className={`-mt-px block h-[calc(100%+1px)] w-full ${className}`}
      >
        <path d="M0 0 H1440 V52 C1300 104 1160 128 1010 98 C860 68 770 20 610 40 C440 62 320 134 160 124 C96 120 44 104 0 86 Z" />
      </svg>
    </motion.div>
  )
}

export default function Preloader() {
  const [phase, setPhase] = useState<Phase>('intro')
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const html = document.documentElement
    if (!html.hasAttribute('data-intro')) {
      setPhase('gone')
      return
    }
    // JS sürüyor → CSS failsafe'i devre dışı bırak. Kaydırma kilidi de
    // JS'te: CSS'te olsaydı JS patladığında failsafe preloader'ı gizlese
    // bile sayfa kilitli kalırdı.
    rootRef.current?.classList.add('is-live')
    document.body.style.overflow = 'hidden'

    let loaded = document.readyState === 'complete'
    const onLoad = () => { loaded = true }
    window.addEventListener('load', onLoad)

    // performance.now() navigasyon başından sayar — CSS sekansıyla aynı saat.
    let timer = 0
    const check = () => {
      const now = performance.now()
      if (now >= EXIT_AT_MS && (loaded || now >= MAX_WAIT_MS)) {
        setPhase('leaving')
        return
      }
      timer = window.setTimeout(check, now < EXIT_AT_MS ? EXIT_AT_MS - now : 80)
    }
    check()

    return () => {
      clearTimeout(timer)
      window.removeEventListener('load', onLoad)
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (phase !== 'leaving') return
    // Güneş perde kalkarken doğsun (`globals.css` → `.dawn-sun`)
    document.documentElement.setAttribute('data-intro', 'out')
    const t = setTimeout(markIntroDone, 360)
    return () => clearTimeout(t)
  }, [phase])

  const finish = () => {
    try { sessionStorage.setItem(INTRO_STORAGE_KEY, '1') } catch { /* gizli sekme */ }
    document.documentElement.removeAttribute('data-intro')
    document.body.style.overflow = ''
    markIntroDone()
    setPhase('gone')
  }

  if (phase === 'gone') return null
  const leaving = phase === 'leaving'

  return (
    <div ref={rootRef} className="op-preloader fixed inset-0 z-[400] overflow-hidden" aria-hidden="true">
      {/* Perde ekranın 16vh altına taşar: dalga kenarı yalnız kalkarken görünür */}
      <motion.div
        className="absolute inset-x-0 top-0 -bottom-[16vh]"
        initial={{ y: 0 }}
        animate={leaving ? { y: '-100%' } : { y: 0 }}
        transition={{ duration: 0.85, ease: EASE_CURTAIN }}
        onAnimationComplete={() => { if (leaving) finish() }}
      >
        <div className="absolute inset-x-0 top-0 bottom-[16vh] overflow-hidden bg-ocean-deep">
          <motion.div
            className="relative flex h-dvh flex-col items-center justify-center px-6"
            initial={false}
            animate={leaving ? { y: -48, opacity: 0 } : { y: 0, opacity: 1 }}
            transition={{ duration: 0.55, ease: EASE_CURTAIN }}
          >
            <div className="relative flex w-full justify-center">
              {/* Grand Line rotası — pusulanın merkezinden geçen yatay bant.
                  `slice`: mobilde bant kırpılır, çizgi kalınlığı bozulmaz. */}
              <svg
                viewBox="0 0 1440 240"
                preserveAspectRatio="xMidYMid slice"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[160px] w-screen sm:h-[240px] -translate-x-1/2 -translate-y-1/2"
                fill="none"
              >
                {/* Altın halat */}
                <path
                  className="op-i-route"
                  d={ROUTE}
                  pathLength={1}
                  stroke="rgb(var(--gold))"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                />

              </svg>

              {/* Pusula — halka çizilir, iğne döner ve Grand Line'a (doğuya) oturur */}
              <div className="relative">
                <div className="op-i-fade absolute inset-[6%] rounded-full bg-ocean-deep" />
                <svg viewBox="0 0 72 72" className="relative h-20 w-20 sm:h-28 sm:w-28" fill="none">
                  <circle
                    className="op-i-ring"
                    cx="36" cy="36" r="32"
                    pathLength={1}
                    transform="rotate(-90 36 36)"
                    stroke="rgb(var(--gold))" strokeWidth="2.5"
                  />
                  <g className="op-i-needle">
                    <path d="M36 9 L42 36 L36 63 L30 36 Z" fill="rgb(var(--gold))" />
                    <path d="M9 36 L36 31 L63 36 L36 41 Z" fill="rgb(var(--sea-light) / 0.9)" />
                    <circle cx="36" cy="36" r="5.5" fill="rgb(var(--ocean-deep))" stroke="rgb(var(--gold))" strokeWidth="2.5" />
                  </g>
                </svg>
              </div>
            </div>

            {/* Lockup — harfler maskeden yükselir, HUB yandan kayar */}
            <div className="mt-9 flex items-baseline gap-3 sm:mt-11">
              <span className="flex overflow-hidden pb-[0.08em] text-3xl font-bold tracking-[0.08em] text-pirate-text sm:text-5xl">
                {NAME.map((ch, i) => (
                  <span
                    key={i}
                    className="op-i-rise inline-block"
                    style={{ animationDelay: `${620 + i * 35}ms` }}
                  >
                    {ch === ' ' ? ' ' : ch}
                  </span>
                ))}
              </span>
              <span className="op-i-slide text-3xl font-medium tracking-[0.08em] text-pirate-muted sm:text-5xl">
                HUB
              </span>
            </div>

          </motion.div>
        </div>
        <WaveEdge className="fill-ocean-deep" leaving={leaving} />
      </motion.div>
    </div>
  )
}
