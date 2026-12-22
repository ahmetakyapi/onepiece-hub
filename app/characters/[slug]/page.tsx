import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { CHARACTERS, getCharacterBySlug } from '@/lib/constants/characters'
import CharacterDetailClient from '@/components/characters/CharacterDetail'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return CHARACTERS.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const char = getCharacterBySlug(slug)
  if (!char) return { title: 'Karakter Bulunamadı' }
  return {
    title: char.name,
    description: char.description,
  }
}

export default async function CharacterDetailPage({ params }: Props) {
  const { slug } = await params
  const char = getCharacterBySlug(slug)
  if (!char) notFound()

  return <CharacterDetailClient character={char} />
}
