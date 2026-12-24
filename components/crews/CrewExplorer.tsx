'use client'

import { useMemo, useState } from 'react'
import CrewCard from '@/components/crews/CrewCard'
import FilterChip, { FilterRail } from '@/components/related/FilterChip'
import { CREWS, CREW_TYPE_LABELS } from '@/lib/constants/crews'
import type { Crew } from '@/types'

const TYPES = [...new Set(CREWS.map((c) => c.type))].map((type) => ({
  type,
  label: CREW_TYPE_LABELS[type],
  count: CREWS.filter((c) => c.type === type).length,
}))

/* Manga sayfası düzeni: satırlar iki geniş, üç dar kareyle dönüşümlü.
   Hiçbir satır tek kareye kalmaz (tek sonuç hariç, o tam genişlik). */
const SPANS: Record<number, string> = { 1: 'lg:col-span-6', 2: 'lg:col-span-3', 3: 'lg:col-span-2' }

function toRows(count: number): number[] {
  const rows: number[] = []
  let left = count
  let size = 2
  while (left > 0) {
    let take = Math.min(size, left)
    if (left - take === 1) take = take === 2 ? 3 : 2
    rows.push(take)
    left -= take
    size = take === 2 ? 3 : 2
  }
  return rows
}

export default function CrewExplorer() {
  const [type, setType] = useState<Crew['type'] | null>(null)
  const filtered = useMemo(() => (type ? CREWS.filter((c) => c.type === type) : CREWS), [type])
  const rowSizes = useMemo(() => toRows(filtered.length).flatMap((n) => Array.from({ length: n }, () => n)), [filtered])

  return (
    <>
      <FilterRail label="Topluluk türü süzgeci">
        <FilterChip active={!type} onClick={() => setType(null)} label="Tümü" count={CREWS.length} />
        {TYPES.map((t) => (
          <FilterChip key={t.type} active={type === t.type} onClick={() => setType(type === t.type ? null : t.type)} label={t.label} count={t.count} />
        ))}
      </FilterRail>
      <p role="status" className="mb-4 mt-6 text-sm text-pirate-muted">
        <strong className="font-bold text-pirate-text">{filtered.length}</strong> topluluk
      </p>
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6">
        {filtered.map((crew, i) => (
          <CrewCard key={crew.slug} crew={crew} wide={rowSizes[i] < 3} className={`sm:last:odd:col-span-2 ${SPANS[rowSizes[i]]} ${rowSizes[i] === 3 ? 'lg:last:odd:col-span-2' : 'lg:last:odd:col-span-3'} ${filtered.length === 1 ? 'lg:last:odd:col-span-6' : ''}`} />
        ))}
      </div>
    </>
  )
}
