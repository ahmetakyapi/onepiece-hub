import { cn } from '@/lib/utils'

/** Eğik dilimli seviye göstergesi. `tone` dolu dilimin zemin sınıfıdır. */
export default function Meter({
  label,
  value,
  max = 5,
  tone = 'bg-gold',
  className,
}: {
  label: string
  value: number
  max?: number
  tone?: string
  className?: string
}) {
  return (
    <span role="img" aria-label={`${label}: ${value}/${max}`} className={cn('inline-flex gap-1', className)}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={cn('h-2.5 w-3 -skew-x-12 rounded-[2px]', i < value ? tone : 'bg-ink/15')} />
      ))}
    </span>
  )
}
