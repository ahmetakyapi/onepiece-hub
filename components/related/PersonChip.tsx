import Image from 'next/image'
import Link from '@/components/ui/Link'
import { getCharacterThumb } from '@/lib/constants/images'

/** Yüzü ve adıyla karakter bağlantısı. */
export default function PersonChip({ slug, name }: { slug: string; name: string }) {
  return (
    <Link href={`/characters/${slug}`} className="chip flex min-h-11 items-center gap-2 rounded-full py-1 pl-1 pr-3.5 text-sm font-semibold text-pirate-text">
      <Image src={getCharacterThumb(slug)} alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover object-top" />
      {name}
    </Link>
  )
}
