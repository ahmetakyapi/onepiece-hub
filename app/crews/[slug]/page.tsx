import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { CREWS, getCrewBySlug } from '@/lib/constants/crews'
import CrewDetailClient from '@/components/crews/CrewDetail'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return CREWS.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const crew = getCrewBySlug(slug)
  if (!crew) return { title: 'Mürettebat Bulunamadı' }
  return {
    title: `${crew.name}`,
    description: crew.description,
  }
}

export default async function CrewDetailPage({ params }: Props) {
  const { slug } = await params
  const crew = getCrewBySlug(slug)
  if (!crew) notFound()

  return <CrewDetailClient crew={crew} />
}
