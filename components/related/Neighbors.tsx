import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'

type Stop = { href: string; name: string; image: string }

/** Sayfa sonu: önceki ve sonraki durak. Küçük kapak, ad, yön oku. */
export default function Neighbors({ label, prev, next }: { label: string; prev?: Stop; next?: Stop }) {
  return (
    <nav aria-label={label} className="fx-sides mt-20 grid gap-3 sm:mt-28 sm:grid-cols-2 sm:gap-5">
      <div className={prev ? undefined : 'hidden sm:block'}>{prev && <Item stop={prev} />}</div>
      <div>{next && <Item stop={next} forward />}</div>
    </nav>
  )
}

function Item({ stop, forward }: { stop: Stop; forward?: boolean }) {
  const Arrow = forward ? ArrowRight : ArrowLeft
  return (
    <Link href={stop.href} className={`card flex h-full items-center gap-5 p-3 pr-5 ${forward ? 'flex-row-reverse !pl-5 !pr-3 text-right' : ''}`}>
      <span className="still block h-20 w-20 flex-shrink-0 !rounded-xl sm:h-24 sm:w-32">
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
