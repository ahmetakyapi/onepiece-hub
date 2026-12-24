import { resolveCharacterSlug } from '@/components/related/format'
import { getCharacterImage } from '@/lib/constants/images'
import type { Crew } from '@/types'

export const CREW_STATUS: Record<Crew['status'], string> = {
  active: 'Aktif',
  defeated: 'Yenildi',
  disbanded: 'Dağıldı',
  unknown: 'Bilinmiyor',
}

/** "Edward Newgate / Whitebeard" → "Edward Newgate" */
export const shortMember = (name: string) => name.split(' / ')[0]

/** Mürettebatın yüzü: kaptan, portresi yoksa ilk portreli üyenin slug'ı. */
export function crewFace(crew: Crew): string {
  const slugs = [
    resolveCharacterSlug(crew.captain ?? '', crew.captainSlug),
    ...crew.notableMembers.map((m) => resolveCharacterSlug(m.name, m.slug)),
  ]
  return slugs.find(Boolean) ?? ''
}

export const crewPortrait = (crew: Crew) => getCharacterImage(crewFace(crew))
