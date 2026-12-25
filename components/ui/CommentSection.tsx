'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from '@/components/ui/Link'
import { AnimatePresence, motion } from 'framer-motion'
import { Loader2, Trash2 } from 'lucide-react'
import Emblem from '@/components/brand/Emblem'
import { useAuth } from '@/hooks/useAuth'
import { toast } from '@/lib/toast'
import { getTimeAgo } from '@/lib/utils'
import { EASE } from '@/lib/variants'

type Comment = {
  id: string
  userId: string
  username: string
  content: string
  createdAt: string
}

type Props = {
  targetType: string
  targetSlug: string
}

const MAX_LENGTH = 500
const PAGE_SIZE = 10

function Initial({ name }: { name: string }) {
  return (
    <span
      aria-hidden
      className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-ink/10 text-base font-semibold text-pirate-text"
    >
      {name.charAt(0).toLocaleUpperCase('tr-TR')}
    </span>
  )
}

export default function CommentSection({ targetType, targetSlug }: Props) {
  const { user } = useAuth()
  const [comments, setComments] = useState<Comment[]>([])
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [limit, setLimit] = useState(PAGE_SIZE)
  const [loginHref, setLoginHref] = useState('/login')

  const fetchComments = useCallback(() => {
    fetch(`/api/comments?targetType=${targetType}&targetSlug=${targetSlug}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.data?.comments) setComments(data.data.comments)
      })
      .catch(() => {
        /* Yorumlar ek içerik, sayfa onlarsız da çalışır */
      })
      .finally(() => setLoading(false))
  }, [targetType, targetSlug])

  useEffect(() => {
    fetchComments()
  }, [fetchComments])

  /* Giriş yapan bu sayfaya döner */
  useEffect(() => {
    setLoginHref(`/login?from=${encodeURIComponent(window.location.pathname)}`)
  }, [])

  const handleSubmit = async () => {
    if (!content.trim() || submitting) return
    setSubmitting(true)
    setError('')

    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetType, targetSlug, content: content.trim() }),
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Yorum gönderilemedi, tekrar dene.')
        return
      }

      // Optimistic: yeni yorumu hemen göster
      if (data.data?.comment) {
        setComments((prev) => [data.data.comment, ...prev])
      }
      setContent('')
    } catch {
      setError('Bağlantı kurulamadı, yorumun gönderilmedi.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (commentId: string) => {
    // Hemen kaldır; sunucu reddederse eski yerine geri koy
    const before = comments
    setComments((prev) => prev.filter((c) => c.id !== commentId))
    try {
      const res = await fetch(`/api/comments?id=${commentId}`, { method: 'DELETE' })
      if (!res.ok) throw new Error(String(res.status))
    } catch {
      setComments(before)
      toast({ kind: 'error', title: 'Yorum silinemedi', message: 'Bağlantını kontrol edip tekrar dene.' })
    }
  }

  return (
    <section aria-labelledby="comments-title">
      <h2 id="comments-title" className="fx-left mb-6 text-2xl font-bold text-pirate-text sm:text-[2rem]">
        Yorumlar
        {comments.length > 0 && <span className="stat-number ml-2.5 text-pirate-muted">{comments.length}</span>}
      </h2>

      {user ? (
        <div className="flex gap-3 sm:gap-4">
          <Initial name={user.username} />
          <div className="min-w-0 flex-1">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Ne düşünüyorsun?"
              aria-label="Yorum yaz"
              maxLength={MAX_LENGTH}
              rows={3}
              className="w-full resize-none rounded-2xl bg-ocean-surface px-5 py-4 text-base text-pirate-text placeholder:text-pirate-muted/80 focus:outline-none focus:ring-2 focus:ring-sun/60"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSubmit()
              }}
            />
            <div aria-hidden className="mx-5 -mt-3 h-0.5 overflow-clip rounded-full">
              <div className={`meter h-full ${content.length > MAX_LENGTH * 0.9 ? 'bg-luffy' : 'bg-sun'}`} style={{ transform: `scaleX(${content.length / MAX_LENGTH})` }} />
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <span className="stat-number text-sm text-pirate-muted">
                {content.length}/{MAX_LENGTH}
              </span>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!content.trim() || submitting}
                aria-busy={submitting}
                className="btn-ghost disabled:cursor-default disabled:opacity-50"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Gönder
              </button>
            </div>
            {error && <p className="is-wrong mt-2 text-sm font-semibold text-luffy" role="alert">{error}</p>}
          </div>
        </div>
      ) : (
        <p className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-base text-pirate-muted">
          Yorum yazmak için giriş yap.
          <Link href={loginHref} className="btn-ghost min-h-11">Giriş Yap</Link>
        </p>
      )}

      {loading ? (
        <div className="mt-8 space-y-6" role="status">
          {[0, 1].map((i) => (
            <div key={i} className="flex gap-4" aria-hidden>
              <div className="h-10 w-10 flex-shrink-0 skeleton-shimmer rounded-full bg-ink/10" />
              <div className="flex-1 space-y-2.5 pt-1">
                <div className="h-3.5 w-32 skeleton-shimmer rounded bg-ink/10" />
                <div className="h-3.5 w-3/4 skeleton-shimmer rounded bg-ink/10" />
              </div>
            </div>
          ))}
          <span className="sr-only">Yorumlar yükleniyor</span>
        </div>
      ) : comments.length === 0 ? (
        <p className="mt-6 flex items-center gap-4 text-base text-pirate-muted">
          <Emblem name="pen" className="h-14 w-14 flex-shrink-0 text-pirate-text" />
          Henüz yorum yok, ilk yazan sen ol.
        </p>
      ) : (
        <>
          <ul className="mt-6">
            <AnimatePresence initial={false}>
            {comments.slice(0, limit).map((comment) => (
              <motion.li key={comment.id} layout="position" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60 }} transition={{ duration: 0.45, ease: EASE }} className="flex gap-3 border-t border-ink/10 py-6 sm:gap-4">
                <Initial name={comment.username} />
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-baseline gap-x-2.5">
                    <span className="text-base font-semibold text-pirate-text">{comment.username}</span>
                    <time dateTime={comment.createdAt} className="text-sm text-pirate-muted">{getTimeAgo(comment.createdAt)}</time>
                  </p>
                  <p className="mt-1 whitespace-pre-line break-words text-base text-pirate-text/90">{comment.content}</p>
                </div>
                {user && user.id === comment.userId && (
                  <button
                    type="button"
                    onClick={() => handleDelete(comment.id)}
                    className="ico flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-pirate-muted transition-colors hover:bg-luffy/10 hover:text-luffy"
                    aria-label="Yorumu sil"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </motion.li>
            ))}
            </AnimatePresence>
          </ul>
          {comments.length > limit && (
            <button type="button" onClick={() => setLimit((n) => n + PAGE_SIZE)} className="btn-ghost mt-2 min-h-11 w-full">
              Daha Fazla Göster ({comments.length - limit} yorum)
            </button>
          )}
        </>
      )}
    </section>
  )
}
