'use client'

import { useState, useRef, useCallback } from 'react'
import { Camera, Download, Loader2, RotateCcw, Skull } from 'lucide-react'
import Image from 'next/image'
import { toast } from '@/lib/toast'
import { cn, normalizeSearch, parseBounty } from '@/lib/utils'
import { BOUNTIES } from '@/lib/constants/bounties'
import { getCharacterImage, getCharacterThumb } from '@/lib/constants/images'

const EPITHET_SUGGESTIONS = [
  'Denizlerin Korkusu', 'Gölge Kaptan', 'Altın Yumruk', 'Kara Kılıç', 'Demir İrade', 'Ateş Gözlü',
]

/* Hazır yüzler: fotoğraf yüklemeden de afiş dolu açılır. Ad, lakap ve ödül
   ödül sıralamasının verisinden gelir. */
const CAST = ['luffy', 'zoro', 'nami', 'sanji', 'robin', 'jinbe', 'law', 'hancock', 'shanks', 'ace'].flatMap((slug) => {
  const entry = BOUNTIES.find((b) => b.slug === slug)
  return entry
    ? [{ slug, name: entry.name, epithet: entry.epithet ?? '', bounty: parseBounty(entry.bounty) }]
    : []
})
const DEFAULT = CAST[0]

/* Karakter görselleri uzun boy portre: yüz üstte. Kullanıcı fotoğrafı ortadan
   biraz yukarıda kırpılır. Önizleme ve PNG aynı değeri okur. */
const FOCUS = { character: 0.05, upload: 0.3 } as const

/* Afiş paleti — KASITLI olarak sabit renk (CLAUDE.md → "Kasıtlı olarak
   tema DIŞI"): afiş iki temada da aynı sepya. Hem önizleme hem PNG
   çıktısı buradan okur; ikisi aynı afişi çizer.

   Eskiden metin `#1a0a04` (neredeyse siyah) idi, zemin de koyu kahve,
   "DEAD OR ALIVE", isim ve ödül zeminde kayboluyordu. Ödül
   sıralamasındaki afişlerin dili (altın başlık, kırmızı uyarı, krem isim)
   buraya da taşındı. */
const POSTER = {
  bgTop: '#2d1810',
  bgMid: '#3d2214',
  bgBottom: '#1a0f0a',
  frame: '#8b6914',
  title: '#f4b73a',
  alert: '#ef6a52',
  name: '#f6ead0',
  epithet: '#e9c983',
  bounty: '#f4b73a',
  muted: '#c9a978',
  photoBg: '#d4b896',
} as const

const MAX_PHOTO_BYTES = 8 * 1024 * 1024

/* Ödül kaydırıcısı LOGARİTMİK: 1M → 10B arası dört basamak. Doğrusal
   kaydırıcıda 1B'nin altı çubuğun ilk %10'una sıkışıyor, altındaki
   işaretler de yanlış yerde duruyordu. Değer iki anlamlı
   basamağa yuvarlanır (320.000.000, 1.500.000.000 gibi gerçek ödüller). */
const LOG_MIN = 6
const LOG_MAX = 10
const TICKS = ['1 milyon', '100 milyon', '10 milyar']

function bountyFromLog(v: number): number {
  const raw = 10 ** v
  const mag = 10 ** (Math.floor(Math.log10(raw)) - 1)
  return Math.round(raw / mag) * mag
}

/** Dosya adı: "Monkey D. Luffy" → "wanted-monkey-d-luffy.png" */
function posterFileName(name: string): string {
  const slug = normalizeSearch(name)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `wanted-${slug || 'poster'}.png`
}

/** Metni tuvalde `maxWidth`e sığan satırlara böler — önizlemede iki satıra
 *  inen uzun isim PNG'de tek satır olup afişin dışına taşıyordu. */
function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line)
      line = word
    } else {
      line = next
    }
  }
  if (line) lines.push(line)
  return lines
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('image'))
    img.src = src
  })
}

export default function WantedPosterCreator() {
  const [name, setName] = useState(DEFAULT.name)
  const [epithet, setEpithet] = useState(DEFAULT.epithet)
  const [bounty, setBounty] = useState(DEFAULT.bounty)
  const [photo, setPhoto] = useState<string | null>(null)
  const [character, setCharacter] = useState(DEFAULT.slug)
  const [exporting, setExporting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const nameInputRef = useRef<HTMLInputElement>(null)
  const posterRef = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)

  const imageUrl = photo ?? getCharacterImage(character)
  const focus = photo ? FOCUS.upload : FOCUS.character

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      toast({ kind: 'error', title: 'Bu bir görsel değil', message: 'JPG, PNG ya da WebP bir fotoğraf seç.' })
      e.target.value = ''
      return
    }
    if (file.size > MAX_PHOTO_BYTES) {
      toast({ kind: 'error', title: 'Fotoğraf çok büyük', message: 'En fazla 8 MB olabilir.' })
      e.target.value = ''
      return
    }
    const reader = new FileReader()
    reader.onload = (ev) => {
      setPhoto(ev.target?.result as string)
      /* Kendi fotoğrafın geldi, hazır karakterin adı artık yanlış */
      setName((prev) => (CAST.some((c) => c.name === prev) ? '' : prev))
      setEpithet((prev) => (CAST.some((c) => c.epithet === prev) ? '' : prev))
    }
    reader.onerror = () => toast({ kind: 'error', title: 'Fotoğraf okunamadı' })
    reader.readAsDataURL(file)
  }, [])

  /* PNG çıktısı önizlemenin KENDİSİNDEN ölçülür: her metin öğesinin kutusu
     ve hesaplanmış fontu okunup tuvale aynı yere çizilir. Eskiden elle
     yazılmış koordinatlarla ikinci bir afiş çiziliyordu; lakap hiç
     basılmıyor, fotoğraf 200px yüksekliğe ezilip oranı bozuluyordu. */
  const handleDownload = useCallback(async () => {
    const poster = posterRef.current
    if (!poster || exporting) return
    if (!name.trim()) {
      toast({ kind: 'info', title: 'Önce bir isim yaz', message: 'Afişte kimin arandığı yazmalı.' })
      nameInputRef.current?.focus()
      return
    }

    setExporting(true)
    try {
      const box = poster.getBoundingClientRect()
      // Telefondaki küçük önizlemeden de baskıya yetecek çözünürlük
      const scale = Math.max(2, 1080 / box.width)
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(box.width * scale)
      canvas.height = Math.round(box.height * scale)
      const ctx = canvas.getContext('2d')
      if (!ctx) throw new Error('canvas')
      ctx.scale(scale, scale)

      // Zemin + çerçeve
      const gradient = ctx.createLinearGradient(0, 0, 0, box.height)
      gradient.addColorStop(0, POSTER.bgTop)
      gradient.addColorStop(0.5, POSTER.bgMid)
      gradient.addColorStop(1, POSTER.bgBottom)
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, box.width, box.height)
      ctx.strokeStyle = POSTER.frame
      ctx.lineWidth = 4
      ctx.strokeRect(2, 2, box.width - 4, box.height - 4)

      // Köşe süsleri (önizlemedeki 16px'lik L'ler)
      ctx.strokeStyle = `${POSTER.frame}66`
      ctx.lineWidth = 2
      const c = 16
      const o = 9
      for (const [x, y, dx, dy] of [
        [o, o, 1, 1], [box.width - o, o, -1, 1], [o, box.height - o, 1, -1], [box.width - o, box.height - o, -1, -1],
      ]) {
        ctx.beginPath()
        ctx.moveTo(x, y + dy * c)
        ctx.lineTo(x, y)
        ctx.lineTo(x + dx * c, y)
        ctx.stroke()
      }

      // Fotoğraf — önizlemedeki gibi `object-cover`
      const photoEl = photoRef.current
      if (photoEl) {
        const r = photoEl.getBoundingClientRect()
        const x = r.left - box.left
        const y = r.top - box.top
        ctx.fillStyle = POSTER.photoBg
        ctx.fillRect(x, y, r.width, r.height)
        const img = await loadImage(imageUrl)
        const s = Math.max(r.width / img.naturalWidth, r.height / img.naturalHeight)
        const sw = r.width / s
        const sh = r.height / s
        const sx = (img.naturalWidth - sw) / 2
        const sy = (img.naturalHeight - sh) * focus
        ctx.drawImage(img, sx, sy, sw, sh, x, y, r.width, r.height)
        ctx.strokeStyle = 'rgba(26, 10, 4, 0.35)'
        ctx.lineWidth = 2
        ctx.strokeRect(x + 1, y + 1, r.width - 2, r.height - 2)
      }

      // Metinler — `data-poster-text` taşıyan her öğe kendi yerine
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      poster.querySelectorAll<HTMLElement>('[data-poster-text]').forEach((el) => {
        const text = el.textContent?.trim()
        if (!text) return
        const r = el.getBoundingClientRect()
        const cs = getComputedStyle(el)
        ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
        ctx.fillStyle = cs.color
        /* Harf aralığı son harften sonra da eklenir; ortalarken yarısı
           kadar sağa kaydırılır ki metin önizlemedeki yerine otursun. */
        const tracking = cs.letterSpacing === 'normal' ? 0 : parseFloat(cs.letterSpacing) || 0
        if ('letterSpacing' in ctx) {
          ;(ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${tracking}px`
        }
        const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight)
        // +2px: tuval ölçümü tarayıcının satır kırımından birkaç alt-piksel farklı
        const maxWidth = Math.max(1, r.width - padX) + 2
        let lines = wrapLines(ctx, text, maxWidth)
        /* Başlıklar `text-wrap: balance` (globals.css) ile kırılır; aynı satır
           sayısını koruyan en dar genişlik aranır ki PNG önizlemeyle aynı
           yerden bölünsün ("Charlotte Linlin / Big Mom Kaido"). */
        if (lines.length > 1 && /^H[1-4]$/.test(el.tagName)) {
          let lo = 0
          let hi = maxWidth
          while (hi - lo > 1) {
            const mid = (lo + hi) / 2
            if (wrapLines(ctx, text, mid).length <= lines.length) hi = mid
            else lo = mid
          }
          lines = wrapLines(ctx, text, hi)
        }
        const lineHeight = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2
        const cx = r.left - box.left + r.width / 2 + tracking / 2
        const top = r.top - box.top + r.height / 2 - ((lines.length - 1) * lineHeight) / 2
        lines.forEach((line, i) => ctx.fillText(line, cx, top + i * lineHeight))
      })

      // Ayırıcı çizgiler
      poster.querySelectorAll<HTMLElement>('[data-poster-rule]').forEach((el) => {
        const r = el.getBoundingClientRect()
        ctx.fillStyle = getComputedStyle(el).backgroundColor
        ctx.fillRect(r.left - box.left, r.top - box.top, r.width, Math.max(1, r.height))
      })

      // İkonlar (kurukafa)
      for (const svg of Array.from(poster.querySelectorAll<SVGSVGElement>('svg[data-poster-icon]'))) {
        const r = svg.getBoundingClientRect()
        const markup = new XMLSerializer()
          .serializeToString(svg)
          .replace(/currentColor/g, getComputedStyle(svg).color)
        const icon = await loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`)
        ctx.drawImage(icon, r.left - box.left, r.top - box.top, r.width, r.height)
      }

      const link = document.createElement('a')
      link.download = posterFileName(name)
      link.href = canvas.toDataURL('image/png')
      link.click()
      toast({ kind: 'success', title: 'Afiş indirildi', message: link.download })
    } catch {
      toast({ kind: 'error', title: 'Afiş indirilemedi', message: 'Tekrar dene; olmazsa ekran görüntüsü alabilirsin.' })
    } finally {
      setExporting(false)
    }
  }, [name, imageUrl, focus, exporting])

  const pickCharacter = (c: (typeof CAST)[number]) => {
    setPhoto(null)
    setCharacter(c.slug)
    setName(c.name)
    setEpithet(c.epithet)
    setBounty(c.bounty)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const input =
    'h-12 w-full rounded-xl border border-pirate-dim/60 bg-ocean-surface px-4 text-base text-pirate-text placeholder:text-pirate-muted/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25'

  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
          {/* Önizleme: telefonda da ilk sırada, masaüstünde solda sabit */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="scene-dark relative flex justify-center overflow-hidden rounded-3xl bg-ocean-elevated px-4 py-6 sm:py-10">
              <div
                ref={posterRef}
                role="img"
                aria-label={`Aranıyor afişi: ${name || 'isimsiz'}${epithet ? `, "${epithet}"` : ''}, ${bounty.toLocaleString('tr-TR')} Berry`}
                className="relative w-full max-w-[16.5rem] overflow-hidden rounded-lg border-4 p-4 sm:max-w-[25rem] sm:p-6"
                style={{
                  borderColor: POSTER.frame,
                  background: `linear-gradient(180deg, ${POSTER.bgTop} 0%, ${POSTER.bgMid} 50%, ${POSTER.bgBottom} 100%)`,
                  boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
                }}
              >
                {['left-2 top-2 border-l-2 border-t-2', 'right-2 top-2 border-r-2 border-t-2', 'bottom-2 left-2 border-b-2 border-l-2', 'bottom-2 right-2 border-b-2 border-r-2'].map((pos) => (
                  <div key={pos} className={`absolute h-4 w-4 ${pos}`} style={{ borderColor: `${POSTER.frame}66` }} />
                ))}

                <h2
                  data-poster-text
                  className="mb-3 text-center text-4xl font-extrabold leading-none tracking-[0.12em] sm:mb-4 sm:text-6xl"
                  style={{ color: POSTER.title, fontFamily: 'Georgia, serif' }}
                >
                  WANTED
                </h2>

                <div
                  ref={photoRef}
                  className="relative mx-auto mb-3 aspect-square w-full overflow-hidden rounded border-2 sm:mb-4 sm:aspect-[9/10]"
                  style={{ background: POSTER.photoBg, borderColor: 'rgba(26, 10, 4, 0.35)' }}
                >
                  <Image
                    src={imageUrl}
                    alt=""
                    fill
                    priority
                    unoptimized
                    className="object-cover"
                    style={{ objectPosition: `50% ${focus * 100}%` }}
                    sizes="22rem"
                  />
                </div>

                <p data-poster-text className="mb-1.5 text-center text-sm font-bold tracking-[0.2em] sm:text-base" style={{ color: POSTER.alert }}>
                  DEAD OR ALIVE
                </p>

                {/* Ad yazıldığı gibi: büyük harfe çevirmek yabancı adlarda
                    Türkçe kuralla "NİCO ROBİN" üretiyordu. */}
                <h3
                  data-poster-text
                  className="mb-1 text-center text-2xl font-extrabold tracking-wide sm:text-3xl"
                  style={{ color: name ? POSTER.name : `${POSTER.name}99`, fontFamily: 'Georgia, serif' }}
                >
                  {name || 'İsmini Yaz'}
                </h3>

                {epithet && (
                  <p data-poster-text className="mb-2 text-center text-sm italic sm:text-base" style={{ color: POSTER.epithet }}>
                    &quot;{epithet}&quot;
                  </p>
                )}

                <div data-poster-rule className="mx-auto mb-2.5 mt-1 h-px w-1/2" style={{ background: `${POSTER.title}40` }} />

                <div className="flex items-center justify-center gap-2">
                  <Skull data-poster-icon className="h-5 w-5 flex-shrink-0" style={{ color: POSTER.bounty }} aria-hidden />
                  <p
                    data-poster-text
                    className="text-center text-xl font-extrabold tracking-wide sm:text-3xl"
                    style={{ color: POSTER.bounty, fontFamily: 'Georgia, serif' }}
                  >
                    {bounty.toLocaleString('tr-TR')}
                  </p>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <p data-poster-text className="text-xs font-semibold tracking-[0.15em] sm:text-sm" style={{ color: POSTER.muted }}>
                    BERRY
                  </p>
                  <p data-poster-text className="text-xs font-semibold tracking-[0.15em] sm:text-sm" style={{ color: POSTER.muted }}>
                    MARINE
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-0 space-y-6 sm:space-y-7">
            <header>
              <h1 className="text-3xl font-extrabold text-pirate-text sm:text-5xl">Kendi Ödül Afişin</h1>
              <p className="mt-2.5 text-base text-pirate-muted">Bir yüz seç ya da kendi fotoğrafını koy, ödülü sen belirle.</p>
            </header>

            <div>
              <div className="-mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0" role="group" aria-label="Hazır karakterler">
                {CAST.map((c) => {
                  const active = !photo && character === c.slug
                  return (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => pickCharacter(c)}
                      aria-pressed={active}
                      aria-label={c.name}
                      className={cn(
                        'relative h-20 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-ocean-elevated transition-opacity sm:h-24 sm:w-auto',
                        !active && 'opacity-75 hover:opacity-100',
                      )}
                    >
                      <Image src={getCharacterThumb(c.slug)} alt="" fill loading="eager" className="object-cover object-[50%_5%]" sizes="96px" />
                      {active && <span className="absolute inset-0 rounded-xl ring-[3px] ring-inset ring-gold" />}
                    </button>
                  )
                })}
              </div>
              <button type="button" onClick={() => fileInputRef.current?.click()} className="btn-ghost mt-3 min-h-12 w-full">
                <Camera className="h-5 w-5" />
                {photo ? 'Başka Fotoğraf Seç' : 'Kendi Fotoğrafını Yükle'}
              </button>
              <p className="mt-2 text-sm text-pirate-muted">Fotoğrafın tarayıcından çıkmaz. En fazla 8 MB.</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                aria-label="Afiş fotoğrafı seç"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label htmlFor="poster-name" className="mb-1.5 block text-sm font-semibold text-pirate-text">İsim</label>
                <input
                  id="poster-name"
                  ref={nameInputRef}
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Adın"
                  maxLength={30}
                  autoComplete="off"
                  className={input}
                />
              </div>
              <div>
                <label htmlFor="poster-epithet" className="mb-1.5 block text-sm font-semibold text-pirate-text">Lakap</label>
                <input
                  id="poster-epithet"
                  type="text"
                  value={epithet}
                  onChange={(e) => setEpithet(e.target.value)}
                  placeholder="Hasır Şapka"
                  maxLength={30}
                  autoComplete="off"
                  className={input}
                />
              </div>
              <div
                className="col-span-2 -mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
                role="group"
                aria-label="Lakap önerileri"
              >
                {EPITHET_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setEpithet(s)}
                    aria-pressed={epithet === s}
                    className={cn(
                      'min-h-10 flex-shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors',
                      epithet === s
                        ? 'border-pirate-text bg-pirate-text text-ocean-deep'
                        : 'border-pirate-border bg-ocean-surface text-pirate-muted hover:border-pirate-muted hover:text-pirate-text',
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="poster-bounty" className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm font-semibold text-pirate-text">
                Ödül
                <span className="stat-number text-xl font-extrabold sm:text-2xl">{bounty.toLocaleString('tr-TR')} Berry</span>
              </label>
              <input
                id="poster-bounty"
                type="range"
                min={LOG_MIN}
                max={LOG_MAX}
                step={0.01}
                value={Math.log10(bounty)}
                onChange={(e) => setBounty(bountyFromLog(Number(e.target.value)))}
                aria-valuetext={`${bounty.toLocaleString('tr-TR')} Berry`}
                className="wanted-range mt-4 w-full"
              />
              <div className="mt-2 flex justify-between text-sm text-pirate-muted" aria-hidden>
                {TICKS.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button type="button" onClick={handleDownload} disabled={exporting} aria-busy={exporting} className="btn-gold min-h-[3.25rem] flex-1 text-base disabled:opacity-70">
                {exporting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Download className="h-5 w-5" />}
                Afişi İndir
              </button>
              <button type="button" onClick={() => pickCharacter(DEFAULT)} aria-label="Sıfırla" className="btn-ghost min-h-[3.25rem] !px-4 sm:!px-6">
                <RotateCcw className="h-5 w-5" />
                <span className="hidden sm:inline">Sıfırla</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
