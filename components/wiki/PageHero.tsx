import Image from 'next/image'
import { getArcImage, getCharacterImage } from '@/lib/constants/images'

/* ═══ Sayfa kahramanı — manga karesi sahnesi ══════════════════════════════
   Her liste sayfasının açılışı. Sağda eğik kesilmiş karakter/arc şeritleri,
   solda başlık ve o sayfanın gerçek sayıları. Sahne `scene-dark`: light
   temada da koyu kalır, görseller krem degradeye boğulmaz.

   Karakter görselleri 350-500px genişlikte; tam ekran büyütülürse bulanır.
   Şerit başına ~200px düştüğü için burada net durur, bu yüzden tek büyük
   görsel yerine şerit kullanılır. `cast` her sayfada farklı olmalı.

   Animasyonlar CSS'te (`.hero-strip`, `.hero-rise`): sunucu bileşeni kalır,
   hydration beklemez, hareket azaltmada kapanır. */

export type HeroStat = { value: string | number; label: string }

type PageHeroProps = {
  title: string
  subtitle?: string
  description?: string
  /** Karakter slug'ları, soldan sağa. 3-5 tane ideal. */
  cast?: readonly string[]
  /** Arc slug'ları — karakter yerine kapak görseli kullanan sayfalar için */
  arcs?: readonly string[]
  stats?: readonly HeroStat[]
  /** Kart kapağından hero'ya View Transition geçişi için ad */
  transitionName?: string
  children?: React.ReactNode
}

export default function PageHero({ title, subtitle, description, cast, arcs, stats, transitionName, children }: PageHeroProps) {
  const images = [
    ...(cast ?? []).map(getCharacterImage),
    ...(arcs ?? []).map(getArcImage),
  ].filter(Boolean)

  return (
    <section className="scene-dark relative mb-10 overflow-hidden rounded-3xl bg-ocean-surface shadow-card sm:mb-14">
      {images.length > 0 && (
        <div
          aria-hidden
          style={transitionName ? { viewTransitionName: transitionName } : undefined}
          className="absolute inset-x-0 top-0 flex h-56 justify-center sm:h-64 md:inset-y-0 md:left-auto md:right-0 md:h-auto md:w-[60%] md:justify-end lg:w-[58%]"
        >
          {images.map((src, i) => (
            <div
              key={src}
              className={`hero-strip relative -ml-[6%] h-full flex-1 overflow-hidden bg-ocean-elevated first:ml-0 ${i > 3 ? 'hidden lg:block' : ''} ${images.length === 1 ? '-mr-[24%]' : i === images.length - 1 ? '-mr-[7%]' : i === 3 ? 'max-lg:-mr-[7%]' : ''}`}
              style={{ '--i': i } as React.CSSProperties}
            >
              <Image
                src={src}
                alt=""
                fill
                priority={i < 3}
                sizes="(min-width: 768px) 18vw, 32vw"
                className="object-cover object-[50%_12%]"
              />
            </div>
          ))}
          <div className="absolute -inset-px bg-gradient-to-t from-ocean-surface via-ocean-surface/20 to-transparent md:bg-gradient-to-r md:from-ocean-surface md:from-[4%] md:via-ocean-surface/25 md:via-[38%] md:to-transparent" />
        </div>
      )}

      <div className="relative z-10 flex min-h-[25rem] flex-col justify-end px-6 pb-8 pt-52 sm:px-10 sm:pt-60 md:min-h-[27rem] md:justify-center md:py-14 lg:px-14">
        <div className="md:max-w-[46%]">
          <h1 className="hero-rise text-4xl font-extrabold text-pirate-text sm:text-5xl lg:text-6xl" style={{ '--d': '80ms' } as React.CSSProperties}>
            {title}
            {subtitle && <span className="block text-gold">{subtitle}</span>}
          </h1>
          {description && (
            <p className="hero-rise mt-4 max-w-lg text-base text-pirate-text/80" style={{ '--d': '180ms' } as React.CSSProperties}>
              {description}
            </p>
          )}
          {stats && stats.length > 0 && (
            <dl className="hero-rise mt-7 flex flex-wrap gap-x-9 gap-y-4" style={{ '--d': '280ms' } as React.CSSProperties}>
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-sm text-pirate-muted">{s.label}</dt>
                  <dd className="stat-number text-2xl font-extrabold leading-none text-pirate-text sm:text-3xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {children && (
            <div className="hero-rise mt-7" style={{ '--d': '360ms' } as React.CSSProperties}>
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
