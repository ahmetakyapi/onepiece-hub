import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import Meter from '@/components/lore/Meter'
import Sheet from '@/components/lore/Sheet'
import { tidy } from '@/components/lore/text'
import { getCharacterBySlug } from '@/lib/constants/characters'
import { getCharacterThumb } from '@/lib/constants/images'
import type { Battle } from '@/types'
import VersusPoster from './VersusPoster'
import { arcName, battleTitle, winnerText } from './battle-view'

export default function BattleSheet({ battle, onClose }: { battle: Battle; onClose: () => void }) {
  const title = battleTitle(battle)
  const fighters = [...(battle.participantSlugs?.side1 ?? []), ...(battle.participantSlugs?.side2 ?? [])]

  return (
    <Sheet label={title} onClose={onClose}>
      <VersusPoster battle={battle} size="stage" className="h-64 sm:h-80" />
      <div className="p-5 sm:p-8">
        <h2 className="text-2xl font-extrabold sm:text-3xl">{title}</h2>
        <p className="mt-2 text-sm text-pirate-muted">
          {arcName(battle)}
          {battle.episodes && `, ${battle.episodes.toLocaleLowerCase('tr-TR')}`}. {winnerText(battle)}.
        </p>
        <p className="mt-5 text-base">{tidy(battle.description)}</p>

        <div className="mt-8 grid gap-8 sm:grid-cols-[1fr_15rem]">
          <div>
            <h3 className="text-lg font-bold">Kilit Anlar</h3>
            <ol className="mt-3 space-y-3">
              {battle.keyMoments.map((moment, i) => (
                <li key={moment} className="grid grid-cols-[1.75rem_1fr] text-base">
                  <span className="font-mono font-bold text-gold">{i + 1}</span>
                  <span>{tidy(moment)}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-6">
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-pirate-muted">Güç</dt>
                <dd><Meter label="Güç" value={battle.powerLevel} /></dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-pirate-muted">Duygu</dt>
                <dd><Meter label="Duygu" value={battle.emotionalWeight} tone="bg-luffy" /></dd>
              </div>
            </dl>
            <ul className="space-y-1">
              {fighters.map((slug) => (
                <li key={slug}>
                  <Link href={`/characters/${slug}`} className="flex min-h-11 items-center gap-3 rounded-lg font-semibold transition-colors hover:text-gold">
                    <Image src={getCharacterThumb(slug)} alt="" width={40} height={40} className="h-10 w-10 rounded-lg object-cover object-top" />
                    {getCharacterBySlug(slug)?.name ?? slug}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Link href={`/arcs/${battle.arcSlug}`} className="btn-gold mt-8 w-full sm:w-auto">
          {arcName(battle)} Arc&apos;ına Git
          <ArrowRight aria-hidden className="h-4 w-4" />
        </Link>
      </div>
    </Sheet>
  )
}
