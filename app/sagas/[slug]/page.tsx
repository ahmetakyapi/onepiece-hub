import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SAGAS } from '@/lib/constants/sagas'
import { getArcBySlug } from '@/lib/constants/arcs'
import { CHARACTERS } from '@/lib/constants/characters'
import { SAGA_META } from '@/lib/constants/saga-meta'
import SagaDetail from '@/components/sagas/SagaDetail'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return SAGAS.map((saga) => ({ slug: saga.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const saga = SAGAS.find((s) => s.slug === slug)
  if (!saga) return { title: 'Saga Bulunamadı' }

  const meta = SAGA_META[slug]
  return {
    title: `${saga.name} Saga`,
    description: meta?.description ?? `${saga.name} sagası, arc'lar ve karakterler.`,
  }
}

export default async function SagaPage({ params }: Props) {
  const { slug } = await params
  const saga = SAGAS.find((s) => s.slug === slug)
  if (!saga) notFound()

  const arcs = saga.arcs.flatMap((arcSlug) => getArcBySlug(arcSlug) ?? [])
  const index = SAGAS.indexOf(saga)

  return (
    <SagaDetail
      saga={saga}
      arcs={arcs}
      debuts={CHARACTERS.filter((c) => saga.arcs.includes(c.firstArc))}
      prev={SAGAS[index - 1]}
      next={SAGAS[index + 1]}
    />
  )
}
