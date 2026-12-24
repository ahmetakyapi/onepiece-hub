import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import Link from '@/components/ui/Link'
import { cn } from '@/lib/utils'

/* Karakter, meyve ve mürettebat detaylarının ortak açılışı. Sağda eğik
   kesilmiş portre (birden çok görselde manga şeritleri), solda büyük ad ve
   künye. Zemindeki renk, küçük portrenin büyütülüp yumuşatılmış hâli: her
   sayfa kendi karakterinin renginde açılır. Kart, üst menünün altında başlar: light
   temada menü yazısı koyu sahnenin üstüne binip kaybolmasın. Sunucu bileşeni, hareket CSS'te. */

export type HeroFact = { label: string; value: string; gold?: boolean }

type Props = {
  title: string
  subtitle?: string
  japanese?: string
  description?: string
  facts?: readonly HeroFact[]
  images: readonly { src: string; alt: string }[]
  /** Zemin rengi için küçük görsel */
  ambient?: string
  /** Portre yoksa görsel yerine çizim */
  art?: React.ReactNode
  back: { href: string; label: string }
  actions?: React.ReactNode
  badge?: React.ReactNode
}

export default function DetailHero({ title, subtitle, japanese, description, facts, images, ambient, art, back, actions, badge }: Props) {
  const single = images.length < 2
  return (
    <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 sm:pt-24">
      <Link
        href={back.href}
        className="mb-2 inline-flex h-11 items-center gap-2 text-sm font-semibold text-pirate-text transition-colors hover:text-gold"
      >
        <ArrowLeft aria-hidden className="h-4 w-4" />
        {back.label}
      </Link>
      <section className="scene-dark relative isolate overflow-hidden rounded-3xl bg-ocean-deep shadow-card">
        {ambient && (
          <div aria-hidden className="absolute inset-0 -z-10 hidden overflow-hidden opacity-45 md:block">
            <Image src={ambient} alt="" fill sizes="192px" className="scale-125 object-cover object-[50%_20%] blur-2xl" />
          </div>
        )}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ocean-deep via-ocean-deep/80 to-ocean-deep/30" />

        <div className="relative px-5 sm:px-10 md:min-h-[38rem] lg:px-14">
          <div
            className={cn(
              'absolute inset-x-0 top-0 flex h-[25rem] justify-center md:inset-x-auto md:inset-y-0 md:right-0 md:h-auto md:justify-end',
              single ? 'md:w-[42%]' : 'md:w-[50%]',
            )}
          >
            {single ? (
              <div className="hero-rise relative h-full w-full overflow-hidden bg-ocean-elevated md:[clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)]">
                {images[0] ? (
                  <Image src={images[0].src} alt={images[0].alt} fill priority sizes="(min-width: 768px) 496px, 100vw" className="object-cover object-top" />
                ) : art}
              </div>
            ) : images.map((img, i) => (
              <div
                key={img.src}
                className={cn('hero-strip relative -ml-[6%] h-full flex-1 overflow-hidden bg-ocean-elevated first:-ml-[4%] last:-mr-[4%]', i > 2 && 'hidden lg:block')}
                style={{ '--i': i } as React.CSSProperties}
              >
                <Image src={img.src} alt={img.alt} fill priority sizes="(min-width: 768px) 260px, 34vw" className="object-cover object-top" />
              </div>
            ))}
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-transparent to-transparent md:hidden" />
          </div>

          <div className="relative z-10 flex flex-col pb-8 md:min-h-[38rem] md:pb-12">
            <div className={cn('relative mt-auto pt-72 md:pt-12', single ? 'md:max-w-[58%]' : 'md:max-w-[47%]')}>
              <div className="hero-rise flex flex-wrap items-center gap-x-4 gap-y-2">
                <h1 className="text-[2.75rem] font-extrabold leading-[1.02] text-pirate-text sm:text-5xl lg:text-6xl">{title}</h1>
                {actions}
              </div>
              {subtitle && <p className="hero-rise mt-3 text-xl font-bold text-gold sm:text-2xl" style={{ '--d': '80ms' } as React.CSSProperties}>{subtitle}</p>}
              {japanese && <p lang="ja" className="hero-rise mt-2 text-lg font-medium text-pirate-text/75" style={{ '--d': '100ms' } as React.CSSProperties}>{japanese}</p>}
              {badge && <div className="hero-rise mt-4" style={{ '--d': '120ms' } as React.CSSProperties}>{badge}</div>}
              {description && <p className="hero-rise mt-4 max-w-xl text-base text-pirate-text/90 sm:text-lg" style={{ '--d': '160ms' } as React.CSSProperties}>{description}</p>}
              {facts && facts.length > 0 && (
                <dl className="hero-rise mt-7 flex flex-wrap gap-x-9 gap-y-4" style={{ '--d': '240ms' } as React.CSSProperties}>
                  {facts.map((f) => (
                    <div key={f.label}>
                      <dt className="text-sm text-pirate-text/75">{f.label}</dt>
                      <dd className={cn('mt-0.5 text-lg font-bold', f.gold ? 'font-mono tabular-nums text-gold sm:text-xl' : 'text-pirate-text')}>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
