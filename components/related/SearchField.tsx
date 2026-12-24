import { Search } from 'lucide-react'

type Props = {
  value: string
  onChange: (value: string) => void
  label: string
  autoFocus?: boolean
}

export default function SearchField({ value, onChange, label, autoFocus }: Props) {
  return (
    <div className="relative min-w-0 flex-1">
      <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-pirate-muted" />
      <input
        type="search"
        autoFocus={autoFocus}
        placeholder={label}
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full rounded-xl border border-pirate-border bg-ocean-surface pl-12 pr-4 text-base text-pirate-text placeholder:text-pirate-muted focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
      />
    </div>
  )
}
