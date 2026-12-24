import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  active: boolean
  onClick: () => void
  label: string
  count?: number
  className?: string
}

/** Süzgeç sekmesi: çerçevesiz yazı, seçili olan tek zemin taşır. 44px hedef. */
export default function FilterChip({ active, onClick, label, count, className }: Props) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'inline-flex h-11 flex-shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors duration-150',
        active ? 'bg-ink/10 text-pirate-text' : 'text-pirate-muted hover:text-pirate-text',
        className,
      )}
    >
      {label}
      {count !== undefined && <span className="font-medium tabular-nums text-pirate-muted">{count}</span>}
    </button>
  )
}

/** Yana kayan süzgeç satırı. İkinci satıra geçmez: 6'dan çok seçenekte
 *  bunun yerine `FilterSelect` kullan. */
export function FilterRail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className="-mx-4 flex gap-1 overflow-x-auto px-4 [scrollbar-width:none] sm:-mx-4 [&::-webkit-scrollbar]:hidden">
      {children}
    </div>
  )
}

export type SelectOption = { value: string; label: string }

/** Çok seçenekli süzgeç ve sıralama: yerel `<select>`, tek satır yer kaplar. */
export function FilterSelect({ label, value, onChange, options, className }: {
  label: string
  value: string
  onChange: (value: string) => void
  options: readonly SelectOption[]
  className?: string
}) {
  return (
    <span className={cn('relative inline-flex min-w-0', className)}>
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full min-w-0 cursor-pointer appearance-none truncate rounded-full bg-ocean-surface pl-5 pr-11 text-sm font-semibold text-pirate-text outline-offset-2 transition-colors duration-150 hover:bg-ocean-elevated"
      >
        {options.map((o) => <option key={o.value} value={o.value} className="bg-ocean-surface text-pirate-text">{o.label}</option>)}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-pirate-muted" />
    </span>
  )
}
