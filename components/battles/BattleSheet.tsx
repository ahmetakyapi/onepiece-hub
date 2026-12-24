import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import Sheet from '@/components/lore/Sheet'
import { tidy } from '@/components/related/format'
import { getCharacterBySlug } from '@/lib/constants/characters'
import type { Battle } from '@/types'
import { arcName, battleTitle, shortName, sideImage, winnerText, type Side } from './battle-view'

/** Bir taraf: tek portre, altında o tarafta dövüşenler. */
function Fighters({ battle, side }: { battle: Battle; side: Side }) {
  const slugs = battle.participantSlugs?.[side] ?? []
  return (
    <div>
      <div className="still aspect-[4/5] sm:aspect-square">
        <Image src={sideImage(battle, side)} alt="" fill sizes="(min-width: 640px) 340px, 45vw" className="object-top" />
      </div>
      <p className="mt-3 text-base font-semibold leading-snug">
        {slugs.length === 0
          ? shortName(battle.participants[side][0])
          : slugs.map((slug, i) => (
              <span key={slug}>
                {i > 0 && ', '}
                <Link href={`/characters/${slug}`} className="hover:underline hover:decoration-ink/30 hover:underline-offset-4">
                  {shortName(getCharacterBySlug(slug)?.name ?? slug)}
                </Link>
              </span>
            ))}
      </p>
    </div>
  )
}

export default function BattleSheet({ battle, onClose }: { battle: Battle; onClose: () => void }) {
  const title = battleTitle(battle)

  return (
    <Sheet label={title} onClose={onClose}>
      <div className="p-5 sm:p-10">
        <h2 className="pr-12 text-2xl font-bold leading-tight sm:text-[2rem]">{title}</h2>
        <p className="mt-2 text-base text-pirate-muted">
          {arcName(battle)}
          {battle.episodes && `, animede ${battle.episodes.toLocaleLowerCase('tr-TR')}`}. {winnerText(battle)}.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5">
          <Fighters battle={battle} side="side1" />
          <Fighters battle={battle} side="side2" />
        </div>

        <p className="mt-8 text-base leading-relaxed">{tidy(battle.description)}</p>

        <h3 className="mt-10 text-lg font-semibold">Kilit Anlar</h3>
        <ol className="mt-3">
          {battle.keyMoments.map((moment) => (
            <li key={moment} className="border-t border-ink/10 py-3 text-base text-pirate-muted">{tidy(moment)}</li>
          ))}
        </ol>

        <Link href={`/arcs/${battle.arcSlug}`} className="more-link mt-6">
          {arcName(battle)} Arc&apos;ına Git
          <ArrowRight aria-hidden />
        </Link>
      </div>
    </Sheet>
  )
}
