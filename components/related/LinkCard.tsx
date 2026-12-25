import { ArrowRight } from 'lucide-react'
import Emblem, { emblemFor } from '@/components/brand/Emblem'
import Link from '@/components/ui/Link'
import { cn } from '@/lib/utils'

type Props = { href: string; title: string; text: string; /** Geniş kart: çizim sağda, büyük */ wide?: boolean }

/** Bir sayfaya götüren kart: konunun çizimi, adı, tek satır. */
export default function LinkCard({ href, title, text, wide }: Props) {
  return (
    <Link href={href} className={cn('card card-pad flex h-full justify-between gap-6', wide ? 'min-h-[13rem] flex-row-reverse items-end' : 'min-h-[12.5rem] flex-col')}>
      <Emblem name={emblemFor(href)} className={wide ? 'h-28 w-28 flex-shrink-0 self-center sm:h-40 sm:w-40' : 'h-16 w-16'} />
      <span className="flex min-w-0 items-end justify-between gap-3">
        <span className="min-w-0">
          <span className={cn('block font-bold leading-tight', wide ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl')}>{title}</span>
          <span className="mt-1.5 block text-sm text-pirate-muted sm:text-base">{text}</span>
        </span>
        <ArrowRight aria-hidden className="go mb-1 hidden h-5 w-5 sm:block" />
      </span>
    </Link>
  )
}
