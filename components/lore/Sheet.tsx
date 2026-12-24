'use client'

import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

/** Ayrıntı penceresi: yerel `<dialog>` (odak tuzağı ve Esc tarayıcıdan).
 *  Açıkken gövde kilitlenir, Lenis de bu kilidi görüp durur. */
export default function Sheet({
  label,
  onClose,
  children,
}: {
  label: string
  onClose: () => void
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
      dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      data-lenis-prevent
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        const target = e.target as HTMLElement
        if (target === e.currentTarget || target.closest('a')) onClose()
      }}
      className="m-auto max-h-[90dvh] w-[min(48rem,calc(100vw-1.5rem))] overflow-y-auto overscroll-contain rounded-2xl bg-ocean-surface p-0 text-pirate-text backdrop:bg-black/70"
    >
      <div className="relative">
        <div className="pointer-events-none sticky top-0 z-20 flex h-0 justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="pointer-events-auto mr-3 mt-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ocean-surface text-pirate-muted transition-colors duration-150 hover:bg-ocean-elevated hover:text-pirate-text"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
