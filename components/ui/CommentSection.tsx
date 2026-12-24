'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from '@/components/ui/Link'
import { Loader2, Send, Trash2 } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { toast } from '@/lib/toast'
import { getTimeAgo } from '@/lib/utils'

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
      className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-sea/15 text-base font-extrabold text-sea-light"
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
    <section className="mb-16" aria-labelledby="comments-title">
      <h2 id="comments-title" className="mb-5 text-2xl font-extrabold text-pirate-text sm:text-3xl">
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
              className="w-full resize-none rounded-xl border border-pirate-dim/60 bg-ocean-surface px-4 py-3 text-base text-pirate-text placeholder:text-pirate-muted/80 focus:border-gold focus:outline-none"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSubmit()
              }}
            />
            <div className="mt-2 flex items-center justify-between gap-4">
              <span className="stat-number text-sm text-pirate-muted">
                {content.length}/{MAX_LENGTH}
              </span>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!content.trim() || submitting}
                aria-busy={submitting}
                className="btn-gold min-h-11 disabled:cursor-default disabled:opacity-50"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                Gönder
              </button>
            </div>
            {error && <p className="mt-2 text-sm font-semibold text-luffy" role="alert">{error}</p>}
          </div>
        </div>
      ) : (
        <p className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl border border-pirate-border bg-ocean-surface p-5 text-base text-pirate-muted">
          Yorum yazmak için hesabınla giriş yapman yeterli.
          <Link href={loginHref} className="btn-ghost min-h-11">Giriş Yap</Link>
        </p>
      )}

      {loading ? (
        <div className="mt-8 space-y-6" role="status">
          {[0, 1].map((i) => (
            <div key={i} className="flex gap-4" aria-hidden>
              <div className="h-10 w-10 flex-shrink-0 rounded-full bg-pirate-border/60" />
              <div className="flex-1 space-y-2.5 pt-1">
                <div className="h-3.5 w-32 rounded bg-pirate-border/60" />
                <div className="h-3.5 w-3/4 rounded bg-pirate-border/60" />
              </div>
            </div>
          ))}
          <span className="sr-only">Yorumlar yükleniyor</span>
        </div>
      ) : comments.length === 0 ? (
        <p className="mt-6 text-base text-pirate-muted">Henüz yorum yok, ilk yazan sen ol.</p>
      ) : (
        <>
          <ul className="mt-6 divide-y divide-pirate-border border-t border-pirate-border">
            {comments.slice(0, limit).map((comment) => (
              <li key={comment.id} className="flex gap-3 py-5 sm:gap-4">
                <Initial name={comment.username} />
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-baseline gap-x-2.5">
                    <span className="text-base font-bold text-pirate-text">{comment.username}</span>
                    <time dateTime={comment.createdAt} className="text-sm text-pirate-muted">{getTimeAgo(comment.createdAt)}</time>
                  </p>
                  <p className="mt-1 whitespace-pre-line break-words text-base text-pirate-text/90">{comment.content}</p>
                </div>
                {user && user.id === comment.userId && (
                  <button
                    type="button"
                    onClick={() => handleDelete(comment.id)}
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg text-pirate-muted transition-colors hover:bg-luffy/10 hover:text-luffy"
                    aria-label="Yorumu sil"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </li>
            ))}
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
