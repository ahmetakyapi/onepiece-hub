'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'

export type Wanted = { slug: string; name: string; bounty: string; amount: number; image: string; thumb: string }

/* Sıralamada gezdikçe çividen yeni afiş düşer. Satıra gelmek ya da
   odaklanmak afişi değiştirir, tıklamak karaktere götürür. */
export default function BountyTheatre({ list, children }: { list: Wanted[]; children: React.ReactNode }) {
  const [active, setActive] = useState(list.length - 1)
  const w = list[active]
  const top = list[0].amount

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-24">
      <Link
        key={w.slug}
        href={`/characters/${w.slug}`}
        aria-label={`${w.name}, ödül ${w.bounty} Berry`}
        className="poster-paper pinned pinned-new mx-auto block w-full max-w-[19rem] rounded-sm p-4 pt-6 lg:max-w-none lg:p-5 lg:pt-7"
      >
        <p className="pb-2 text-center text-5xl font-extrabold tracking-[0.08em] lg:text-6xl">WANTED</p>
        <div className="relative aspect-[4/4.2] overflow-hidden border-2 border-current/60">
          <Image src={w.image} alt="" fill sizes="384px" className="object-cover object-top sepia-[0.35]" />
        </div>
        <p className="mt-3 text-center text-sm font-bold tracking-wide">DEAD OR ALIVE</p>
        <p className="truncate text-center text-2xl font-extrabold leading-tight lg:text-3xl">{w.name}</p>
        <p className="mt-1 text-center text-xl font-extrabold tabular-nums lg:text-2xl">{w.bounty}</p>
      </Link>
      <div className="min-w-0">
        {children}
        <ol className="fx-sides mt-8 space-y-3">
          {list.map((e, i) => (
            <li key={e.slug}>
              <Link
                href={`/characters/${e.slug}`}
                aria-current={i === active ? 'true' : undefined}
                onPointerEnter={(ev) => { if (ev.pointerType === 'mouse') setActive(i) }}
                onFocus={() => setActive(i)}
                className="card flex items-center gap-4 p-3 pr-5"
              >
                <Image src={e.thumb} alt="" width={56} height={56} className="h-14 w-14 flex-shrink-0 rounded-xl object-cover object-top" />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-4">
                    <span className="truncate text-lg font-semibold">{e.name}</span>
                    <span className="text-base tabular-nums text-pirate-muted">{e.bounty}</span>
                  </span>
                  <span aria-hidden className="mt-2 block h-1 rounded-full bg-ink/10">
                    <span className="fx-bar block h-full rounded-full bg-sun" style={{ width: `${(e.amount / top) * 100}%` }} />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
