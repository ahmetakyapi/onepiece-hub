import Image from 'next/image'

/* Sayfa başı. Liste sayfasında yalnız yazı: ad, tek cümle, varsa tek satır
   bilgi. Detayda sağda TEK görsel. Kolaj, sayı duvarı ve ikinci başlık yok:
   sayfanın kendisi zaten görsel dolu, başlık ona yer açar. */

type PageHeroProps = {
  title: string
  description?: string
  /** Soluk tek satır: "25 bölüm, 10 saat" */
  meta?: string
  image?: string
  /** Kart kapağından buraya View Transition adı */
  transitionName?: string
  children?: React.ReactNode
}

export default function PageHero({ title, description, meta, image, transitionName, children }: PageHeroProps) {
  const text = (
    <div className={image ? '' : 'max-w-2xl'}>
      <h1 className="text-[2.5rem] font-bold leading-[1.05] text-pirate-text sm:text-6xl">{title}</h1>
      {meta && <p className="mt-4 text-base tabular-nums text-pirate-muted">{meta}</p>}
      {description && <p className="mt-4 max-w-xl text-lg leading-relaxed text-pirate-muted sm:text-xl sm:leading-relaxed">{description}</p>}
      {children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}
    </div>
  )

  if (!image) return <header className="page-rise pb-10 pt-6 sm:pb-14 sm:pt-10">{text}</header>

  return (
    <header className="page-rise grid items-center gap-8 pb-14 pt-4 sm:pb-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <div className="still aspect-[16/10] lg:order-last" style={transitionName ? { viewTransitionName: transitionName } : undefined}>
        <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 700px, 100vw" className="object-[50%_25%]" />
      </div>
      {text}
    </header>
  )
}
