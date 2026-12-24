import { cn } from '@/lib/utils'

type Props = {
  active: boolean
  onClick: () => void
  label: string
  count?: number
  className?: string
}

/** Süzgeç düğmesi: 44px dokunma hedefi, seçili hâli dolu. */
export default function FilterChip({ active, onClick, label, count, className }: Props) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'inline-flex h-11 flex-shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-colors duration-200',
        active
          ? 'border-pirate-text bg-pirate-text text-ocean-deep'
          : 'border-pirate-border bg-ocean-surface text-pirate-text hover:border-pirate-muted',
        className,
      )}
    >
      {label}
      {count !== undefined && (
        <span className={cn('font-mono text-xs tabular-nums', active ? 'text-ocean-deep/80' : 'text-pirate-muted')}>{count}</span>
      )}
    </button>
  )
}

/** Telefonda yana kayan, geniş ekranda alt satıra geçen süzgeç şeridi. */
export function FilterRail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div
      role="group"
      aria-label={label}
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
    >
      {children}
    </div>
  )
}
