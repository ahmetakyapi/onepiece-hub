import { SkeletonListPage } from '@/components/ui/Skeleton'

export default function Loading() {
  return <SkeletonListPage grid="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" image="aspect-[4/5]" count={10} />
}
