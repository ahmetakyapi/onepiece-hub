import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import Words from '@/components/motion/Words'
import Link from '@/components/ui/Link'

export type HeroFact = { label: string; value: string }

type Props = {
  title: string
  /** Adın altındaki soluk satır: lakap, tür */
  subtitle?: string
  description?: string
  facts?: readonly HeroFact[]
  image?: { src: string; alt: string }
  /** Görsel yoksa çizim */
  art?: React.ReactNode
  back: { href: string; label: string }
  actions?: React.ReactNode
}

/* Karakter, meyve ve mürettebat detayının açılışı: solda tek portre, sağda ad,
   kısa tanıtım ve künye karoları. Portre imlece doğru eğilir. */
export default function DetailHero({ title, subtitle, description, facts, image, art, back, actions }: Props) {
  return (
    <header>
      <Link href={back.href} className="-ml-1 inline-flex h-11 items-center gap-2 text-sm font-medium text-pirate-muted transition-colors hover:text-pirate-text">
        <ArrowLeft aria-hidden className="h-4 w-4" />
        {back.label}
      </Link>
      <div className="mt-4 grid gap-8 md:grid-cols-[5fr_7fr] md:items-center md:gap-16">
        <div data-tilt className="card swap-in aspect-[4/5] max-h-[38rem] w-full">
          <span className="still absolute inset-0 block">
          {image ? <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 768px) 480px, 100vw" className="object-top" /> : art}
          </span>
        </div>
        <div>
          <h1 className="text-[2.5rem] font-bold leading-[1.05] text-pirate-text sm:text-6xl"><Words text={title} /></h1>
          <div className="after-title">
          {subtitle && <p className="mt-3 text-xl text-pirate-muted sm:text-2xl">{subtitle}</p>}
          {description && <p className="mt-6 max-w-xl text-lg leading-relaxed text-pirate-text/90">{description}</p>}
          {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
          {facts && facts.length > 0 && (
            <dl className="mt-9 grid max-w-xl grid-cols-2 gap-2.5 sm:gap-3">
              {facts.map((f) => (
                <div key={f.label} className="card px-4 py-3 last:odd:col-span-2">
                  <dt className="text-sm text-pirate-muted">{f.label}</dt>
                  <dd className="mt-0.5 text-base font-semibold tabular-nums text-pirate-text">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          </div>
        </div>
      </div>
    </header>
  )
}
