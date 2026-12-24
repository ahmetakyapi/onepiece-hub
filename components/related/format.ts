import { CHARACTERS } from '@/lib/constants/characters'
import { getCharacterImage } from '@/lib/constants/images'
import { normalizeSearch } from '@/lib/utils'

/* Karakter, meyve ve mürettebat sayfalarının ortak metin/veri yardımcıları. */

/** Veri dosyalarındaki uzun tireyi arayüzde virgüle çevirir. */
export function tidy(text: string): string {
  return text.replace(/\s+[—–]\s+/g, ', ')
}

/** "3,000,000,000" → 3000000000. Rakam değilse (örn. "Bilinmiyor") 0. */
export function bountyValue(bounty?: string): number {
  return bounty && /^[\d,]+$/.test(bounty) ? Number(bounty.replace(/,/g, '')) : 0
}

/** "3,000,000,000" → "3.000.000.000". Bilinen bir ödül yoksa boş metin. */
export function bountyLabel(bounty?: string): string {
  const value = bountyValue(bounty)
  return value > 0 ? value.toLocaleString('tr-TR') : ''
}

/** "~20,000,000,000+ (tahmini)" → "yaklaşık 20.000.000.000" */
export function crewBountyLabel(total?: string): string {
  if (!total) return ''
  const digits = Number(total.replace(/\D/g, ''))
  if (!digits) return ''
  return `${total.trim().startsWith('~') ? 'yaklaşık ' : ''}${digits.toLocaleString('tr-TR')}`
}

/** Uzun hikâye metnini üçer cümlelik paragraflara böler. */
export function toParagraphs(text: string, sentences = 3): string[] {
  const parts = tidy(text).split(/(?<=[.!?]["”]?)\s+(?=["“A-ZÇĞİÖŞÜ0-9])/)
  const out: string[] = []
  for (let i = 0; i < parts.length; i += sentences) out.push(parts.slice(i, i + sentences).join(' '))
  /* Tek cümlelik son paragraf bir öncekine katılır */
  if (out.length > 1 && parts.length % sentences === 1) {
    const last = out.pop()
    out[out.length - 1] += ` ${last}`
  }
  return out
}

/** Listelerdeki ad ("Fujitora / Issho", "Rob Lucci") için karakter slug'ı.
 *  Veride slug boş bırakılmış ama karakteri ekli olan üyeler böyle bulunur. */
export function resolveCharacterSlug(name: string, slug?: string): string {
  if (slug && getCharacterImage(slug)) return slug
  const names = name.replace(/\(.*?\)/g, '').split('/').map((n) => normalizeSearch(n.trim())).filter(Boolean)
  const found = CHARACTERS.find((c) => {
    const base = normalizeSearch(c.name.replace(/\(.*?\)/g, '').trim())
    return names.includes(base)
  })
  return found?.slug ?? ''
}
