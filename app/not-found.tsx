import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import { getCharacterImage } from '@/lib/constants/images'

const PATHS = [
  { label: 'Arc\'lar', href: '/arcs' },
  { label: 'Karakterler', href: '/characters' },
  { label: 'İzleme Rehberi', href: '/guide' },
  { label: 'Dünya Haritası', href: '/world' },
] as const

export default function NotFound() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <section className="scene-dark relative isolate overflow-hidden rounded-3xl bg-ocean-deep shadow-card md:flex md:min-h-[38rem] md:items-center">
          {/* Zoro ve şaşmış rota: kesikli çizgi haritadan çıkıp gidiyor */}
          <div aria-hidden className="relative h-72 sm:h-96 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[46%]">
            <div className="hero-strip absolute inset-y-0 -left-2 w-[72%] overflow-hidden bg-ocean-elevated md:left-0">
              <Image
                src={getCharacterImage('zoro')}
                alt=""
                fill
                priority
                className="object-cover object-[50%_6%]"
                sizes="(min-width: 768px) 24rem, 72vw"
              />
            </div>
            <div
              className="hero-strip absolute inset-y-0 -right-[14%] w-[52%] overflow-hidden bg-gold"
              style={{ '--i': 1 } as React.CSSProperties}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-transparent to-transparent md:bg-gradient-to-r md:from-ocean-deep md:via-transparent" />
          </div>
          <svg
            aria-hidden
            viewBox="0 0 1200 600"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 -z-[1] hidden h-full w-full md:block"
            fill="none"
          >
            <path
              d="M530 570 C 650 550 690 440 600 400 S 480 260 580 210 S 700 110 560 80 S 400 90 350 40"
              stroke="rgb(var(--pirate-text) / 0.2)"
              strokeWidth="4"
              strokeDasharray="4 16"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative px-6 pb-9 sm:px-10 md:w-[58%] md:py-14 lg:px-14">
            <p className="stat-number hero-rise text-8xl font-extrabold leading-none tracking-tighter text-gold sm:text-9xl lg:text-[11rem]">404</p>
            <h1 className="hero-rise mt-4 text-4xl font-extrabold text-pirate-text sm:text-5xl lg:text-6xl" style={{ '--d': '90ms' } as React.CSSProperties}>
              Rotadan Çıktın
            </h1>
            <p className="hero-rise mt-4 max-w-md text-base text-pirate-text/85" style={{ '--d': '160ms' } as React.CSSProperties}>
              Bu adreste bir ada yok. Zoro&apos;yu takip ettiysen normal, o da düz yolda kaybolur.
            </p>
            <div className="hero-rise mt-7" style={{ '--d': '230ms' } as React.CSSProperties}>
              <Link href="/" className="btn-gold min-h-12">
                Ana Sayfaya Dön
                <ArrowRight className="h-4 w-4" />
              </Link>
              <nav aria-label="Diğer sayfalar" className="mt-5 flex flex-wrap gap-x-6">
                {PATHS.map((p) => (
                  <Link
                    key={p.href}
                    href={p.href}
                    className="inline-flex min-h-11 items-center text-base font-semibold text-pirate-text underline decoration-pirate-dim underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
                  >
                    {p.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
