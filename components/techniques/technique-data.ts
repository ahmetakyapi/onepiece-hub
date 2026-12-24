import { CHARACTERS } from '@/lib/constants/characters'
import { tidy } from '@/components/lore/text'

export type TechniqueUser = { slug: string; name: string; note: string }

export type Technique = {
  id: string
  name: string
  category: string
  users: TechniqueUser[]
}

/* Haki kayıtlarında ad karakterden karaktere değişiyor: "Haoshoku Haki (En
   Güçlü)", "Mantra (Kenbunshoku Haki)". Üçü de tek kartta toplanır. */
const HAKI_BASE = ['Kenbunshoku Haki', 'Busoshoku Haki', 'Haoshoku Haki']

function groupName(name: string): string {
  return HAKI_BASE.find((base) => name.includes(base)) ?? name
}

function build(): { shared: Technique[]; solo: Technique[] } {
  const groups = new Map<string, Technique>()
  for (const c of CHARACTERS) {
    for (const a of c.abilities) {
      const name = groupName(a.name)
      const entry = groups.get(name) ?? { id: name, name, category: a.category ?? 'Özel', users: [] }
      entry.users.push({ slug: c.slug, name: c.name, note: tidy(a.description) })
      groups.set(name, entry)
    }
  }

  const all = [...groups.values()]
  const shared = HAKI_BASE.map((n) => groups.get(n)).filter((t): t is Technique => t !== undefined)

  /* Aynı karakterin teknikleri peş peşe dizilince liste tek portreye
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
  return { shared, solo }
}

export const { shared: HAKI_TECHNIQUES, solo: TECHNIQUES } = build()
