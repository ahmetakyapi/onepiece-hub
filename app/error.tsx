'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { RotateCcw } from 'lucide-react'
import Link from '@/components/ui/Link'
import { getCharacterImage } from '@/lib/constants/images'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <section className="scene-dark relative overflow-hidden rounded-3xl bg-ocean-deep shadow-card md:flex md:min-h-[34rem] md:items-center">
          <div aria-hidden className="relative h-72 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[44%]">
            <div className="hero-strip absolute inset-y-0 left-0 w-full overflow-hidden bg-ocean-elevated md:left-[8%]">
              <Image
                src={getCharacterImage('franky')}
                alt=""
                fill
                priority
                className="object-cover object-[50%_12%]"
                sizes="(min-width: 768px) 34rem, 100vw"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-transparent to-transparent md:bg-gradient-to-r md:from-ocean-deep" />
          </div>
          <div className="relative px-6 pb-9 sm:px-10 md:w-[60%] md:py-14 lg:px-14">
            <h1 className="text-4xl font-extrabold text-pirate-text sm:text-5xl lg:text-6xl">Fırtınaya Yakalandık</h1>
            <p className="mt-4 max-w-md text-base text-pirate-text/85">
              Sayfa açılırken bir hata oluştu. Franky tamire başladı; tekrar dene, olmazsa ana sayfadan devam et.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={reset} className="btn-gold min-h-12">
                <RotateCcw className="h-4 w-4" />
                Tekrar Dene
              </button>
              <Link href="/" className="btn-ghost min-h-12">Ana Sayfaya Dön</Link>
            </div>
            {error.digest && <p className="mt-6 text-sm text-pirate-muted">Hata kodu: {error.digest}</p>}
          </div>
        </section>
      </div>
    </main>
  )
}
