'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowLeftRight, Shuffle } from 'lucide-react'
import Link from '@/components/ui/Link'
import CharacterPicker from '@/components/vs/CharacterPicker'
import { ROSTER, STAT_KEYS, getFighter, statLabel } from '@/components/power/roster'
import { bountyLabel, bountyValue, tidy } from '@/components/related/format'
import { CHARACTERS, getCharacterBySlug } from '@/lib/constants/characters'
import { getCharacterImage, getCharacterThumb } from '@/lib/constants/images'
import { cn } from '@/lib/utils'
import type { Character } from '@/types'

type Side = 'left' | 'right'
type Winner = Side | 'tie'
type Row = { label: string; left: number; right: number; leftText: string; rightText: string; max: number }

const MATCHUPS: readonly (readonly [string, string])[] = [
  ['luffy', 'kaido'],
  ['zoro', 'mihawk'],
  ['akainu', 'aokiji'],
  ['whitebeard', 'garp'],
  ['shanks', 'blackbeard'],
  ['law', 'doflamingo'],
]

const find = (slug: string): Character => getCharacterBySlug(slug) ?? CHARACTERS[0]
const shortName = (c: Character) => c.name.replace(/\s*\(.*\)/, '')
const compare = (l: number, r: number): Winner => (l > r ? 'left' : r > l ? 'right' : 'tie')

/** İki tarafın ölçülebilen bütün satırları. Güç verisi yoksa o satırlar gelmez. */
function buildRows(left: Character, right: Character): Row[] {
  const l = getFighter(left.slug)?.power
  const r = getFighter(right.slug)?.power
  const stats: Row[] = l && r
    ? STAT_KEYS.map((key) => ({
        label: statLabel(key), left: l.stats[key], right: r.stats[key],
        leftText: String(l.stats[key] || 'Yok'), rightText: String(r.stats[key] || 'Yok'), max: 100,
      }))
    : []
  const lb = bountyValue(left.bounty)
  const rb = bountyValue(right.bounty)
  const bounty: Row[] = lb || rb
    ? [{ label: 'Ödül', left: lb, right: rb, leftText: bountyLabel(left.bounty) || 'Yok', rightText: bountyLabel(right.bounty) || 'Yok', max: Math.max(lb, rb) }]
    : []
  const abilities: Row = {
    label: 'Bilinen teknik', left: left.abilities.length, right: right.abilities.length,
    leftText: String(left.abilities.length), rightText: String(right.abilities.length), max: Math.max(left.abilities.length, right.abilities.length),
  }
  return [...stats, ...bounty, abilities]
}

function Corner({ character, side, winner, score, onChange }: { character: Character; side: Side; winner: Winner; score?: number; onChange: () => void }) {
  const isLeft = side === 'left'
  return (
    <>
      <div
        className={cn(
          'absolute inset-y-0 overflow-hidden',
          isLeft ? 'left-0 right-[42%] [clip-path:polygon(0_0,100%_0,72.4%_100%,0_100%)]' : 'left-[42%] right-0 [clip-path:polygon(27.6%_0,100%_0,100%_100%,0_100%)]',
        )}
      >
        <Image
          key={character.slug}
          src={getCharacterImage(character.slug)}
          alt={character.name}
          fill
          priority
          sizes="(min-width: 1280px) 720px, 58vw"
          className={cn('animate-fade-in object-cover object-top transition-opacity duration-500', winner !== 'tie' && winner !== side && 'saturate-[0.55]')}
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/20 to-transparent" />
      </div>
      <div className={cn('absolute bottom-0 z-10 flex flex-col p-4 sm:p-8', isLeft ? 'left-0 w-[42%] items-start pr-0 sm:pr-0' : 'right-0 w-1/2 items-end text-right')}>
        {winner === side && <span className="mb-2 rounded-md bg-gold px-2.5 py-1 text-sm font-extrabold text-ocean-deep">Kazanan</span>}
        {score !== undefined && <span className="stat-number text-5xl font-extrabold leading-none text-pirate-text sm:text-7xl">{score}</span>}
        <h2 className="mt-2 text-xl font-extrabold leading-tight text-pirate-text sm:text-4xl">
          <Link href={`/characters/${character.slug}`} className="hover:underline">{shortName(character)}</Link>
        </h2>
        {character.epithet && <p className="mt-0.5 hidden text-base text-pirate-text/85 sm:block">{tidy(character.epithet)}</p>}
        <button type="button" onClick={onChange} aria-label={`${shortName(character)} yerine başka karakter seç`} className="mt-3 h-11 rounded-full border border-ink/35 bg-ocean-deep/80 px-5 text-sm font-bold text-pirate-text transition-colors hover:border-gold hover:text-gold">
          Değiştir
        </button>
      </div>
    </>
  )
}

export default function VersusClient() {
  const [left, setLeft] = useState<Character>(() => find('luffy'))
  const [right, setRight] = useState<Character>(() => find('kaido'))
  const arenaRef = useRef<HTMLElement>(null)
  const [picking, setPicking] = useState<Side | null>(null)

  const rows = buildRows(left, right)
  const l = getFighter(left.slug)?.power
  const r = getFighter(right.slug)?.power
  const leftWins = rows.filter((row) => row.left > row.right).length
  const rightWins = rows.filter((row) => row.right > row.left).length
  /* Genel güç varsa o belirler; yoksa satırların çoğunluğu */
  const winner = l && r ? compare(l.overall, r.overall) : compare(leftWins, rightWins)
  const winnerName = winner === 'left' ? shortName(left) : shortName(right)

  const setPair = (a: string, b: string) => { setLeft(find(a)); setRight(find(b)) }
  const swap = () => { setLeft(right); setRight(left) }
  const shuffle = () => {
    const pool = ROSTER.map((f) => f.character.slug)
    const first = Math.floor(Math.random() * pool.length)
    const second = (first + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length
    setPair(pool[first], pool[second])
  }

  const verdict = winner === 'tie'
    ? 'Bu eşleşmeden kazanan çıkmıyor'
    : l && r
      ? `${winnerName} ${Math.abs(l.overall - r.overall)} puan önde`
      : `${winnerName} daha çok başlıkta önde`

  return (
    <>
      {/* ─── Ring ─── */}
      <section ref={arenaRef} aria-label="Karşılaşma" className="scene-dark relative h-[30rem] overflow-hidden rounded-2xl bg-ocean-deep shadow-card sm:h-[40rem]">
        <Corner character={left} side="left" winner={winner} score={l?.overall} onChange={() => setPicking('left')} />
        <Corner character={right} side="right" winner={winner} score={r?.overall} onChange={() => setPicking('right')} />
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <polygon points="57.4,0 58.6,0 42.6,100 41.4,100" fill="rgb(var(--gold))" />
        </svg>
        <p aria-hidden className="absolute left-1/2 top-[42%] z-10 -translate-x-1/2 -translate-y-1/2 -skew-x-[8deg] bg-gold px-3 py-1 text-4xl font-extrabold leading-none tracking-tighter text-ocean-deep sm:px-5 sm:py-2 sm:text-7xl">VS</p>
      </section>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p role="status" className="text-xl font-extrabold text-pirate-text sm:text-2xl">{verdict}</p>
        <div className="flex gap-2">
          <button type="button" onClick={swap} className="btn-ghost gap-2"><ArrowLeftRight aria-hidden className="h-4 w-4" />Yer değiştir</button>
          <button type="button" onClick={shuffle} className="btn-gold gap-2"><Shuffle aria-hidden className="h-4 w-4" />Rastgele</button>
        </div>
      </div>

      {/* ─── Ortadan iki yana çubuklar ─── */}
      <section aria-label="Özellik karşılaştırması" className="mt-10">
        <div className="mb-2 flex justify-between gap-4 text-base font-extrabold sm:text-lg">
          <p className="text-luffy">{shortName(left)}</p>
          <p className="text-right text-sea">{shortName(right)}</p>
        </div>
        <ul>
          {rows.map((row) => {
            const w = compare(row.left, row.right)
            const bar = 'block h-full transition-transform duration-700 ease-out motion-reduce:transition-none'
            return (
              <li key={row.label} className="border-t border-pirate-border py-4">
                <p className="grid grid-cols-[1fr_auto_1fr] items-baseline gap-2">
                  <span className={cn('font-mono text-sm tabular-nums sm:text-lg', w === 'left' ? 'font-bold text-luffy' : 'text-pirate-muted')}>{row.leftText}</span>
                  <span className="text-sm font-semibold text-pirate-text sm:text-base">{row.label}</span>
                  <span className={cn('text-right font-mono text-sm tabular-nums sm:text-lg', w === 'right' ? 'font-bold text-sea' : 'text-pirate-muted')}>{row.rightText}</span>
                </p>
                <span aria-hidden className="mt-2 grid h-3 grid-cols-2 gap-1">
                  <span className="overflow-hidden rounded-l-full bg-ink/10">
                    <span className={cn(bar, 'origin-right rounded-l-full bg-luffy', w === 'right' && 'opacity-45')} style={{ transform: `scaleX(${row.max ? row.left / row.max : 0})` }} />
                  </span>
                  <span className="overflow-hidden rounded-r-full bg-ink/10">
                    <span className={cn(bar, 'origin-left rounded-r-full bg-sea', w === 'left' && 'opacity-45')} style={{ transform: `scaleX(${row.max ? row.right / row.max : 0})` }} />
                  </span>
                </span>
              </li>
            )
          })}
        </ul>
        {!(l && r) && <p className="border-t border-pirate-border pt-4 text-sm text-pirate-muted">Bu ikiliden en az birinin güç puanı henüz yok, bu yüzden yalnız ödül ve teknik sayısı karşılaştırıldı.</p>}
      </section>

      {/* ─── Hazır eşleşmeler ─── */}
      <section className="mt-14 sm:mt-20">
        <h2 className="mb-5 text-2xl font-extrabold text-pirate-text sm:text-3xl">Merak Edilen Eşleşmeler</h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {MATCHUPS.map(([a, b]) => {
            const active = left.slug === a && right.slug === b
            return (
              <button
                key={`${a}-${b}`}
                type="button"
                aria-pressed={active}
                onClick={() => { setPair(a, b); arenaRef.current?.scrollIntoView({ block: 'center' }) }}
                className="scene-dark group relative h-32 overflow-hidden rounded-xl bg-ocean-deep text-left shadow-card sm:h-40"
              >
                <span aria-hidden className="absolute inset-y-0 left-0 right-[42%] [clip-path:polygon(0_0,100%_0,72.4%_100%,0_100%)]"><Image src={getCharacterThumb(a)} alt="" fill sizes="192px" className="object-cover object-top" /></span>
                <span aria-hidden className="absolute inset-y-0 left-[42%] right-0 [clip-path:polygon(27.6%_0,100%_0,100%_100%,0_100%)]"><Image src={getCharacterThumb(b)} alt="" fill sizes="192px" className="object-cover object-top" /></span>
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/30 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex justify-between gap-2 p-3 text-sm font-extrabold leading-tight text-pirate-text sm:p-4 sm:text-base">
                  <span>{shortName(find(a)).split(' ').pop()}</span>
                  <span className="text-right">{shortName(find(b)).split(' ').pop()}</span>
                </span>
                <span aria-hidden className={cn('absolute inset-0 rounded-[inherit] ring-inset', active ? 'ring-[3px] ring-gold' : 'ring-1 ring-ink/10 group-hover:ring-2 group-hover:ring-gold/70')} />
              </button>
            )
          })}
        </div>
      </section>

      {picking && (
        <CharacterPicker
          title={picking === 'left' ? 'Sol köşeyi seç' : 'Sağ köşeyi seç'}
          disabledSlug={picking === 'left' ? right.slug : left.slug}
          onSelect={(c) => { if (picking === 'left') setLeft(c); else setRight(c); setPicking(null) }}
          onClose={() => setPicking(null)}
        />
      )}
    </>
  )
}
