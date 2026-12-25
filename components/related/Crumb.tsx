import { ArrowLeft } from 'lucide-react'
import Link from '@/components/ui/Link'

/** Detay sayfasından listesine dönen bağlantı. */
export default function Crumb({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="crumb gap-2"><ArrowLeft aria-hidden className="h-4 w-4" />{children}</Link>
}
