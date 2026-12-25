'use client'

import { useState, useRef, useCallback } from 'react'
import { Download, Loader2 } from 'lucide-react'
import Image from 'next/image'
import PageHero from '@/components/wiki/PageHero'
import { toast } from '@/lib/toast'
import { cn, normalizeSearch, parseBounty } from '@/lib/utils'
import { BOUNTIES } from '@/lib/constants/bounties'
import { getCharacterImage, getCharacterThumb } from '@/lib/constants/images'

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

/* Afiş paleti KASITLI olarak sabit renk (CLAUDE.md → "Kasıtlı olarak tema
   DIŞI"): iki temada da aynı düz kâğıt, koyu mürekkep. Önizleme ve PNG
   buradan okur; ikisi aynı afişi çizer. */
const POSTER = {
  paper: '#e4cf9f',
  ink: '#3a2412',
  photoBg: '#cbb27f',
} as const

const MAX_PHOTO_BYTES = 8 * 1024 * 1024

/* Ödül kaydırıcısı LOGARİTMİK: 1M → 10B arası dört basamak. Doğrusal
   kaydırıcıda 1B'nin altı çubuğun ilk %10'una sıkışıyordu. Değer iki anlamlı
   basamağa yuvarlanır (320.000.000, 1.500.000.000 gibi gerçek ödüller). */
const LOG_MIN = 6
const LOG_MAX = 10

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

/** Metni tuvalde `maxWidth`e sığan satırlara böler: önizlemede iki satıra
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
  const berry = bounty.toLocaleString('tr-TR')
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

      ctx.fillStyle = POSTER.paper
      ctx.fillRect(0, 0, box.width, box.height)

      // Fotoğraf: önizlemedeki gibi `object-cover`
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
      }

      // Metinler: `data-poster-text` taşıyan her öğe kendi yerine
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
    'mt-2 h-12 w-full rounded-full bg-ocean-surface px-5 text-base text-pirate-text placeholder:text-pirate-muted focus:outline-none focus:ring-2 focus:ring-sun/60'

  return (
    <main className="page">
      <PageHero emblem="pen" title="Ödül Afişini Hazırla" description="Bir yüz seç ya da fotoğrafını koy, ödülü sen belirle." />

      <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        {/* Önizleme: telefonda da ilk sırada */}
        <div className="mx-auto w-full max-w-[18rem] md:sticky md:top-24 md:mx-0 md:max-w-[27rem] md:self-start">
          <div
            ref={posterRef}
            role="img"
            aria-label={`Aranıyor afişi: ${name || 'isimsiz'}${epithet ? `, "${epithet}"` : ''}, ${berry} Berry`}
            className="rounded-sm p-5 text-center sm:p-7"
            style={{ background: POSTER.paper, color: POSTER.ink }}
          >
            <h2 data-poster-text className="text-[2.75rem] font-extrabold leading-none tracking-[0.06em] md:text-6xl md:leading-none">WANTED</h2>
            <div ref={photoRef} className="relative mt-4 aspect-square overflow-hidden" style={{ background: POSTER.photoBg }}>
              <Image src={imageUrl} alt="" fill priority unoptimized className="object-cover" style={{ objectPosition: `50% ${focus * 100}%` }} sizes="25rem" />
            </div>
            <p data-poster-text className="mt-4 text-sm font-bold tracking-[0.16em] md:text-lg">DEAD OR ALIVE</p>
            {/* Ad yazıldığı gibi: büyük harfe çevirmek yabancı adlarda Türkçe
                kuralla "NİCO ROBİN" üretiyordu. */}
            <h3 data-poster-text className="mt-2 text-2xl font-bold md:text-[2rem] md:leading-tight">{name || 'İsmini Yaz'}</h3>
            {epithet && <p data-poster-text className="text-sm font-medium md:text-base">{epithet}</p>}
            <p data-poster-text className="mt-3 text-xl font-bold tabular-nums md:text-[1.75rem]">{berry} Berry</p>
          </div>
        </div>

        <div className="min-w-0 space-y-8">
          <div>
            <div role="group" aria-label="Hazır karakterler" className="grid grid-cols-5 gap-2 sm:gap-3">
              {CAST.map((c) => {
                const active = !photo && character === c.slug
                return (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => pickCharacter(c)}
                    aria-pressed={active}
                    aria-label={c.name}
                    className={cn('rounded-[1.25rem]', active && 'ring-2 ring-pirate-text')}
                  >
                    <span className="still block aspect-square">
                      <Image src={getCharacterThumb(c.slug)} alt="" fill className="object-top" sizes="120px" />
                    </span>
                  </button>
                )
              })}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <button type="button" onClick={() => fileInputRef.current?.click()} className="btn-ghost">{photo ? 'Başka Fotoğraf Seç' : 'Fotoğraf Yükle'}</button>
              <p className="text-sm text-pirate-muted">Fotoğrafın cihazından çıkmaz.</p>
            </div>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" aria-label="Afiş fotoğrafı seç" />
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <label className="block text-sm font-semibold text-pirate-text">
              İsim
              <input ref={nameInputRef} type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Adın" maxLength={30} autoComplete="off" className={input} />
            </label>
            <label className="block text-sm font-semibold text-pirate-text">
              Lakap
              <input type="text" value={epithet} onChange={(e) => setEpithet(e.target.value)} placeholder="Hasır Şapka" maxLength={30} autoComplete="off" className={input} />
            </label>
          </div>

          <label className="block text-sm font-semibold text-pirate-text">
            <span className="flex justify-between gap-4">
              Ödül
              {/* Telefonda afiş ekranın dışında kalıyor */}
              <span className="tabular-nums md:hidden">{berry} Berry</span>
            </span>
            <input
              type="range"
              min={LOG_MIN}
              max={LOG_MAX}
              step={0.01}
              value={Math.log10(bounty)}
              onChange={(e) => setBounty(bountyFromLog(Number(e.target.value)))}
              aria-valuetext={`${berry} Berry`}
              className="mt-1 h-11 w-full cursor-pointer accent-pirate-text"
            />
          </label>

          <button type="button" onClick={handleDownload} disabled={exporting} aria-busy={exporting} className="btn-gold w-full disabled:opacity-70 sm:w-auto">
            {exporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
            Afişi İndir
          </button>
        </div>
      </div>
    </main>
  )
}
