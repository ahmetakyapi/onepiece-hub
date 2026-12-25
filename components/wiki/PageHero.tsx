import Image from 'next/image'
import Emblem, { type EmblemName } from '@/components/brand/Emblem'
import Words from '@/components/motion/Words'

/* Sayfa başı. Liste sayfasında ad, tek cümle ve sağda konunun kendini çizen
   çizimi. Detayda çizimin yerinde TEK görsel. */

type PageHeroProps = {
  title: string
  description?: string
  /** Soluk tek satır: "25 bölüm, 10 saat" */
  meta?: string
  emblem?: EmblemName
  image?: string
  /** Kart kapağından buraya View Transition adı */
  transitionName?: string
  children?: React.ReactNode
}

export default function PageHero({ title, description, meta, emblem, image, transitionName, children }: PageHeroProps) {
  const text = (
    <div className={image ? '' : 'max-w-2xl'}>
      <h1 className="text-[2.5rem] font-bold leading-[1.05] text-pirate-text sm:text-6xl"><Words text={title} /></h1>
      <div className="after-title">
        {meta && <p className="mt-4 text-base tabular-nums text-pirate-muted">{meta}</p>}
        {description && <p className="mt-4 max-w-xl text-lg leading-relaxed text-pirate-muted sm:text-xl sm:leading-relaxed">{description}</p>}
        {children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}
      </div>
    </div>
  )

  if (!image) {
    return (
      <header data-parallax className="flex items-center justify-between gap-6 pb-10 pt-6 sm:pb-14 sm:pt-8">
        {text}
        {emblem && <Emblem name={emblem} className="hero-emblem h-20 w-20 flex-shrink-0 self-start sm:h-44 sm:w-44 lg:mr-10 lg:h-52 lg:w-52" />}
      </header>
    )
  }

  return (
    <header className="grid items-center gap-8 pb-14 pt-4 sm:pb-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <div className="still swap-in aspect-[16/10] lg:order-last" style={transitionName ? { viewTransitionName: transitionName } : undefined}>
        <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 700px, 100vw" className="object-[50%_25%]" />
      </div>
      {text}
    </header>
  )
}
