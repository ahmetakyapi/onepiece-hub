import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'İzleme Rehberi',
  description: 'One Piece\'e nereden başlanır? Filler\'sız izleme sırası, Netflix dizisinden sonra devam noktası ve saga saga rota.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
