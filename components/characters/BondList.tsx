import Image from 'next/image'
import Link from '@/components/ui/Link'
import type { Bond } from '@/components/characters/bonds'
import { getCharacterThumb } from '@/lib/constants/images'

/** Bağ listesi: küçük portre, ad, bağın türü. */
export default function BondList({ bonds }: { bonds: Bond[] }) {
  return (
    <ul className="fx-grow flip-in grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      {bonds.map((b) => (
        <li key={b.slug}>
          <Link href={`/characters/${b.slug}`} className="card flex h-full items-center gap-3 p-3 sm:gap-4 sm:p-4">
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
