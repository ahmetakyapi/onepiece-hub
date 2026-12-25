'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Emblem from '@/components/brand/Emblem'
import Link from '@/components/ui/Link'
import CharacterPicker from '@/components/vs/CharacterPicker'
import { ROSTER, STAT_KEYS, getFighter, shortName, statLabel } from '@/components/power/roster'
import { bountyLabel, bountyValue } from '@/components/related/format'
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
const compare = (l: number, r: number): Winner => (l > r ? 'left' : r > l ? 'right' : 'tie')

/** İki tarafın ölçülebilen bütün satırları. Güç verisi yoksa o satırlar gelmez. */
function buildRows(left: Character, right: Character): Row[] {
  const l = getFighter(left.slug)?.power
  const r = getFighter(right.slug)?.power
  const stats: Row[] = l && r
    ? [
        { label: 'Genel Güç', left: l.overall, right: r.overall, leftText: String(l.overall), rightText: String(r.overall), max: 100 },
        ...STAT_KEYS.map((key) => ({
          label: statLabel(key), left: l.stats[key], right: r.stats[key],
          leftText: String(l.stats[key] || 'Yok'), rightText: String(r.stats[key] || 'Yok'), max: 100,
        })),
      ]
    : []
  const lb = bountyValue(left.bounty)
  const rb = bountyValue(right.bounty)
  const bounty: Row[] = lb || rb
    ? [{ label: 'Ödül', left: lb, right: rb, leftText: bountyLabel(left.bounty) || 'Yok', rightText: bountyLabel(right.bounty) || 'Yok', max: Math.max(lb, rb) }]
    : []
  const abilities: Row = {
    label: 'Bilinen Teknik', left: left.abilities.length, right: right.abilities.length,
    leftText: String(left.abilities.length), rightText: String(right.abilities.length), max: Math.max(left.abilities.length, right.abilities.length),
  }
  return [...stats, ...bounty, abilities]
}

/** Portre, ad, değiştir. Yeni seçilen kendi köşesinden girer, öndeki altın çerçeve alır. */
function Contender({ character, side, leads, onChange }: { character: Character; side: Side; leads: boolean; onChange: () => void }) {
  const name = shortName(character)
  return (
    <div className={cn('card enter-side self-start', leads && 'shine !shadow-[0_0_0_4px_rgb(var(--sun))]')} style={{ '--from': side === 'left' ? '-60%' : '60%' } as React.CSSProperties}>
      <div className="still aspect-[4/5]">
        <Image src={getCharacterImage(character.slug)} alt="" fill priority sizes="(min-width: 1024px) 340px, 50vw" className="object-top" />
      </div>
      <div className="card-body">
      <h2 className="text-lg font-bold leading-snug text-pirate-text sm:text-2xl">
        <Link href={`/characters/${character.slug}`} className="hover:underline hover:decoration-ink/30 hover:underline-offset-4">{name}</Link>
      </h2>
      <button type="button" onClick={onChange} aria-label={`${name} yerine başka karakter seç`} className="btn-ghost mt-3">Değiştir</button>
      </div>
    </div>
  )
}

/** Önde olan altın, geride kalan nötr. */
function Bar({ row, side }: { row: Row; side: Side }) {
  const leads = compare(row.left, row.right) === side
  return (
    <span className={cn('flex h-2 overflow-hidden rounded-full bg-ink/10', side === 'left' && 'justify-end')}>
      <span
        className={cn('grow-now h-full rounded-full transition-[width] duration-700 ease-out', leads ? 'bg-sun' : 'bg-pirate-dim')}
        style={{ width: `${row.max ? (row[side] / row.max) * 100 : 0}%`, '--at': side === 'left' ? '100%' : '0%' } as React.CSSProperties}
      />
    </span>
  )
}

export default function VersusClient() {
  const [left, setLeft] = useState<Character>(() => find('luffy'))
  const [right, setRight] = useState<Character>(() => find('kaido'))
  const [picking, setPicking] = useState<Side | null>(null)
  const resultRef = useRef<HTMLElement>(null)

  const rows = buildRows(left, right)
  const l = getFighter(left.slug)?.power
  const r = getFighter(right.slug)?.power
  /* Genel güç varsa o belirler; yoksa satırların çoğunluğu */
  const winner = l && r
    ? compare(l.overall, r.overall)
    : compare(rows.filter((row) => row.left > row.right).length, rows.filter((row) => row.right > row.left).length)
  const winnerName = shortName(winner === 'left' ? left : right)
  const verdict = winner === 'tie' ? 'Berabere' : `${winnerName} Önde`

  const setPair = (a: string, b: string) => { setLeft(find(a)); setRight(find(b)) }
  const shuffle = () => {
    const pool = ROSTER.map((f) => f.character.slug)
    const first = Math.floor(Math.random() * pool.length)
    const second = (first + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length
    setPair(pool[first], pool[second])
  }

  return (
    <>
      <section
        ref={resultRef}
        aria-label="Karşılaştırma"
        className="grid scroll-mt-24 grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-x-12"
      >
        <Contender key={`l-${left.slug}`} character={left} side="left" leads={winner === 'left'} onChange={() => setPicking('left')} />
        <div className="order-last col-span-2 lg:order-none lg:col-span-1">
          <Emblem key={`${left.slug}-${right.slug}`} name="swords" className="mx-auto mb-3 h-16 w-16" />
          <p role="status" className="text-center text-2xl font-bold text-pirate-text sm:text-[2rem] sm:leading-tight">{verdict}</p>
          <ul className="mt-6 space-y-4 lg:mt-7">
            {rows.map((row) => {
              const lead = compare(row.left, row.right)
              return (
                <li key={row.label}>
                  <p className="grid grid-cols-[1fr_auto_1fr] items-baseline gap-3 text-base tabular-nums">
                    <span className={lead === 'left' ? 'font-semibold text-pirate-text' : 'text-pirate-muted'}>{row.leftText}</span>
                    <span className="text-sm text-pirate-muted">{row.label}</span>
                    <span className={cn('text-right', lead === 'right' ? 'font-semibold text-pirate-text' : 'text-pirate-muted')}>{row.rightText}</span>
                  </p>
                  <span aria-hidden className="mt-1.5 grid grid-cols-2 gap-1.5">
                    <Bar row={row} side="left" />
                    <Bar row={row} side="right" />
                  </span>
                </li>
              )
            })}
          </ul>
          {!(l && r) && <p className="mt-6 text-sm text-pirate-muted">Güç puanı eksik olduğu için yalnız eldeki bilgiler karşılaştırıldı.</p>}
        </div>
        <Contender key={`r-${right.slug}`} character={right} side="right" leads={winner === 'right'} onChange={() => setPicking('right')} />
      </section>

      <section aria-labelledby="hazir" className="mt-20 sm:mt-28">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="hazir" className="text-2xl font-bold text-pirate-text sm:text-[2rem]">Merak Edilen Eşleşmeler</h2>
          <button type="button" onClick={shuffle} className="btn-ghost">Rastgele Eşleştir</button>
        </div>
        <ul className="fx-sides mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {MATCHUPS.map(([a, b]) => (
            <li key={`${a}-${b}`}>
              <button
                type="button"
                aria-pressed={left.slug === a && right.slug === b}
                onClick={() => { setPair(a, b); resultRef.current?.scrollIntoView({ block: 'start' }) }}
                className="card flex h-full w-full items-center gap-4 p-4 text-left"
              >
                <span aria-hidden className="flex flex-shrink-0 gap-2">
                  {[a, b].map((slug) => (
                    <Image key={slug} src={getCharacterThumb(slug)} alt="" width={64} height={64} className="h-16 w-16 rounded-xl object-cover object-top" />
                  ))}
                </span>
                <span className="min-w-0 text-base font-semibold">{shortName(find(a))} ve {shortName(find(b))}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {picking && (
        <CharacterPicker
          title="Karakter Seç"
          disabledSlug={picking === 'left' ? right.slug : left.slug}
          onSelect={(c) => { if (picking === 'left') setLeft(c); else setRight(c); setPicking(null) }}
          onClose={() => setPicking(null)}
        />
      )}
    </>
  )
}
