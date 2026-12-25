'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import Emblem, { emblemFor, type EmblemName } from '@/components/brand/Emblem'
import { useRouter } from '@/hooks/useRouter'
import { registerCurtain } from '@/lib/curtain'
import {
  CURTAIN_NAVIGATE_EVENT,
  EASE_CURTAIN,
  EASE_REVEAL,
  getRouteLabel,
  isEpisodePath,
  type RouteLabel,
} from '@/lib/motion'

/* ═══ Rota perdesi — sayfa geçişi ═════════════════════════════════════════
   Gezinme başlayınca tek katman kavisli üst kenarla aşağıdan yükselip
   ekranı kapatır; ortada hedefin çizimi kendini çizer, altında adı yazar.
   Ekran kapandığında asıl gezinme yapılır, yeni rota commit olunca katman
   yukarı çıkıp yeni sayfayı açar.

   Nasıl: App Router'da çıkış animasyonu yok — `Link` tıklandığı anda eski
   ağaç atılır. Perdenin önce KAPANABİLMESİ için gezinme `lib/curtain.ts`
   üzerinden yakalanır: `components/ui/Link` ve `hooks/useRouter` önce
   perdeye sorar; linkler, komut paleti, kartlar hep o ikisinden geçer.
   Linklerin kendi onClick mantığı (ör. spoiler kilidi `preventDefault` edip
   gezinmeyi hiç başlatmaz) olduğu gibi çalışır, çünkü araya tıklamada değil
   gezinmede giriyoruz.

   Perde OYNAMAZ (gezinme doğrudan yapılır):
   - `prefers-reduced-motion`
   - bölümden bölüme (izleme akışını bölmesin)
   - aynı rota (yalnız query/hash değişiyorsa), dış URL, `replace` */

type Phase = 'idle' | 'covering' | 'covered' | 'revealing'

/** Prefetch hatası gezinmeyi asla engellemesin (dev'de no-op, bot'ta atlanır) */
function originalPrefetch(router: { prefetch: (href: string) => void }, href: string) {
  try { router.prefetch(href) } catch { /* yok say */ }
}

const COVER_MS = 460
const SAFETY_MS = 9000

export default function RouteCurtain() {
  const router = useRouter()
  const pathname = usePathname()
  const [phase, setPhase] = useState<Phase>('idle')
  const [label, setLabel] = useState<RouteLabel>({ eyebrow: '', title: '' })
  const [emblem, setEmblem] = useState<EmblemName>('ship')
  const phaseRef = useRef<Phase>('idle')
  const targetRef = useRef<string | null>(null)
  const pushTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const safetyTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const scrollTopRef = useRef(true)

  const set = useCallback((p: Phase) => {
    phaseRef.current = p
    setPhase(p)
  }, [])

  const reveal = useCallback(() => {
    if (safetyTimer.current) clearTimeout(safetyTimer.current)
    if (phaseRef.current === 'idle') return
    set('revealing')
  }, [set])

  const cover = useCallback((url: URL, navigate: () => void) => {
    targetRef.current = url.pathname
    setLabel(getRouteLabel(url.pathname))
    setEmblem(emblemFor(url.pathname))
    originalPrefetch(router, url.pathname + url.search)
    set('covering')

    pushTimer.current = setTimeout(() => {
      set('covered')
      navigate()
    }, COVER_MS)
    safetyTimer.current = setTimeout(reveal, SAFETY_MS)
  }, [reveal, router, set])

  // Gezinmeleri yakala — linkler ve `hooks/useRouter` buradan geçer
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches) return

    const unregister = registerCurtain((href, navigate, options) => {
      let next: URL
      try { next = new URL(href, window.location.href) } catch { return false }
      const here = window.location.pathname
      const skip =
        phaseRef.current !== 'idle' ||
        next.origin !== window.location.origin ||
        next.pathname === here ||
        (isEpisodePath(next.pathname) && isEpisodePath(here))
      if (skip) return false
      scrollTopRef.current = options?.scroll !== false
      cover(next, navigate)
      return true
    })
    document.documentElement.setAttribute('data-curtain', '')

    return () => {
      unregister()
      document.documentElement.removeAttribute('data-curtain')
    }
  }, [cover])

  // Perde kapanırken geri/ileri tuşu → bekleyen gezinmeyi iptal et, aç.
  // Yoksa tarayıcı geri gider ama ardından eski hedefe yine push edilirdi.
  useEffect(() => {
    const onPop = () => {
      if (phaseRef.current !== 'covering') return
      if (pushTimer.current) clearTimeout(pushTimer.current)
      set('covered')
      reveal()
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [reveal, set])

  // Programatik tetikleme (event) — router'a erişimi olmayan yerler için
  useEffect(() => {
    const onProgrammatic = (e: Event) => {
      const href = (e as CustomEvent<string>).detail
      if (typeof href === 'string') router.push(href)
    }
    window.addEventListener(CURTAIN_NAVIGATE_EVENT, onProgrammatic)
    return () => window.removeEventListener(CURTAIN_NAVIGATE_EVENT, onProgrammatic)
  }, [router])

  // Yeni rota commit oldu → perdeyi aç. Bir kare bekle ki yeni sayfa boyansın.
  useEffect(() => {
    if (phaseRef.current !== 'covered' && phaseRef.current !== 'covering') return
    let raf2 = 0
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        // Perde henüz tam kapanmadan rota geldiyse (hızlı prefetch) kapanmayı bekle
        if (phaseRef.current === 'covering') return
        // Perde kapalıyken en üste al — açılınca yeni sayfa baştan görünsün
        if (scrollTopRef.current && !window.location.hash) window.scrollTo(0, 0)
        reveal()
      })
    })
    return () => { cancelAnimationFrame(raf1); cancelAnimationFrame(raf2) }
  }, [pathname, reveal])

  useEffect(() => () => {
    if (pushTimer.current) clearTimeout(pushTimer.current)
    if (safetyTimer.current) clearTimeout(safetyTimer.current)
  }, [])

  const onRevealDone = () => {
    if (phaseRef.current !== 'revealing') return
    set('idle')
    targetRef.current = null
  }

  const visible = phase !== 'idle'
  const out = phase === 'revealing'

  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed inset-0 z-[300]" aria-hidden key="curtain">
          <motion.div
            className="absolute inset-x-0 -bottom-[10vh] -top-[10vh] bg-[rgb(var(--wave-2))]"
            style={{
              borderTopLeftRadius: out ? 0 : '50% 10vh',
              borderTopRightRadius: out ? 0 : '50% 10vh',
              borderBottomLeftRadius: out ? '50% 10vh' : 0,
              borderBottomRightRadius: out ? '50% 10vh' : 0,
            }}
            initial={{ y: '100%' }}
            animate={out ? { y: '-100%' } : { y: '0%' }}
            transition={{ duration: out ? 0.6 : 0.45, ease: EASE_CURTAIN }}
            onAnimationComplete={onRevealDone}
          />
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6 text-center text-4xl font-bold tracking-[-0.03em] text-pirate-text sm:text-6xl"
            initial={{ opacity: 0, y: 24 }}
            animate={out ? { opacity: 0, y: -60 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_REVEAL, delay: out ? 0 : 0.15 }}
          >
            <Emblem name={emblem} className="curtain-art h-28 w-28 sm:h-36 sm:w-36" />
            {label.title}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
