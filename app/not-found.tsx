import Image from 'next/image'
import Emblem from '@/components/brand/Emblem'
import Words from '@/components/motion/Words'
import Link from '@/components/ui/Link'
import { getCharacterImage } from '@/lib/constants/images'

export default function NotFound() {
  return (
    <main className="page">
      <div className="page-rise grid items-center gap-10 pt-6 md:grid-cols-2 md:gap-20">
        <div aria-hidden className="still aspect-[4/5] max-h-[36rem] w-full md:order-last">
          <Image src={getCharacterImage('zoro')} alt="" fill priority sizes="(min-width: 768px) 560px, 100vw" className="object-top" />
        </div>
        <div className="cascade">
          <Emblem name="compass" className="mb-6 h-24 w-24 text-pirate-text" />
          <h1 className="text-[2.5rem] font-bold leading-[1.05] text-pirate-text sm:text-6xl"><Words text="Rotadan Çıktın" /></h1>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-pirate-muted">
            Bu adreste bir ada yok. Zoro&apos;yu takip ettiysen normal, o da düz yolda kaybolur.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/" className="btn-gold">Ana Sayfaya Dön</Link>
            <Link href="/arcs" className="more-link">Arc&apos;lara Bak</Link>
          </div>
        </div>
      </div>
    </main>
  )
}
