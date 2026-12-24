import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Profil',
  description: 'İzleme geçmişin, quiz skorların, favorilerin ve rozetlerin.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
