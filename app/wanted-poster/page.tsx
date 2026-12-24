import type { Metadata } from 'next'
import WantedPosterCreator from '@/components/wanted-poster/WantedPosterCreator'

export const metadata: Metadata = {
  title: 'Wanted Poster',
  description: 'Kendi One Piece ödül afişini hazırla: karakter seç ya da fotoğrafını koy, ödülünü belirle, PNG olarak indir.',
}

export default function WantedPosterPage() {
  return <WantedPosterCreator />
}
