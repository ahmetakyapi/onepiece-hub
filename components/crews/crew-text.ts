import type { Crew } from '@/types'

export const CREW_STATUS: Record<Crew['status'], { label: string; tone: string }> = {
  active: { label: 'Aktif', tone: 'text-haki' },
  defeated: { label: 'Yenildi', tone: 'text-luffy' },
  disbanded: { label: 'Dağıldı', tone: 'text-pirate-muted' },
  unknown: { label: 'Durumu bilinmiyor', tone: 'text-pirate-muted' },
}
