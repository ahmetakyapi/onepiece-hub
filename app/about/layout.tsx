import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hakkında',
  description: 'One Piece Hub, One Piece\'i Türkçe ve filler\'sız izlemek isteyenler için hazırlanmış, kâr amacı gütmeyen bir hayran projesi.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
