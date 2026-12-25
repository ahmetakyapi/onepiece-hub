import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import Sheet from '@/components/lore/Sheet'
import { tidy } from '@/components/related/format'
import { getCharacterBySlug } from '@/lib/constants/characters'
import type { Battle } from '@/types'
import { arcName, battleTitle, shortName, winnerText, type Side } from './battle-view'
import Clash from './Clash'

/** Bir tarafta dövüşenler. */
function Fighters({ battle, side }: { battle: Battle; side: Side }) {
  const slugs = battle.participantSlugs?.[side] ?? []
  return (
    <div className={side === 'side2' ? 'text-right' : undefined}>
      <p className="text-base font-semibold leading-snug sm:text-lg">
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
      <Clash battle={battle} sizes="(min-width: 640px) 450px, 60vw" now />
      <div className="p-5 sm:p-10">
        <h2 className="text-2xl font-bold leading-tight sm:text-[2rem]">{title}</h2>
        <p className="mt-2 text-base text-pirate-muted">
          {arcName(battle)}
          {battle.episodes && `, animede ${battle.episodes.toLocaleLowerCase('tr-TR')}`}. {winnerText(battle)}.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-6 border-y border-ink/10 py-4">
          <Fighters battle={battle} side="side1" />
          <Fighters battle={battle} side="side2" />
        </div>

        <p className="mt-8 text-base leading-relaxed">{tidy(battle.description)}</p>

        <h3 className="mt-10 text-lg font-semibold">Kilit Anlar</h3>
        <ol className="fx-rise mt-3 space-y-2.5">
          {battle.keyMoments.map((moment) => (
            <li key={moment} className="rounded-xl bg-ink/[0.05] px-4 py-3 text-base text-pirate-muted">{tidy(moment)}</li>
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
