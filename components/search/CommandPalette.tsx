'use client'

import { useState, useEffect, useMemo, useRef, useCallback } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import Emblem from '@/components/brand/Emblem'
import Glide from '@/components/motion/Glide'
import { useRouter } from '@/hooks/useRouter'
import {
  ArrowRight,
  X,
  Search,
  Users,
  Compass,
  Cherry,
  Map,
  Shield,
  Trophy,
  Clock,
  Anchor,
  BookOpen,
  Swords,
  Zap,
  Award,
  BrainCircuit,
} from 'lucide-react'
import { CHARACTERS } from '@/lib/constants/characters'
import { ARCS } from '@/lib/constants/arcs'
import { DEVIL_FRUITS } from '@/lib/constants/devil-fruits'
import { getArcThumb, getCharacterThumb } from '@/lib/constants/images'
import { getSagaName } from '@/lib/constants/sagas'
import { SITE_STATS } from '@/lib/constants/stats'
import { normalizeSearch } from '@/lib/utils'

type ResultKind = 'character' | 'arc' | 'fruit' | 'page'

type Result = {
  kind: ResultKind
  label: string
  sublabel?: string
  href: string
  icon: typeof Search
  image?: string
}

const PAGES: Result[] = [
  { kind: 'page', label: 'Keşfet', sublabel: 'Seçkiler ve rastgele keşifler', href: '/explore', icon: Compass },
  { kind: 'page', label: 'Sagalar', sublabel: `${SITE_STATS.sagas} sagada bütün hikâye`, href: '/sagas', icon: BookOpen },
  { kind: 'page', label: 'Karakterler', sublabel: `${SITE_STATS.characters} karakter ansiklopedisi`, href: '/characters', icon: Users },
  { kind: 'page', label: "Arc'lar", sublabel: `${SITE_STATS.arcs} arc, ${SITE_STATS.episodes} filler'sız bölüm`, href: '/arcs', icon: Compass },
  { kind: 'page', label: 'Şeytan Meyveleri', sublabel: `${SITE_STATS.devilFruits} meyve ve güçleri`, href: '/devil-fruits', icon: Cherry },
  { kind: 'page', label: 'Dünya Haritası', sublabel: `${SITE_STATS.locations} lokasyon`, href: '/world', icon: Map },
  { kind: 'page', label: 'Haki Rehberi', sublabel: 'Üç tür ve ustaları', href: '/haki', icon: Shield },
  { kind: 'page', label: 'Güç Sıralaması', sublabel: 'Karakterlerin güç puanları', href: '/power', icon: Swords },
  { kind: 'page', label: 'Teknikler', sublabel: 'Haki, meyve ve özel saldırılar', href: '/techniques', icon: Zap },
  { kind: 'page', label: 'Karşılaştır', sublabel: 'İki karakteri yan yana kıyasla', href: '/vs', icon: Swords },
  { kind: 'page', label: 'Ödül Sıralaması', sublabel: 'En yüksekten en düşüğe', href: '/bounties', icon: Trophy },
  { kind: 'page', label: 'Zaman Çizelgesi', sublabel: 'Kayıp yüzyıldan bugüne', href: '/timeline', icon: Clock },
  { kind: 'page', label: 'Mürettebatlar', sublabel: `${SITE_STATS.crews} korsan mürettebatı`, href: '/crews', icon: Anchor },
  { kind: 'page', label: 'Efsanevi Savaşlar', sublabel: `${SITE_STATS.battles} efsane dövüş`, href: '/battles', icon: BookOpen },
  { kind: 'page', label: 'İzleme Rehberi', sublabel: 'Nereden başla?', href: '/guide', icon: Compass },
  { kind: 'page', label: 'Quiz', sublabel: 'Arc arc bilgini sına', href: '/quiz', icon: BrainCircuit },
  { kind: 'page', label: 'Başarımlar', sublabel: `${SITE_STATS.achievements} rozet`, href: '/achievements', icon: Award },
  { kind: 'page', label: 'Afişini Yap', sublabel: 'Kendi WANTED afişin', href: '/wanted-poster', icon: Trophy },
]

const KIND_LABELS: Record<ResultKind, string> = {
  character: 'Karakter',
  arc: 'Arc',
  fruit: 'Şeytan Meyvesi',
  page: 'Sayfa',
}

/* Grup başlıklarının sabit sırası — sonuçlar hangi sırada gelirse gelsin
   paletin dikey düzeni değişmez, göz kas hafızası korunur. */
const KIND_ORDER: readonly ResultKind[] = ['page', 'character', 'arc', 'fruit'] as const

type ResultGroup = {
  kind: ResultKind
  /** Klavye gezinmesi düz liste üzerinden yürür — satırın global indeksi taşınır. */
  items: Array<{ result: Result; index: number }>
}

const ALL_RESULTS: Result[] = [
  ...PAGES,
  ...CHARACTERS.map((c) => ({
    kind: 'character' as ResultKind,
    label: c.name,
    sublabel: c.epithet || c.role || c.description.slice(0, 60),
    href: `/characters/${c.slug}`,
    image: getCharacterThumb(c.slug),
    icon: Users,
  })),
  ...ARCS.map((a) => ({
    kind: 'arc' as ResultKind,
    label: a.name,
    sublabel: `${a.episodeCount} bölüm, ${getSagaName(a.saga)} Saga`,
    href: `/arcs/${a.slug}`,
    image: getArcThumb(a.slug),
    icon: Compass,
  })),
  ...DEVIL_FRUITS.map((f) => ({
    kind: 'fruit' as ResultKind,
    label: f.name,
    sublabel: `${f.type}, ${f.user}`,
    href: `/devil-fruits/${f.slug}`,
    icon: Cherry,
  })),
]

function scoreMatch(query: string, text: string): number {
  if (!query) return 0
  const q = normalizeSearch(query.trim())
  const t = normalizeSearch(text)
  if (!q) return 0
  if (t === q) return 100
  if (t.startsWith(q)) return 80
  const wordStartMatch = new RegExp(`\\b${escapeRegExp(q)}`).test(t)
  if (wordStartMatch) return 60
  if (t.includes(q)) return 40
  return 0
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function search(query: string): Result[] {
  if (!query.trim()) {
    return PAGES
  }
  const scored = ALL_RESULTS.map((r) => {
    const labelScore = scoreMatch(query, r.label)
    const subScore = r.sublabel ? scoreMatch(query, r.sublabel) * 0.4 : 0
    return { r, score: labelScore + subScore }
  })
  return scored
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 20)
    .map((x) => x.r)
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const results = useMemo(() => search(query), [query])

  const groups = useMemo<ResultGroup[]>(() => {
    // NOT: bu dosyada `Map` lucide ikonu olarak import edilmiş — sözlük için
    // Map yerine düz nesne kullanılıyor.
    const buckets: Record<ResultKind, Result[]> = {
      page: [],
      character: [],
      arc: [],
      fruit: [],
    }
    results.forEach((result) => {
      buckets[result.kind].push(result)
    })
    /* `index` GÖRSEL sıraya göre yeniden numaralanır (grup grup akarak),
       skor sırasına göre değil. Sonuçlar skora göre karışık geliyor ama
       ekranda page → character → arc → fruit diziliyor; ok tuşları düz
       `results` dizisini yürüseydi seçim ekranda ileri geri zıplardı. */
    let visualIndex = 0
    return KIND_ORDER.filter((kind) => buckets[kind].length > 0).map((kind) => ({
      kind,
      items: buckets[kind].map((result) => ({ result, index: visualIndex++ })),
    }))
  }, [results])

  /* Klavye gezinmesinin ve Enter'ın üzerinde yürüdüğü dizi — görsel sıra. */
  const ordered = useMemo(
    () => groups.flatMap((group) => group.items.map((item) => item.result)),
    [groups],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      } else if (e.key === 'Escape' && open) {
        setOpen(false)
      }
    }
    const onExternalOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('open-command-palette', onExternalOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('open-command-palette', onExternalOpen)
    }
  }, [open])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActive(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  useEffect(() => {
    setActive(0)
  }, [query])

  const go = useCallback(
    (href: string) => {
      setOpen(false)
      window.dispatchEvent(new Event('route-loading:start'))
      router.push(href)
    },
    [router],
  )

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => Math.min(i + 1, ordered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const selected = ordered[active]
      if (selected) go(selected.href)
    }
  }

  useEffect(() => {
    if (!open || !listRef.current) return
    const activeEl = listRef.current.querySelector<HTMLElement>(`[data-idx="${active}"]`)
    activeEl?.scrollIntoView({ block: 'nearest' })
  }, [active, open])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            /* Modal karartması iki temada da KOYU kalır. `ocean-deep`
               kullanılamaz: light'ta parşömene döndüğü için karartma
               yerine açık bir yıkama oluyor ve beyaz panel zeminden
               ayrışmıyordu. */
            className="fixed inset-0 z-[100] bg-black/70"
            onClick={() => setOpen(false)}
          />

          <div className="pointer-events-none fixed inset-0 z-[101] flex items-center justify-center p-3 sm:p-4">
          <motion.div
            role="dialog"
            aria-label="Komut paleti"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="bg-ocean-surface shadow-float pointer-events-auto flex max-h-[85vh] w-full flex-col overflow-hidden rounded-3xl sm:max-w-xl"
          >
            <div className="field flex items-center gap-3 border-b border-ink/10 px-4 py-3.5 sm:px-5 sm:py-4">
              <Search className="h-4 w-4 flex-shrink-0 text-pirate-muted sm:h-5 sm:w-5" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Karakter, arc, meyve ya da sayfa ara"
                className="flex-1 min-w-0 bg-transparent text-base text-pirate-text placeholder:text-pirate-muted !outline-none !ring-0 focus:!shadow-none sm:text-lg"
                aria-label="Arama"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Kapat"
                className="ico flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-pirate-muted sm:hidden"
              >
                <X className="h-5 w-5" />
              </button>
              <kbd className="hidden rounded-md bg-ink/10 px-2 py-0.5 text-xs font-medium text-pirate-muted sm:block">
                Esc
              </kbd>
            </div>

            <div ref={listRef} className="flex-1 overflow-y-auto scrollbar-thin">
              {results.length === 0 ? (
                <div className="px-5 py-10 text-center">
                  <Emblem name="compass" className="mx-auto mb-4 h-20 w-20 text-pirate-text" />
                  <p className="text-sm text-pirate-muted">
                    &ldquo;{query}&rdquo; için sonuç yok
                  </p>
                  <p className="mt-1 text-xs text-pirate-muted">
                    Farklı bir terim dene
                  </p>
                </div>
              ) : (
                <Glide follow={false} className="p-2">
                  {groups.map((group) => (
                    <div key={group.kind} className="cascade mb-1 last:mb-0">
                      <p className="px-3 pb-1 pt-3 text-sm text-pirate-muted">{KIND_LABELS[group.kind]}</p>
                      {group.items.map(({ result: r, index: i }) => {
                        const Icon = r.icon
                        const isActive = i === active
                        return (
                          <button
                            key={`${r.kind}-${r.href}`}
                            data-idx={i}
                            data-g
                            data-on={isActive}
                            onMouseMove={() => { if (!isActive) setActive(i) }}
                            onClick={() => go(r.href)}
                            className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left"
                          >
                            <div
                              className={`relative flex h-11 w-11 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl ${
                                r.image ? '' : 'bg-ink/[0.06]'
                              }`}
                            >
                              {r.image
                                ? <Image src={r.image} alt="" fill sizes="44px" className="object-cover object-top" />
                                : <Icon className="h-5 w-5 text-pirate-muted" />}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p
                                className="truncate text-base font-semibold text-pirate-text"
                              >
                                {r.label}
                              </p>
                              {r.sublabel && (
                                <p className="truncate text-sm text-pirate-muted">
                                  {r.sublabel}
                                </p>
                              )}
                            </div>
                            <ArrowRight aria-hidden className={`h-5 w-5 flex-shrink-0 text-gold transition-[translate,opacity] duration-300 ${isActive ? '' : '-translate-x-3 opacity-0'}`} />
                          </button>
                        )
                      })}
                    </div>
                  ))}
                </Glide>
              )}
            </div>

          </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
