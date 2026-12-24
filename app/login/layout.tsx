import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Giriş Yap',
  description: 'One Piece Hub hesabına giriş yap; izleme ilerlemen, quiz skorların ve rozetlerin her cihazda yanında olsun.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
