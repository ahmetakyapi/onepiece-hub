'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion'
// motion used for dropdown/drawer animations, not header element itself
import {
  Menu, X, BookOpen, LogOut, User,
  ChevronDown, Search, Shield,
} from 'lucide-react'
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
  const [hovered, setHovered] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [wikiOpen, setWikiOpen] = useState(false)
  const [isMac, setIsMac] = useState(true)
  const wikiRef = useRef<HTMLDivElement>(null)
  const { user, logout, loading } = useAuth()
  const { active: spoilerActive } = useSpoilerGate()
  const { scrollY } = useScroll()
  const pathname = usePathname()

  /* Ana sayfanın hero'su iki temada da koyu; üstündeyken header da koyu sahne */
  const overHero = pathname === '/' && !scrolled

  const isWikiActive = WIKI_LINKS.some((link) => pathname.startsWith(link.href))

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent))
  }, [])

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

  return (
    <>
      {/* ── Desktop Header ───────────────────────────────────────── */}
      <header
        className={`header-shell fixed inset-x-0 top-0 z-50 ${overHero ? 'scene-dark' : ''}`}
        data-hidden={hidden && !menuOpen && !wikiOpen ? 'true' : 'false'}
      >
        {/* Blur backdrop that grows on scroll — zemin token'lı, temayla döner */}
        <div
          className={`absolute inset-0 transition-all duration-500 ${
            scrolled ? 'bg-ocean-deep/[0.92]' : 'bg-ocean-deep/0'
          }`}
          style={{
            backdropFilter: scrolled ? 'blur(12px)' : 'blur(0px)',
            WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'blur(0px)',
          }}
        />

        {/* Bottom border that fades in */}
        <div
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent transition-opacity duration-500"
          style={{ opacity: scrolled ? 1 : 0 }}
        />

        {/* Kaydırınca küçülür — üstte ferah, okurken yer açar */}
        <div
          className={`relative mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 transition-[height] duration-500 ease-expo-out ${
            scrolled ? 'h-16 sm:h-[4.5rem]' : 'h-20 sm:h-24'
          }`}
        >
          {/* Logo — pusula işareti + wordmark */}
          <Link href="/" className="group relative flex flex-shrink-0 items-center whitespace-nowrap" aria-label="One Piece Hub ana sayfa">
            <BrandLockup
              markSize={scrolled ? 30 : 38}
              size="md"
              className="transition-all duration-500 ease-expo-out group-hover:opacity-90"
            />
          </Link>

          {/* Desktop nav — floating pill style */}
          <nav className="hidden items-center xl:flex">
            {/* Nav pill container */}
            <div
              className="flex items-center gap-0.5 rounded-full border border-ink/[0.06] bg-ink/[0.03] px-1 py-1 backdrop-blur-sm"
              onMouseLeave={() => setHovered(null)}
            >
              {MAIN_LINKS.map((link) => {
                const isActive = pathname.startsWith(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onMouseEnter={() => setHovered(link.href)}
                    className={`group relative flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                      isActive ? 'text-gold' : 'text-pirate-text/80 hover:text-pirate-text'
                    }`}
                  >
                    {/* Hover zemini linkten linke kayar; aktif zemin rotayla taşınır */}
                    {hovered === link.href && (
                      <motion.span
                        layoutId="nav-hover"
                        className="absolute inset-0 rounded-full bg-ink/[0.06]"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-gold/[0.1] ring-1 ring-inset ring-gold/20"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="roll-text relative" data-text={link.label}>
                      <span>{link.label}</span>
                    </span>
                  </Link>
                )
              })}

              {/* Wiki dropdown */}
              <div ref={wikiRef} className="relative">
                <button
                  onClick={() => setWikiOpen(!wikiOpen)}
                  onMouseEnter={() => setHovered(null)}
                  className={`group flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                    wikiOpen
                      ? 'bg-ink/[0.08] text-pirate-text'
                      : isWikiActive
                        ? 'bg-gold/[0.1] text-gold'
                        : 'text-pirate-text/80 hover:bg-ink/[0.06] hover:text-pirate-text'
                  }`}
                >
                  Wiki
                  <ChevronDown className={`h-3 w-3 opacity-50 transition-transform duration-300 ${wikiOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {wikiOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.2, ease: EASE }}
                      className="absolute right-0 top-full border border-pirate-border/40 bg-ocean-elevated shadow-2xl mt-3 w-[38rem] overflow-hidden rounded-2xl p-3"
                    >
                      <div className="grid grid-cols-2 gap-1">
                      {WIKI_LINKS.map((link, i) => (
                        <motion.div
                          key={link.href}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.03, duration: 0.2 }}
                        >
                          <Link
                            href={link.href}
                            onClick={() => setWikiOpen(false)}
                            className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-200 hover:bg-ink/[0.04]"
                          >
                            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gold/[0.08] transition-colors group-hover:bg-gold/[0.12]">
                              <link.icon className="h-5 w-5 text-gold" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-pirate-text transition-colors group-hover:text-pirate-text">
                                {link.label}
                              </p>
                              <p className="text-xs text-pirate-muted">{link.desc}</p>
                            </div>
                          </Link>
                        </motion.div>
                      ))}

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </nav>

          {/* Right side — search + auth + mobile */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-command-palette'))}
              className="group hidden h-9 items-center gap-2 rounded-xl border border-pirate-border/30 bg-ocean-surface/40 pl-3 pr-2 text-xs text-pirate-muted transition-all duration-200 hover:border-gold/25 hover:bg-gold/[0.06] hover:text-gold sm:flex"
              title={isMac ? 'Ara (⌘K)' : 'Ara (Ctrl+K)'}
            >
              <Search className="h-3.5 w-3.5" />
              <span>Ara</span>
              <kbd className="ml-1 hidden rounded border border-pirate-border/40 bg-ocean-deep/50 px-1.5 py-0.5 text-xs font-bold tracking-wider xl:inline">
                {isMac ? '⌘K' : 'Ctrl+K'}
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-spoiler-gate'))}
              className={`hidden h-9 w-9 items-center justify-center rounded-xl border transition-colors sm:flex ${
                spoilerActive ? 'border-gold/40 bg-gold/10 text-gold' : 'border-pirate-border/30 bg-ocean-surface/40 text-pirate-muted hover:border-gold/25 hover:text-gold'
              }`}
              aria-label="Spoiler kalkanı"
              title="Spoiler kalkanı"
            >
              <Shield className="h-4 w-4" />
            </button>
            <ThemeToggle className="hidden sm:flex" />
            {!loading && (
              user ? (
                <div className="hidden items-center gap-2 sm:flex">
                  <Link
                    href="/profile"
                    className="group flex items-center gap-2 rounded-full border border-ink/[0.08] bg-ink/[0.03] px-4 py-2 text-sm font-semibold text-pirate-text transition-all duration-300 hover:border-gold/20 hover:bg-gold/[0.06] hover:text-gold"
                  >
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gold/15">
                      <User className="h-3 w-3 text-gold" />
                    </div>
                    <span className="max-w-28 truncate">{user.name || user.username}</span>
                  </Link>
                  <button
                    onClick={logout}
                    className="hidden h-9 w-9 items-center justify-center rounded-full border border-luffy/20 bg-luffy/[0.06] text-luffy transition-all duration-200 hover:bg-luffy/15 hover:border-luffy/40 xl:flex"
                    title="Çıkış Yap"
                    aria-label="Çıkış Yap"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="hidden items-center gap-2 rounded-full border border-gold/20 bg-gold/[0.06] px-4 py-2 whitespace-nowrap text-sm font-semibold text-gold transition-all duration-300 hover:bg-gold/[0.12] hover:shadow-[0_0_20px_rgba(244,163,0,0.1)] sm:flex"
                >
                  <User className="h-3.5 w-3.5" />
                  Giriş Yap
                </Link>
              )
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-expanded={menuOpen}
              className="relative flex -mr-2 h-12 w-12 items-center justify-center rounded-xl text-pirate-text transition-colors hover:text-gold xl:hidden"
            >
              {menuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile menu overlay + drawer ──────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 xl:hidden"
              onClick={() => setMenuOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EASE }}
              className={`border border-pirate-border/40 bg-ocean-elevated shadow-2xl fixed inset-x-4 z-40 max-h-[75vh] overflow-y-auto rounded-2xl p-3 xl:hidden scrollbar-thin ${
                scrolled ? 'top-[4.5rem]' : 'top-[5.5rem]'
              }`}
            >
              {/* Araçlar: arama ve spoiler kalkanı telefonda menünün içinde */}
              <div className="grid grid-cols-2 gap-2 px-1 py-2">
                {[
                  { event: 'open-command-palette', icon: Search, label: 'Ara' },
                  { event: 'open-spoiler-gate', icon: Shield, label: 'Spoiler Kalkanı' },
                ].map((tool) => (
                  <button
                    key={tool.event}
                    type="button"
                    onClick={() => { setMenuOpen(false); window.dispatchEvent(new Event(tool.event)) }}
                    className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-pirate-border/40 bg-ink/[0.04] text-sm font-semibold text-pirate-text"
                  >
                    <tool.icon className="h-4 w-4 text-gold" />
                    {tool.label}
                  </button>
                ))}
              </div>

              {/* Main links */}
              <div className="mb-2 space-y-0.5">
                {MAIN_LINKS.map((link, i) => {
                  const isActive = pathname.startsWith(link.href)
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.3, ease: EASE }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className={`group flex items-center gap-3 rounded-xl px-4 py-3 transition-colors ${isActive ? 'bg-gold/[0.08]' : 'hover:bg-ink/[0.04]'}`}
                      >
                        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${isActive ? 'bg-gold/15' : 'bg-sea/[0.08]'}`}>
                          <link.icon className={`h-4 w-4 ${isActive ? 'text-gold' : 'text-sea'}`} />
                        </div>
                        <span className={`text-sm font-semibold ${isActive ? 'text-gold' : 'text-pirate-text'}`}>{link.label}</span>
                      </Link>
                    </motion.div>
                  )
                })}
              </div>

              {/* Divider */}
              <div className="mx-4 my-2 h-px bg-gradient-to-r from-transparent via-pirate-border/30 to-transparent" />

              {/* Wiki section */}
              <div className="mb-2">
                <p className="px-4 py-2 text-xs font-bold text-pirate-muted">
                  Ansiklopedi
                </p>
                <div className="space-y-0.5">
                  {WIKI_LINKS.map((link, i) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.03, duration: 0.3, ease: EASE }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center gap-3 rounded-xl px-4 py-2.5 transition-colors hover:bg-ink/[0.04]"
                      >
                        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gold/[0.06]">
                          <link.icon className="h-3.5 w-3.5 text-gold/70" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-pirate-text">{link.label}</p>
                          <p className="text-xs text-pirate-muted">{link.desc}</p>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="mx-4 my-2 h-px bg-gradient-to-r from-transparent via-pirate-border/30 to-transparent" />

              {/* About */}
              <Link
                href="/about"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-ink/[0.04]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sea/[0.08]">
                  <BookOpen className="h-4 w-4 text-sea" />
                </div>
                <span className="text-sm font-semibold text-pirate-text">Hakkında</span>
              </Link>

              {/* Tema */}
              <div className="mx-4 my-2 h-px bg-gradient-to-r from-transparent via-pirate-border/30 to-transparent" />
              <ThemeToggle variant="row" />

              {/* Auth */}
              <div className="mx-4 my-2 h-px bg-gradient-to-r from-transparent via-pirate-border/30 to-transparent" />
              {user ? (
                <div className="space-y-0.5">
                  <Link
                    href="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-4 py-3"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold/10">
                      <User className="h-4 w-4 text-gold" />
                    </div>
                    <span className="text-sm font-semibold text-gold">
                      {user.name || user.username}
                    </span>
                  </Link>
                  <button
                    onClick={() => { logout(); setMenuOpen(false) }}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-luffy/[0.06]"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-luffy/[0.08]">
                      <LogOut className="h-4 w-4 text-luffy/70" />
                    </div>
                    <span className="text-sm font-medium text-pirate-muted">Çıkış Yap</span>
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-4 py-3"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold/10">
                    <User className="h-4 w-4 text-gold" />
                  </div>
                  <span className="text-sm font-semibold text-gold">Giriş Yap</span>
                </Link>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
