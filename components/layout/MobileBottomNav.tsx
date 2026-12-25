'use client'

import Link from '@/components/ui/Link'
import Glide from '@/components/motion/Glide'
import { usePathname } from 'next/navigation'
import { Compass, Home, Map, User, Users } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'

/* Her sayfa bir sekmeye ait: sayfa hangisindeyse o sekme seçili kalır */
const TABS = [
  { href: '/', icon: Home, label: 'Ana Sayfa', owns: [''] },
  { href: '/arcs', icon: Map, label: "Arc'lar", owns: ['arcs', 'sagas', 'guide'] },
  { href: '/characters', icon: Users, label: 'Karakter', owns: ['characters', 'crews'] },
  { href: '/explore', icon: Compass, label: 'Keşfet', owns: null },
]
const ACCOUNT = ['login', 'profile']

function ownerOf(pathname: string) {
  const root = pathname.split('/')[1] ?? ''
  if (ACCOUNT.includes(root)) return null
  return (TABS.find((t) => t.owns?.includes(root)) ?? TABS[3]).href
}

export default function MobileBottomNav() {
  const pathname = usePathname()
  const { user } = useAuth()

  const profileHref = user ? '/profile' : '/login'

  const owner = ownerOf(pathname)
  const tabs = [...TABS, { href: profileHref, icon: User, label: user ? 'Profil' : 'Giriş' }]

  return (
    <nav
      aria-label="Mobil gezinme"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-ocean-deep md:hidden"
      style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 0.25rem)' }}
    >
      <Glide follow={false} className="dock flex items-center justify-around px-1 py-1">
        {tabs.map(({ href, icon: Icon, label }) => {
          const active = href === (owner ?? profileHref)
          return (
            <Link
              key={href}
              href={href}
              data-g
              data-on={active}
              aria-current={active ? (pathname === href ? 'page' : 'true') : undefined}
              className={`flex min-h-[3.25rem] flex-1 flex-col items-center justify-center gap-1 text-xs transition-colors ${active ? 'font-semibold text-pirate-text' : 'font-medium text-pirate-muted'}`}
            >
              <Icon aria-hidden className="h-5 w-5" strokeWidth={active ? 2.4 : 1.8} />
              {label}
            </Link>
          )
        })}
      </Glide>
    </nav>
  )
}
