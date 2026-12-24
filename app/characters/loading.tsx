import { Skeleton } from '@/components/ui/Skeleton'

export default function CharactersLoading() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Skeleton className="mb-10 h-[25rem] w-full rounded-3xl sm:mb-14 md:h-[27rem]" />
        <Skeleton className="mb-6 h-12 w-64" />
        <Skeleton className="mb-4 h-12 w-full rounded-xl" />
        <Skeleton className="mb-10 h-11 w-full rounded-full" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {Array.from({ length: 12 }).map((_, i) => <Skeleton key={i} className="aspect-[3/4] w-full rounded-xl" />)}
        </div>
      </div>
    </main>
  )
}
