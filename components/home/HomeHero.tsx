'use client'

import { ArrowRight, Play } from 'lucide-react'
import Link from '@/components/ui/Link'
import Sea from '@/components/motion/Sea'
import Words from '@/components/motion/Words'
import DawnScene from '@/components/home/DawnScene'
import { useLastWatched } from '@/hooks/useLastWatched'

/* Ana sayfanın tek işi: bölüm açtırmak. Bir cümle, bir altın düğme, bir
   sahne. Daha önce izlemiş kişide düğme kaldığı bölüme döner. */
export default function HomeHero({ firstEpisodeHref }: { firstEpisodeHref: string }) {
  const { lastWatched } = useLastWatched()
  const href = lastWatched ? `/arcs/${lastWatched.arcSlug}/${lastWatched.episodeSlug}` : firstEpisodeHref

  return (
    <section data-parallax className="dawn-hero">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6">
        <div className="dawn-copy">
          <h1 className="text-[clamp(3rem,6.6vw,6rem)] font-bold leading-[0.98] tracking-[-0.045em] text-pirate-text">
            <Words text="One Piece," />
            <br />
            <Words text="sadece hikâye." />
          </h1>
          <p className="mt-6 max-w-[26rem] text-lg leading-relaxed text-pirate-muted sm:text-xl sm:leading-relaxed">
            Filler&apos;sız, Türkçe altyazılı bölümler. Kaldığın yeri hatırlar.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href={href} className="btn-gold !min-h-[3.25rem] !px-7 !text-base">
              <Play className="h-4 w-4 fill-current" />
              {lastWatched ? 'Kaldığın Yerden Devam Et' : 'İlk Bölümü Aç'}
            </Link>
            <Link href="/arcs" className="more-link">
              Arc Seç
              <ArrowRight />
            </Link>
          </div>
          {lastWatched && (
            <p className="mt-4 text-sm text-pirate-muted">
              {lastWatched.arcName}, bölüm {lastWatched.episodeNumber}
            </p>
          )}
        </div>
      </div>
      <DawnScene />
      {['0s', '-9s', '-17s'].map((w, i) => (
        <svg key={w} aria-hidden viewBox="0 0 32 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="gull" style={{ top: `${14 + i * 7}%`, '--w': w } as React.CSSProperties}>
          <path d="M2 9 Q9 2 16 8 Q23 2 30 9" />
        </svg>
      ))}
      <Sea />
    </section>
  )
}
