import Image from 'next/image'
import Link from '@/components/ui/Link'
import type { Bond } from '@/components/characters/bonds'
import { getCharacterThumb } from '@/lib/constants/images'

/** Bağ listesi: küçük portre, ad, bağın türü. */
export default function BondList({ bonds }: { bonds: Bond[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-2 sm:gap-x-10 lg:grid-cols-3">
      {bonds.map((b) => (
        <li key={b.slug}>
          <Link href={`/characters/${b.slug}`} className="row-link flex items-center gap-3 py-2 sm:gap-4">
            <Image src={getCharacterThumb(b.slug)} alt="" width={56} height={56} className="h-11 w-11 flex-shrink-0 rounded-full object-cover object-top sm:h-14 sm:w-14" />
            <span className="min-w-0">
              <span className="block text-base font-semibold leading-snug">{b.name.replace(/\s*\(.*\)/, '')}</span>
              <span className="block text-sm text-pirate-muted">{b.kind}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
