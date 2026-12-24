import Image from 'next/image'
import { getCharacterImage } from '@/lib/constants/images'
import { cn } from '@/lib/utils'

/* Izgaranın son satırını dolduran kapanış kutusu: 2 · 3 · 4 sütunlu listede
   kalan hücreler kadar yayılır, satır zaten doluysa o kırılımda görünmez.
   Sınıflar tam yazılı, Tailwind taraması parçalı adı bulamaz. */
const BASE = ['hidden', 'flex col-span-1'] as const
const SM = ['sm:hidden', 'sm:flex sm:col-span-2', 'sm:flex sm:col-span-1'] as const
const LG = ['lg:hidden', 'lg:flex lg:col-span-3', 'lg:flex lg:col-span-2', 'lg:flex lg:col-span-1'] as const

type Props = { count: number; slug: string; children: React.ReactNode }

export default function GridEnd({ count, slug, children }: Props) {
  return (
    <div className={cn('scene-dark relative overflow-hidden rounded-xl bg-ocean-surface shadow-card', BASE[count % 2], SM[count % 3], LG[count % 4])}>
      <div aria-hidden className="absolute inset-y-0 right-0 w-full max-w-xs">
        <Image src={getCharacterImage(slug)} alt="" fill sizes="320px" className="object-cover object-top" />
      </div>
      <div aria-hidden className="absolute inset-y-0 right-0 w-full max-w-xs bg-gradient-to-r from-ocean-surface via-ocean-surface/40 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ocean-surface to-transparent" />
      <div className="relative flex w-full flex-col items-start justify-end p-3 sm:p-6">{children}</div>
    </div>
  )
}
