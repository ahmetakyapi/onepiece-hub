'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion'
import { ChevronDown, Menu, Search, Shield, X } from 'lucide-react'
import Link from '@/components/ui/Link'
import { usePathname } from 'next/navigation'
import { BrandLockup } from '@/components/brand/CompassMark'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { useAuth } from '@/hooks/useAuth'
import { useSpoilerGate } from '@/hooks/useSpoilerGate'
import { MAIN_LINKS, WIKI_LINKS } from '@/lib/constants/navigation'

const EASE = [0.16, 1, 0.3, 1] as const

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [wikiOpen, setWikiOpen] = useState(false)
  const wikiRef = useRef<HTMLDivElement>(null)
  const { user, logout, loading } = useAuth()
  const { active: spoilerActive } = useSpoilerGate()
  const { scrollY } = useScroll()
  const pathname = usePathname()

  const isWikiActive = WIKI_LINKS.some((link) => pathname.startsWith(link.href))

  /* Aşağı kaydırınca header çekilir, yukarı kaydırınca geri gelir — okuma
     alanı açılır, gezinmek istendiği an hazırdır. Küçük titreşimler (< 6px)
     yok sayılır; menü/dropdown açıkken asla gizlenmez. */
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 20)
    const prev = scrollY.getPrevious() ?? 0
    const delta = latest - prev
    if (Math.abs(delta) < 6) return
    setHidden(delta > 0 && latest > 320)
  })

  useEffect(() => { setHidden(false) }, [pathname])

  // Tam ekran menü açıkken arkadaki sayfa kaymaz
  useEffect(() => {
    if (!menuOpen) return
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])


  // Close wiki dropdown on outside click
  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (wikiRef.current && !wikiRef.current.contains(e.target as Node)) {
        setWikiOpen(false)
      }
    }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])

  // Close mobile menu on route change (escape key)
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setWikiOpen(false)
      }
    }
    document.addEventListener('keydown', fn)
    return () => document.removeEventListener('keydown', fn)
  }, [])

  const close = () => setMenuOpen(false)
  const tool = (event: string) => window.dispatchEvent(new Event(event))
  const iconButton = 'flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-150 hover:bg-ink/[0.07] hover:text-pirate-text'

  return (
    <>
      <header
        className="header-shell fixed inset-x-0 top-0 z-50"
        data-hidden={hidden && !menuOpen && !wikiOpen ? 'true' : 'false'}
      >
        <div aria-hidden className={`absolute inset-0 bg-ocean-deep transition-opacity duration-300 ${scrolled || menuOpen ? 'opacity-100' : 'opacity-0'}`} />

        <div className="relative mx-auto flex h-16 max-w-7xl items-center gap-8 px-5 sm:h-20 sm:px-6">
          <Link href="/" className="flex flex-shrink-0 items-center whitespace-nowrap" aria-label="One Piece Hub ana sayfa">
            <BrandLockup markSize={30} size="md" />
          </Link>

          <nav aria-label="Ana gezinme" className="hidden items-center gap-1 lg:flex">
            {MAIN_LINKS.map((link) => {
              const active = pathname.startsWith(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 hover:text-pirate-text ${active ? 'text-pirate-text' : 'text-pirate-muted'}`}
                >
                  {link.label}
                </Link>
              )
            })}
            <div ref={wikiRef} className="relative">
              <button
                type="button"
                onClick={() => setWikiOpen(!wikiOpen)}
                aria-expanded={wikiOpen}
                className={`flex items-center gap-1 rounded-full px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 hover:text-pirate-text ${wikiOpen || isWikiActive ? 'text-pirate-text' : 'text-pirate-muted'}`}
              >
                Ansiklopedi
                <ChevronDown aria-hidden className={`h-4 w-4 transition-transform duration-200 ${wikiOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {wikiOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: EASE }}
                    className="absolute left-1/2 top-full mt-2 grid w-[30rem] -translate-x-1/2 grid-cols-2 gap-x-2 rounded-3xl bg-ocean-surface p-4 shadow-float"
                  >
                    {WIKI_LINKS.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setWikiOpen(false)}
                        className="rounded-xl px-4 py-2.5 text-base font-medium text-pirate-text transition-colors duration-150 hover:bg-ink/[0.06]"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <div className="ml-auto flex items-center gap-0.5 text-pirate-muted">
            <button type="button" onClick={() => tool('open-command-palette')} aria-label="Ara" className={iconButton}>
              <Search className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => tool('open-spoiler-gate')}
              aria-label="Spoiler Kalkanı"
              className={`${iconButton} hidden sm:flex ${spoilerActive ? 'text-gold' : ''}`}
            >
              <Shield className="h-5 w-5" />
            </button>
            <ThemeToggle className="hidden sm:flex" />
            {!loading && (
              <Link href={user ? '/profile' : '/login'} className="ml-2 hidden h-11 items-center whitespace-nowrap rounded-full bg-ink/[0.08] px-5 text-sm font-semibold text-pirate-text transition-colors duration-150 hover:bg-ink/[0.14] sm:flex">
                <span className="max-w-28 truncate">{user ? user.name || user.username : 'Giriş Yap'}</span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-expanded={menuOpen}
              className={`${iconButton} -mr-2.5 text-pirate-text lg:hidden`}
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Telefon ve tablet menüsü: tam ekran, büyük bağlantılar */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            data-lenis-prevent
            className="fixed inset-0 z-[45] overflow-y-auto bg-ocean-deep px-5 pb-32 pt-20 sm:px-6 sm:pt-24 lg:hidden"
          >
            <nav aria-label="Menü">
              <ul>
                {MAIN_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} onClick={close} className="block py-2.5 text-3xl font-bold tracking-[-0.03em] text-pirate-text">{link.label}</Link>
                  </li>
                ))}
              </ul>
              <ul className="mt-8 grid grid-cols-2 gap-x-4 border-t border-ink/10 pt-6">
                {[...WIKI_LINKS, { label: 'Hakkında', href: '/about' }].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} onClick={close} className="block py-2.5 text-base font-medium text-pirate-muted">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-6 border-t border-ink/10 pt-4">
              <button type="button" onClick={() => { close(); tool('open-spoiler-gate') }} className="flex min-h-12 w-full items-center justify-between text-base font-medium text-pirate-text">
                Spoiler Kalkanı
                <span className="text-sm text-pirate-muted">{spoilerActive ? 'Açık' : 'Kapalı'}</span>
              </button>
              <ThemeToggle variant="row" />
              {user ? (
                <>
                  <Link href="/profile" onClick={close} className="flex min-h-12 items-center text-base font-medium text-pirate-text">{user.name || user.username}</Link>
                  <button type="button" onClick={() => { logout(); close() }} className="flex min-h-12 items-center text-base font-medium text-luffy">Çıkış Yap</button>
                </>
              ) : (
                <Link href="/login" onClick={close} className="btn-gold mt-4 w-full">Giriş Yap</Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
