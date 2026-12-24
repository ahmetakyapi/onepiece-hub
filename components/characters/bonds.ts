import { getCharacterBySlug } from '@/lib/constants/characters'
import { CHARACTER_RELATIONS, RELATION_CONFIG } from '@/lib/constants/relationships'

export type Bond = { slug: string; name: string; kind: string }

/** Karakterin bağları. Aynı kişiyle iki bağ tek satırda birleşir (Mihawk,
 *  Zoro'nun hem rakibi hem hocası). Verideki etiket `from` tarafından bakar
 *  ("Büyükbaba"), ters yönde yalnız bağın türü yazılır. */
export function getBonds(slug: string): Bond[] {
  const kinds = new Map<string, string[]>()
  for (const { from, to, type, label } of CHARACTER_RELATIONS) {
    if (from !== slug && to !== slug) continue
    const other = from === slug ? to : from
    const own = from === slug
      ? [RELATION_CONFIG[type].label, ...(label ? [label] : [])]
      : [type === 'mentor' ? 'Yol gösterdiği kişi' : RELATION_CONFIG[type].label]
    kinds.set(other, [...(kinds.get(other) ?? []), ...own])
  }
  return [...kinds].flatMap(([other, list]) => {
    const char = getCharacterBySlug(other)
    return char ? [{ slug: other, name: char.name, kind: list.join(', ') }] : []
  })
}
