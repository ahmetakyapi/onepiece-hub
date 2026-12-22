import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { DEVIL_FRUITS, getDevilFruitBySlug } from '@/lib/constants/devil-fruits'
import DevilFruitDetailClient from '@/components/devil-fruits/DevilFruitDetail'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return DEVIL_FRUITS.map((df) => ({ slug: df.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const df = getDevilFruitBySlug(slug)
  if (!df) return { title: 'Şeytan Meyvesi Bulunamadı' }
  return {
    title: `${df.name} - Şeytan Meyvesi`,
    description: df.description,
  }
}

export default async function DevilFruitDetailPage({ params }: Props) {
  const { slug } = await params
  const df = getDevilFruitBySlug(slug)
  if (!df) notFound()

  return <DevilFruitDetailClient fruit={df} />
}
