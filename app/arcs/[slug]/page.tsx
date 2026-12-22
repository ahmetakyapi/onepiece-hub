import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { getArcBySlug, ARCS } from '@/lib/constants/arcs'
import ArcDetailClient from '@/components/arcs/ArcDetail'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return ARCS.map((arc) => ({ slug: arc.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const arc = getArcBySlug(slug)
  if (!arc) return { title: 'Arc Bulunamadı' }
  return {
    title: arc.name,
    description: arc.summary,
  }
}

export default async function ArcDetailPage({ params }: Props) {
  const { slug } = await params
  const arc = getArcBySlug(slug)
  if (!arc) notFound()

  return <ArcDetailClient arc={arc} />
}
