'use client'

import Image from 'next/image'
import { ChevronDown, Search, X } from 'lucide-react'
import { getCharacterImage } from '@/lib/constants/images'
import { cn } from '@/lib/utils'

export function SearchField({
  value,
  onChange,
  label,
  className,
}: {
  value: string
  onChange: (value: string) => void
  label: string
  className?: string
}) {
  return (
    <div className={cn('relative', className)}>
      <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-pirate-muted" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={label}
        aria-label={label}
        className="h-12 w-full rounded-xl border border-ink/15 bg-ocean-surface pl-12 pr-12 text-base text-pirate-text placeholder:text-pirate-muted focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Aramayı temizle"
          className="absolute right-1 top-1 flex h-10 w-10 items-center justify-center rounded-lg text-pirate-muted transition-colors hover:text-pirate-text"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  )
}

export type FilterOption = { value: string; label: string; count?: number }

/** Tek seçimli süzgeç. Telefonda yana kayar, masaüstünde satıra yayılır. */
export function FilterTabs({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: readonly FilterOption[]
  value: string
  onChange: (value: string) => void
  label: string
  className?: string
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn('-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0', className)}
    >
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={cn(
              'inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors',
              active
                ? 'border-pirate-text bg-pirate-text text-ocean-deep'
                : 'border-ink/15 bg-ocean-surface text-pirate-text hover:border-ink/40',
            )}
          >
            {o.label}
            {o.count !== undefined && (
              <span className={cn('tabular-nums', active ? 'opacity-75' : 'text-pirate-muted')}>{o.count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}

export function ShowMore({ shown, total, noun, onClick }: { shown: number; total: number; noun: string; onClick: () => void }) {
  if (shown >= total) return null
  return (
    <div className="mt-8 flex flex-col items-center gap-3">
      <p className="text-sm tabular-nums text-pirate-muted">
        {total} {noun} içinden {shown} tanesini görüyorsun
      </p>
      <button type="button" onClick={onClick} className="btn-ghost">
        Daha Fazla Göster
        <ChevronDown aria-hidden className="h-4 w-4" />
      </button>
    </div>
  )
}

export function NoResults({ title, onReset }: { title: string; onReset: () => void }) {
  return (
    <div className="flex flex-col items-center gap-5 rounded-3xl bg-ocean-surface px-6 py-10 text-center sm:flex-row sm:justify-center sm:text-left">
      <div className="relative h-40 w-32 shrink-0 -skew-x-6 overflow-hidden rounded-xl">
        <Image src={getCharacterImage('zoro')} alt="" fill sizes="128px" className="scale-110 object-cover object-[50%_8%]" />
      </div>
      <div className="max-w-sm">
        <h3 className="text-xl font-extrabold text-pirate-text">{title}</h3>
        <p className="mt-2 text-sm text-pirate-muted">Zoro da yolunu böyle kaybetmişti. Başka bir kelime dene ya da süzgeçleri temizle.</p>
        <button type="button" onClick={onReset} className="btn-ghost mt-4">
          Süzgeçleri Temizle
        </button>
      </div>
    </div>
  )
}
