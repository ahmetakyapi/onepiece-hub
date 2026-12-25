import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  value: string
  onChange: (value: string) => void
  label: string
  autoFocus?: boolean
  className?: string
}

export default function SearchField({ value, onChange, label, autoFocus, className }: Props) {
  return (
    <div className={cn('field relative min-w-0 flex-1 sm:max-w-md', className)}>
      <Search aria-hidden className="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-pirate-muted" />
      <input
        type="search"
        autoFocus={autoFocus}
        placeholder={label}
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full rounded-full bg-ocean-surface pl-12 pr-5 text-base text-pirate-text placeholder:text-pirate-muted focus:outline-none focus:ring-2 focus:ring-sun/60 transition-[background-color,box-shadow] duration-200 hover:bg-ocean-elevated"
      />
    </div>
  )
}
