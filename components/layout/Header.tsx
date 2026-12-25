'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion'
import { ChevronDown, Search, Shield } from 'lucide-react'
import Emblem, { emblemFor } from '@/components/brand/Emblem'
import Glide from '@/components/motion/Glide'
import Link from '@/components/ui/Link'
import { usePathname } from 'next/navigation'
import { BrandLockup } from '@/components/brand/CompassMark'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { useAuth } from '@/hooks/useAuth'
import { useSpoilerGate } from '@/hooks/useSpoilerGate'
import { MAIN_LINKS, WIKI_LINKS } from '@/lib/constants/navigation'

const WIKI_HOME = WIKI_LINKS[0]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [wikiOpen, setWikiOpen] = useState(false)
  /** Ansiklopedi menüsünde önizlenen sayfa */
  const [peek, setPeek] = useState<(typeof WIKI_LINKS)[number]>(WIKI_HOME)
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

  const toggleWiki = () => {
    setPeek(WIKI_LINKS.find((l) => pathname.startsWith(l.href)) ?? WIKI_HOME)
    setWikiOpen((v) => !v)
  }
  const close = () => setMenuOpen(false)
  const tool = (event: string) => window.dispatchEvent(new Event(event))
  const iconButton = 'ico flex h-11 w-11 items-center justify-center rounded-full transition-[color,background-color,scale] duration-150 hover:bg-ink/[0.07] hover:text-pirate-text'

  return (
    <>
      <header
        className="header-shell fixed inset-x-0 top-0 z-50"
        data-hidden={hidden && !menuOpen && !wikiOpen ? 'true' : 'false'}
      >
        <div aria-hidden className={`absolute inset-0 bg-ocean-deep transition-opacity duration-300 ${scrolled || menuOpen ? 'opacity-100' : 'opacity-0'}`}>
          <span className="voyage" />
        </div>

        <div className="relative mx-auto flex h-16 max-w-7xl items-center gap-8 px-5 sm:h-20 lg:gap-4 xl:gap-8 sm:px-6">
          <Link href="/" className="brand flex flex-shrink-0 items-center whitespace-nowrap" aria-label="One Piece Hub ana sayfa">
            <BrandLockup markSize={30} size="md" />
          </Link>

          <Glide as="nav" aria-label="Ana gezinme" className="glide-round hidden items-center lg:flex xl:gap-1">
            {MAIN_LINKS.map((link) => {
              const active = pathname.startsWith(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  data-g
                  data-on={active && !wikiOpen}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-3 py-2.5 text-sm xl:px-3.5 font-medium transition-colors duration-150 hover:text-pirate-text ${active ? 'text-pirate-text' : 'text-pirate-muted'}`}
                >
                  {link.label}
                </Link>
              )
            })}
            <div ref={wikiRef} className="relative">
              <button
                type="button"
                data-g
                data-on={wikiOpen || isWikiActive}
                onClick={toggleWiki}
                aria-expanded={wikiOpen}
                className={`flex items-center gap-1 rounded-full px-3 py-2.5 text-sm xl:px-3.5 font-medium transition-colors duration-150 hover:text-pirate-text ${wikiOpen || isWikiActive ? 'text-pirate-text' : 'text-pirate-muted'}`}
              >
                Ansiklopedi
                <ChevronDown aria-hidden className={`h-4 w-4 transition-transform duration-300 ${wikiOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {wikiOpen && (
                  <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="absolute left-1/2 top-full z-10 mt-2 w-[44rem] -translate-x-[62%] xl:-translate-x-1/2">
                    <div className="unroll grid grid-cols-[1fr_15rem] gap-4 rounded-2xl bg-ocean-surface p-4 shadow-float">
                      <Glide className="cascade grid grid-cols-2 content-start gap-x-2">
                        {WIKI_LINKS.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            data-g
                            data-on={pathname.startsWith(link.href)}
                            onClick={() => setWikiOpen(false)}
                            onPointerEnter={() => setPeek(link)}
                            onFocus={() => setPeek(link)}
                            className="rounded-2xl px-4 py-2.5 text-base font-medium text-pirate-text"
                          >
                            {link.label}
                          </Link>
                        ))}
                      </Glide>
                      {/* Üzerine gelinen sayfanın çizimi kendini çizer */}
                      <div aria-hidden className="flex flex-col justify-end overflow-clip rounded-2xl bg-ocean-elevated p-5">
                        <Emblem key={peek.href} name={emblemFor(peek.href)} className="mb-auto h-28 w-28" />
                        <p key={peek.label} className="after-title text-base font-semibold text-pirate-text">{peek.label}<span className="mt-0.5 block text-sm font-normal text-pirate-muted">{peek.desc}</span></p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Glide>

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
              <Link href={user ? '/profile' : '/login'} className="btn-ghost ml-2 !hidden !px-5 !text-sm sm:!inline-flex">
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
              <span aria-hidden className="burger"><i /><i /></span>
            </button>
          </div>
        </div>
      </header>

      {/* Telefon ve tablet menüsü: tam ekran, büyük bağlantılar */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            data-lenis-prevent
            className="menu-open fixed inset-0 z-[45] overflow-y-auto bg-ocean-deep px-5 pb-32 pt-20 sm:px-6 sm:pt-24 lg:hidden"
          >
            <nav aria-label="Menü">
              <ul className="cascade">
                {MAIN_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} onClick={close} aria-current={pathname.startsWith(link.href) ? 'page' : undefined} className="menu-link flex items-center justify-between gap-4 py-2 text-3xl font-bold tracking-[-0.03em] text-pirate-text">
                      {link.label}
                      <Emblem name={emblemFor(link.href)} className="mr-2 h-11 w-11" />
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="cascade mt-8 grid grid-cols-2 gap-x-4 border-t border-ink/10 pt-6">
                {[...WIKI_LINKS, { label: 'Hakkında', href: '/about' }].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} onClick={close} aria-current={pathname.startsWith(link.href) ? 'page' : undefined} className="menu-link block py-2.5 text-base font-medium text-pirate-muted aria-[current]:text-pirate-text">{link.label}</Link>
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
