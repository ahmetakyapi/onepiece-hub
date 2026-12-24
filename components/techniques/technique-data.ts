import { CHARACTERS } from '@/lib/constants/characters'
import { tidy } from '@/components/related/format'

export type TechniqueUser = { slug: string; name: string; note: string }

export type Technique = {
  id: string
  name: string
  category: string
  description: string
  users: TechniqueUser[]
  /** Kullananlar tek tek yazılmaz, bu adrese gidilir */
  href?: string
}

/* Haki kayıtlarında ad karakterden karaktere değişiyor: "Haoshoku Haki (En
   Güçlü)", "Mantra (Kenbunshoku Haki)". Üçü de tek satırda toplanır, ayrıntısı
   /haki sayfasında. */
const HAKI: Record<string, string> = {
  'Kenbunshoku Haki': 'Rakibin varlığını, niyetini ve ustalarda birkaç saniye sonrasını görür.',
  'Busoshoku Haki': 'Bedeni ya da silahı görünmez bir zırhla kaplar, Logia bedenlerine dokunur.',
  'Haoshoku Haki': 'İradesi zayıf olanı bayıltır. Doğuştan gelir, sonradan öğrenilmez.',
}
const HAKI_BASE = Object.keys(HAKI)

function groupName(name: string): string {
  return HAKI_BASE.find((base) => name.includes(base)) ?? name
}

function build(): Technique[] {
  const groups = new Map<string, Technique>()
  for (const c of CHARACTERS) {
    for (const a of c.abilities) {
      const name = groupName(a.name)
      const entry = groups.get(name) ?? { id: name, name, category: a.category ?? 'Özel', description: HAKI[name] ?? tidy(a.description), users: [], href: HAKI[name] && '/haki' }
      entry.users.push({ slug: c.slug, name: c.name.replace(/\s*\(.*\)/, ''), note: tidy(a.description) })
      groups.set(name, entry)
    }
  }

  const all = [...groups.values()]
  const shared = HAKI_BASE.map((n) => groups.get(n)).filter((t): t is Technique => t !== undefined)

  /* Aynı karakterin teknikleri peş peşe dizilince liste tek kişiye
     dönüyor. Her turda karakter başına bir teknik alınır. */
  const byOwner = new Map<string, Technique[]>()
  for (const t of all) {
    if (HAKI_BASE.includes(t.name)) continue
    const owner = t.users[0].slug
    byOwner.set(owner, [...(byOwner.get(owner) ?? []), t])
  }
  const queues = [...byOwner.values()]
  const solo: Technique[] = []
  for (let round = 0; queues.some((q) => q.length > round); round++) {
    for (const q of queues) if (q[round]) solo.push(q[round])
  }
  return [...shared, ...solo]
}

export const TECHNIQUES = build()
