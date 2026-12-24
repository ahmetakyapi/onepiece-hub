import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'

type Stop = { href: string; name: string; image: string }

/** Sayfa sonu: önceki ve sonraki durak. Küçük kapak, ad, yön oku. */
export default function Neighbors({ label, prev, next }: { label: string; prev?: Stop; next?: Stop }) {
  return (
    <nav aria-label={label} className="mt-20 flex justify-between gap-6 border-t border-ink/10 pt-8 sm:mt-28">
      {prev ? <Item stop={prev} /> : <span />}
      {next && <Item stop={next} forward />}
    </nav>
  )
}

function Item({ stop, forward }: { stop: Stop; forward?: boolean }) {
  const Arrow = forward ? ArrowRight : ArrowLeft
  return (
    <Link href={stop.href} className={`flex min-w-0 items-center gap-4 ${forward ? 'flex-row-reverse text-right' : ''}`}>
      <span className="still hidden h-20 w-20 flex-shrink-0 sm:block">
        <Image src={stop.image} alt="" fill sizes="80px" className="object-top" />
      </span>
      <span className="min-w-0">
        <span className={`flex items-center gap-1.5 text-sm text-pirate-muted ${forward ? 'justify-end' : ''}`}>
          {!forward && <Arrow className="h-4 w-4" />}
          {forward ? 'Sonraki' : 'Önceki'}
          {forward && <Arrow className="h-4 w-4" />}
        </span>
        <span className="mt-0.5 block text-lg font-semibold leading-tight text-pirate-text">{stop.name}</span>
      </span>
    </Link>
  )
}
