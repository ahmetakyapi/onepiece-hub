'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, X } from 'lucide-react'
import { ARCS } from '@/lib/constants/arcs'
import { SAGAS } from '@/lib/constants/sagas'
import { modalBackdrop, modalPanel, EASE } from '@/lib/variants'
import { useSpoilerGate } from '@/hooks/useSpoilerGate'

const ARC_ORDER = ARCS.map((a) => a.slug)

export default function SpoilerGateWidget() {
  const { enabled, currentArcSlug, mounted, active, hiddenCount, setEnabled, setCurrentArc } = useSpoilerGate()
  const [open, setOpen] = useState(false)

  /* Düğmesi header'da (telefonda menüde): içeriğin üstünde yüzen bir hap yok */
  useEffect(() => {
    const show = () => setOpen(true)
    window.addEventListener('open-spoiler-gate', show)
    return () => window.removeEventListener('open-spoiler-gate', show)
  }, [])

  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open])

  if (!mounted) return null

  const currentArc = currentArcSlug ? ARCS.find(a => a.slug === currentArcSlug) : null

  // Group arcs by saga for the picker
  const groupedArcs = SAGAS.map(saga => ({
    saga,
    arcs: saga.arcs
      .map(slug => ARCS.find(a => a.slug === slug))
      .filter((a): a is NonNullable<typeof a> => Boolean(a)),
  }))

  return (
    <>
      {/* Modal */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              variants={modalBackdrop}
              initial="hidden"
              animate="visible"
              exit="hidden"
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-black/75"
            />
            <div className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto p-4">
              <motion.div
                variants={modalPanel}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="pointer-events-auto my-auto flex max-h-[85dvh] w-full max-w-lg flex-col overflow-hidden rounded-3xl bg-ocean-surface shadow-float"
                role="dialog"
                aria-modal="true"
                aria-labelledby="spoiler-gate-title"
              >
              <div className="flex shrink-0 items-start justify-between gap-4 px-6 pt-6 short:pt-3">
                <div>
                  <h2 id="spoiler-gate-title" className="text-xl font-bold text-pirate-text">Spoiler Kalkanı</h2>
                  <p className="mt-1 text-base text-pirate-muted short:hidden">Son izlediğin arc&apos;ı seç, sonrası gizlensin.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="ico -mr-2 -mt-1.5 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-pirate-muted transition-colors hover:text-pirate-text"
                  aria-label="Kapat"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Toggle */}
              <div className="flex shrink-0 items-center justify-between gap-4 px-6 py-5 short:py-2">
                <div className="min-w-0">
                  <p id="spoiler-gate-switch-label" className="text-base font-semibold text-pirate-text">
                    Korumayı Aç
                  </p>
                  {/* Durum her zaman açıkça yazılır. Eskiden açıkken arc seçilmemişse
                      hiçbir şey olmuyor ama sebebi hiçbir yerde söylenmiyordu. */}
                  <p className="mt-0.5 text-sm text-pirate-muted" aria-live="polite">
                    {active
                      ? hiddenCount > 0
                        ? `Bu arc’tan sonraki ${hiddenCount} arc gizleniyor`
                        : 'Son arc’tasın, gizlenecek arc kalmadı'
                      : enabled
                        ? 'Aşağıdan son izlediğin arc’ı seç'
                        : 'Duraklatıldı, hiçbir kart gizlenmiyor'}
                  </p>
                </div>
                <button
                  onClick={() => setEnabled(!enabled)}
                  className={`relative h-7 w-12 flex-shrink-0 rounded-full transition-colors ${
                    enabled ? 'bg-sun' : 'bg-ink/20'
                  }`}
                  role="switch"
                  aria-checked={enabled}
                  aria-labelledby="spoiler-gate-switch-label"
                >
                  {/* Topuz iki temada da beyaz; ray `ink/20` ya da `luffy`,
                      ikisinin üstünde de görünür. */}
                  <motion.span
                    animate={{ x: enabled ? 22 : 2 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="absolute left-0 top-1 h-5 w-5 rounded-full bg-white shadow"
                  />
                </button>
              </div>

              {/* Arc picker (only when enabled) */}
              {/* Seçici her zaman kullanılabilir: bir arc seçmek korumayı zaten açar.
                  Eskiden kapalıyken %40 opaklıkta ama TAM YÜKSEKLİKTE duruyordu;
                  kısa ekranlarda footer'ı panelden dışarı itip kapatma butonunu
                  tıklanamaz yapan ölü blok buydu. */}
              <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
                <div className="cascade min-h-[5rem] flex-1 overflow-y-auto scrollbar-thin space-y-5 border-t border-ink/10 px-6 py-5 short:pt-3 short:pb-3">
                  {groupedArcs.map(({ saga, arcs }) => (
                    <div key={saga.slug}>
                      <p className="mb-1 text-sm text-pirate-muted">
                        {saga.name}
                      </p>
                      <div className="-mx-3 flex flex-wrap">
                        {arcs.map(arc => {
                          const isCurrent = arc.slug === currentArcSlug
                          const locked = active && ARC_ORDER.indexOf(arc.slug) > ARC_ORDER.indexOf(currentArcSlug ?? '')
                          return (
                            <button
                              key={arc.slug}
                              onClick={() => setCurrentArc(isCurrent ? null : arc.slug)}
                              aria-pressed={isCurrent}
                              className={`press inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-base font-medium ${isCurrent ? 'bg-pirate-text text-ocean-deep' : locked ? 'text-pirate-muted hover:bg-ink/[0.07]' : 'text-pirate-text hover:bg-ink/[0.07]'}`}
                            >
                              {arc.name}
                              {locked && <Lock aria-label="Gizli" className="pop h-3.5 w-3.5" />}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 items-center justify-end gap-2 border-t border-ink/10 px-6 py-4 short:py-2.5">
                {currentArc && <button type="button" onClick={() => setCurrentArc(null)} className="min-h-11 px-4 text-sm font-semibold text-pirate-muted hover:text-pirate-text">Sıfırla</button>}
                <button type="button" onClick={() => setOpen(false)} className="btn-ghost">Kapat</button>
              </div>
            </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
