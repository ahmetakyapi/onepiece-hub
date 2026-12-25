'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { modalBackdrop, modalPanel } from '@/lib/variants'
import { PLAYER_SHORTCUTS } from '@/lib/player-config'

type Props = {
  onClose: () => void
}

export default function ShortcutsDialog({ onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  return (
    <>
      <motion.div
        variants={modalBackdrop}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
        className="fixed inset-0 z-[300] bg-black/70"
      />
      <div className="pointer-events-none fixed inset-0 z-[301] flex items-center justify-center p-4">
        <motion.div
          variants={modalPanel}
          initial="hidden"
          animate="visible"
          exit="exit"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shortcuts-title"
          className="pointer-events-auto w-full max-w-md rounded-3xl bg-ocean-surface p-6 shadow-float"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 id="shortcuts-title" className="text-xl font-bold text-pirate-text">Klavye Kısayolları</h2>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Kısayol yardımını kapat"
              className="ico -mr-2 flex h-11 w-11 items-center justify-center rounded-full text-pirate-muted transition-colors hover:text-pirate-text"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <ul className="cascade">
            {PLAYER_SHORTCUTS.map((shortcut) => (
              <li
                key={shortcut.label}
                className="flex items-center justify-between gap-4 border-t border-ink/10 py-2.5"
              >
                <span className="text-base text-pirate-text">{shortcut.label}</span>
                <span className="flex flex-shrink-0 items-center gap-1">
                  {shortcut.keys.map((key) => (
                    <kbd
                      key={key}
                      className="min-w-[1.75rem] rounded-md bg-ink/10 px-1.5 py-0.5 text-center text-xs font-semibold text-pirate-text"
                    >
                      {key}
                    </kbd>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </>
  )
}
