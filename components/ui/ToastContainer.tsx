'use client'

import { useEffect, useState } from 'react'
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react'

type ToastKind = 'info' | 'success' | 'error'

type ToastItem = {
  id: number
  kind: ToastKind
  title: string
  message?: string
  duration: number
}

type ShowToastDetail = {
  kind?: ToastKind
  title: string
  message?: string
  duration?: number
}

const DEFAULT_DURATION = 4200
let nextId = 1

const ICONS: Record<ToastKind, typeof Info> = {
  info: Info,
  success: CheckCircle2,
  error: AlertTriangle,
}

const ICON_COLORS: Record<ToastKind, string> = {
  info: 'text-pirate-muted',
  success: 'text-gold',
  error: 'text-luffy',
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const [exiting, setExiting] = useState<number[]>([])

  useEffect(() => {
    const onShow = (e: Event) => {
      const detail = (e as CustomEvent<ShowToastDetail>).detail
      if (!detail?.title) return
      const id = nextId++
      const toast: ToastItem = {
        id,
        kind: detail.kind ?? 'info',
        title: detail.title,
        message: detail.message,
        duration: detail.duration ?? DEFAULT_DURATION,
      }
      setToasts((prev) => [...prev, toast])
      window.setTimeout(() => dismiss(id), toast.duration)
    }
    window.addEventListener('show-toast', onShow)
    return () => window.removeEventListener('show-toast', onShow)
  }, [])

  const dismiss = (id: number) => {
    setExiting((prev) => [...prev, id])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
      setExiting((prev) => prev.filter((x) => x !== id))
    }, 250)
  }

  if (toasts.length === 0) return null

  return (
    <div className="toast-stack" role="region" aria-label="Bildirimler">
      {toasts.map((t) => {
        const Icon = ICONS[t.kind]
        const isExiting = exiting.includes(t.id)
        return (
          <div
            key={t.id}
            className={`toast-item toast-${t.kind} ${isExiting ? 'toast-exit' : ''}`}
            role="status"
            style={{ '--life': `${t.duration}ms` } as React.CSSProperties}
          >
            <div className="pop mt-0.5 flex-shrink-0">
              <Icon className={`h-5 w-5 ${ICON_COLORS[t.kind]}`} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-pirate-text">{t.title}</p>
              {t.message && (
                <p className="mt-0.5 text-sm text-pirate-muted">
                  {t.message}
                </p>
              )}
            </div>
            <button
              onClick={() => dismiss(t.id)}
              className="ico flex-shrink-0 -my-1.5 -mr-2 flex h-10 w-10 items-center justify-center rounded-full text-pirate-muted transition-colors hover:bg-ocean-surface/60 hover:text-pirate-text"
              aria-label="Kapat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
