'use client'

import { useEffect } from 'react'
import Link from '@/components/ui/Link'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="page flex flex-col justify-center">
      <h1 className="text-[2.5rem] font-bold leading-[1.05] text-pirate-text sm:text-6xl">Fırtınaya Yakalandık</h1>
      <p className="mt-4 max-w-md text-lg leading-relaxed text-pirate-muted">
        Sayfa açılırken bir hata oluştu. Tekrar dene, olmazsa ana sayfadan devam et.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="button" onClick={reset} className="btn-gold">Tekrar Dene</button>
        <Link href="/" className="more-link">Ana Sayfaya Dön</Link>
      </div>
      {error.digest && <p className="mt-10 text-sm text-pirate-muted">Hata kodu: {error.digest}</p>}
    </main>
  )
}
