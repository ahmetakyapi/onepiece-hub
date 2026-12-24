import { Skeleton, SkeletonPageHero } from '@/components/ui/Skeleton'

export default function ArcsLoading() {
  return (
    <main className="relative min-h-screen pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SkeletonPageHero />
        <Skeleton className="mb-10 h-14 w-full rounded-2xl" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-80 rounded-2xl" />)}
        </div>
      </div>
    </main>
  )
}
