'use client'

import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { toast } from '@/lib/toast'

type Props = {
  targetType: string
  targetSlug: string
  className?: string
}

export default function FavoriteButton({ targetType, targetSlug, className = '' }: Props) {
  const { user } = useAuth()
  const [favorited, setFavorited] = useState(false)
  const [loading, setLoading] = useState(false)
  const [burst, setBurst] = useState(false)

  useEffect(() => {
    if (!user) return
    fetch('/api/favorites')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.data?.favorites) {
          const exists = data.data.favorites.some(
            (f: { targetType: string; targetSlug: string }) =>
              f.targetType === targetType && f.targetSlug === targetSlug,
          )
          setFavorited(exists)
        }
      })
  }, [user, targetType, targetSlug])

  if (!user) return null

  const toggle = async () => {
    if (loading) return
    setLoading(true)
    setBurst(!favorited)
    setFavorited((prev) => !prev)

    try {
      const res = await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetType, targetSlug }),
      })
      const data = await res.json()
      if (res.ok) {
        setFavorited(data.data.favorited)
        toast({
          kind: 'success',
          title: data.data.favorited ? 'Favorilere eklendi' : 'Favorilerden kaldırıldı',
          message: data.data.favorited ? 'Profilinde görebilirsin.' : undefined,
        })
      } else {
        setFavorited((prev) => !prev)
        toast({ kind: 'error', title: 'Favori kaydedilemedi', message: 'Biraz sonra yeniden dene.' })
      }
    } catch {
      setFavorited((prev) => !prev)
      toast({ kind: 'error', title: 'Bağlantı kurulamadı', message: 'İnternetini kontrol edip yeniden dene.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      data-burst={burst}
      className={`ico heart flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-ink/[0.08] transition-colors duration-150 hover:bg-ink/[0.14] ${favorited ? 'text-luffy' : 'text-pirate-text'} ${className}`}
      aria-pressed={favorited}
      aria-label={favorited ? 'Favorilerden kaldır' : 'Favorilere ekle'}
    >
      <Heart
        className={`h-5 w-5 ${favorited ? 'fill-luffy' : ''}`}
        style={burst ? { animation: 'heart-burst 0.5s ease-out' } : undefined}
      />
    </button>
  )
}
