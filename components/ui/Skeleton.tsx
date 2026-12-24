import { cn } from '@/lib/utils'

/** Yüklenirken yer tutan blok. `ink` tonu iki temada da zeminden ayrışır. */
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('skeleton-shimmer rounded-[1.25rem] bg-ink/[0.07]', className)} />
}

/** Liste sayfası iskeleti: başlık, tek cümle, süzgeç satırı, görsel ızgarası */
export function SkeletonListPage({ grid, image, count = 8 }: { grid: string; image: string; count?: number }) {
  return (
    <main className="page" aria-busy="true">
      <span role="status" className="sr-only">Sayfa yükleniyor</span>
      <Skeleton className="h-12 w-64 rounded-xl sm:h-16" />
      <Skeleton className="mt-5 h-6 w-full max-w-sm rounded-lg" />
      <Skeleton className="mt-12 h-12 w-full max-w-md rounded-full" />
      <div className={cn('mt-10 grid gap-x-4 gap-y-10 sm:gap-x-6', grid)}>
        {Array.from({ length: count }, (_, i) => (
          <div key={i}>
            <Skeleton className={image} />
            <Skeleton className="mt-4 h-5 w-2/3 rounded-md" />
          </div>
        ))}
      </div>
    </main>
  )
}
