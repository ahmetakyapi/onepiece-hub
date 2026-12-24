import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import { getCharacterImage, getCharacterThumb } from '@/lib/constants/images'
import type { Technique } from './technique-data'

const FACES = 6

const STAGE: Record<string, { hero: string; line: string }> = {
  'Kenbunshoku Haki': { hero: 'katakuri', line: 'Rakibin varlığını, niyetini ve ustalarda birkaç saniye sonrasını görür.' },
  'Busoshoku Haki': { hero: 'zoro', line: 'Bedeni ya da silahı görünmez bir zırhla kaplar, Logia bedenlerine dokunur.' },
  'Haoshoku Haki': { hero: 'shanks', line: 'İradesi zayıf olanı bayıltır. Doğuştan gelir, sonradan öğrenilmez.' },
}

/** Onlarca karakterin paylaştığı teknik: tek kart, kullananların yüzleri. */
export default function HakiTechnique({ technique }: { technique: Technique }) {
  const { hero, line } = STAGE[technique.name]
  const rest = technique.users.length - FACES

  return (
    <li className="reveal group scene-dark relative flex min-h-72 flex-col justify-end overflow-hidden rounded-2xl bg-ocean-deep p-5 shadow-card lg:min-h-[27rem]">
      <Image
        src={getCharacterImage(hero)}
        alt=""
        fill
        sizes="(min-width: 1024px) 400px, 100vw"
        className="object-cover object-[50%_10%] transition-transform duration-700 ease-expo-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/75 to-transparent" />
      <div className="relative">
        <h3 className="text-2xl font-extrabold text-pirate-text">{technique.name}</h3>
        <p className="mt-1.5 text-base text-pirate-text/85">{line}</p>
        <div className="mt-4 flex items-center">
          {technique.users.slice(0, FACES).map((u) => (
            <Link key={u.slug} href={`/characters/${u.slug}`} aria-label={u.name} title={u.name} className="relative -mr-1.5 h-10 w-10 overflow-hidden rounded-full border-2 border-ocean-deep transition-transform hover:z-10 hover:-translate-y-1">
              <Image src={getCharacterThumb(u.slug)} alt="" fill sizes="40px" className="object-cover object-top" />
            </Link>
          ))}
          {rest > 0 && <span className="ml-4 whitespace-nowrap text-sm font-bold text-pirate-text">{rest} kişi daha</span>}
        </div>
        <Link href="/haki" className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-gold">
          Nasıl çalışır?
          <ArrowRight aria-hidden className="h-4 w-4" />
        </Link>
      </div>
    </li>
  )
}
