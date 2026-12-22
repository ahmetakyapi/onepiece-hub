'use client'

import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { ArrowRight, Compass, Film, EyeOff, Eye } from 'lucide-react'
import { memo, useRef, useCallback, useEffect, useState } from 'react'
import { fadeUp } from '@/lib/variants'
import { getArcImage } from '@/lib/constants/images'
import { getSagaName } from '@/lib/constants/sagas'
import { useViewTransition } from '@/hooks/useViewTransition'
import { useSpoilerGate } from '@/hooks/useSpoilerGate'
import type { Arc } from '@/types'

function ArcCard({ arc }: { arc: Arc }) {
  const img = getArcImage(arc.slug)
  const ref = useRef<HTMLDivElement>(null)
  const navigate = useViewTransition()

  const { isSpoiler } = useSpoilerGate()
  const [revealed, setRevealed] = useState(false)
  const blocked = isSpoiler(arc.slug) && !revealed

  // Respect prefers-reduced-motion
  const [reducedMotion, setReducedMotion] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // 3D tilt — subtle and premium
  const rx = useSpring(useMotionValue(0), { stiffness: 250, damping: 25 })
  const ry = useSpring(useMotionValue(0), { stiffness: 250, damping: 25 })
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const onMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current || reducedMotion) return
    const r = ref.current.getBoundingClientRect()
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 5)
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 5)
    mouseX.set((e.clientX - r.left) / r.width)
    mouseY.set((e.clientY - r.top) / r.height)
  }, [rx, ry, mouseX, mouseY, reducedMotion])

  const onLeave = useCallback(() => {
    rx.set(0)
    ry.set(0)
    mouseX.set(0.5)
    mouseY.set(0.5)
  }, [rx, ry, mouseX, mouseY])

  const shineX = useTransform(mouseX, [0, 1], ['0%', '100%'])
  const shineY = useTransform(mouseY, [0, 1], ['0%', '100%'])
  /* Parlama degradesi token'lardan — light temada da doğru vurgu */
  const shine = useMotionTemplate`radial-gradient(400px circle at ${shineX} ${shineY}, rgb(var(--gold) / 0.18), rgb(var(--sea) / 0.10), transparent 70%)`

  return (
    <motion.div variants={fadeUp} style={{ perspective: '900px' }}>
      <motion.div
        ref={ref}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <Link
          href={`/arcs/${arc.slug}`}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
            if (blocked) { e.preventDefault(); setRevealed(true); return }
            e.preventDefault()
            navigate(`/arcs/${arc.slug}`)
          }}
          className="bento-card group relative flex flex-col overflow-hidden"
          aria-label={blocked ? `Spoiler: ${getSagaName(arc.saga)} sagasından gizli arc. Göstermek için tıkla.` : undefined}
        >
          {/* Holographic shine overlay */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
            style={{ background: shine }}
          />

          {/* Cover */}
          <div
            className="relative h-52 w-full overflow-hidden bg-ocean-surface sm:h-60"
            style={{ viewTransitionName: `arc-image-${arc.slug}` }}
          >
            {img ? (
              <Image
                src={img}
                alt={blocked ? 'Spoiler gizli' : arc.name}
                fill
                className={`object-cover transition-all duration-700 ease-expo-out group-hover:scale-110 ${blocked ? 'blur-xl scale-110 saturate-50' : ''}`}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-grid-dot bg-grid">
                <Compass className="h-12 w-12 text-sea/40 animate-float" />
              </div>
            )}
            {/* Gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/30 to-transparent" />

            {/* Spoiler overlay */}
            {blocked && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-ocean-deep/60 backdrop-blur-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-luffy/40 bg-ocean-deep/70">
                  <EyeOff className="h-5 w-5 text-luffy" />
                </div>
                <p className="eyebrow-lg text-luffy">Spoiler</p>
                <p className="text-xs text-pirate-text/70">Göstermek için tıkla</p>
              </div>
            )}

            {/* Saga badge */}
            {arc.saga && !blocked && (
              <span className="absolute left-3 top-3 tag border-gold/25 bg-ocean-deep/75 text-gold backdrop-blur-md">
                {getSagaName(arc.saga)}
              </span>
            )}
            {/* Episode badge */}
            {!blocked && (
              <span className="eyebrow absolute right-3 top-3 flex items-center gap-1 rounded-full bg-ocean-deep/70 px-2.5 py-1 text-sea backdrop-blur-md border border-sea/10">
                <Film className="h-2.5 w-2.5" />
                {arc.episodeCount} Bölüm
              </span>
            )}
          </div>

          {/* Info */}
          <div className="relative z-20 p-4">
            <h3 className={`mb-1.5 text-base font-bold transition-colors duration-300 ${blocked ? 'text-pirate-muted/40 blur-[6px] select-none' : 'text-pirate-text group-hover:text-gold'}`}>
              {arc.name}
            </h3>
            <p className={`mb-3 line-clamp-2 text-[11px] leading-relaxed ${blocked ? 'text-pirate-muted/30 blur-[4px] select-none' : 'text-pirate-muted/70'}`}>
              {arc.summary}
            </p>

            {/* Footer — tags + arrow */}
            <div className="flex items-center justify-between">
              {arc.themes && arc.themes.length > 0 ? (
                <div className="flex gap-1.5">
                  {arc.themes.slice(0, 2).map((theme) => (
                    <span key={theme} className="tag">
                      {theme}
                    </span>
                  ))}
                </div>
              ) : (
                <div />
              )}
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-transparent transition-all duration-300 group-hover:bg-gold/[0.08]">
                <ArrowRight className="h-3.5 w-3.5 text-pirate-muted/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-gold/60" />
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  )
}

export default memo(ArcCard)
