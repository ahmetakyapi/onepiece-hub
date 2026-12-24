export type CrewAffiliationId =
  | 'straw-hat'
  | 'red-hair'
  | 'heart'
  | 'blackbeard'
  | 'whitebeard'
  | 'revolutionary'

export type CrewAffiliation = {
  id: CrewAffiliationId
  name: string
}

export const CREW_AFFILIATIONS: CrewAffiliation[] = [
  {
    id: 'straw-hat',
    name: 'Hasır Şapka',
  },
  {
    id: 'red-hair',
    name: 'Kızıl Saç',
  },
  {
    id: 'heart',
    name: 'Heart',
  },
  {
    id: 'blackbeard',
    name: 'Kara Sakal',
  },
  {
    id: 'whitebeard',
    name: 'Beyaz Sakal',
  },
  {
    id: 'revolutionary',
    name: 'Devrimciler',
  },
]

const STORAGE_KEY = 'onepiece-crew-affiliation'

export function getStoredAffiliation(): CrewAffiliationId | null {
  if (typeof window === 'undefined') return null
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  if (CREW_AFFILIATIONS.some((c) => c.id === raw)) return raw as CrewAffiliationId
  return null
}

export function setStoredAffiliation(id: CrewAffiliationId | null) {
  if (typeof window === 'undefined') return
  if (id === null) {
    window.localStorage.removeItem(STORAGE_KEY)
  } else {
    window.localStorage.setItem(STORAGE_KEY, id)
  }
}

export function getAffiliationById(id: string | null | undefined): CrewAffiliation | null {
  if (!id) return null
  return CREW_AFFILIATIONS.find((c) => c.id === id) ?? null
}
