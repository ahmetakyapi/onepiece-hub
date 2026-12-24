import Image from 'next/image'
import { cn } from '@/lib/utils'
import { getCharacterThumb } from '@/lib/constants/images'

type Theme =
  | 'luffy-sleeping'
  | 'zoro-lost'
  | 'chopper-searching'
  | 'brook-lonely'
  | 'nami-angry'

interface EmptyStateProps {
  theme?: Theme
  title?: string
  description?: string
  action?: React.ReactNode
  className?: string
}

const THEMES: Record<Theme, { face: string; defaultTitle: string; defaultDesc: string }> = {
  'luffy-sleeping': {
    face: 'luffy',
    defaultTitle: 'Burada Henüz Bir Şey Yok',
    defaultDesc: 'Luffy bile bir şey bulamadı. Başka bir yerden devam edebilirsin.',
  },
  'zoro-lost': {
    face: 'zoro',
    defaultTitle: 'Yanlış Yola Girdin',
    defaultDesc: 'Zoro da buralardaydı. Geri dönüp başka bir yoldan dene.',
  },
  'chopper-searching': {
    face: 'chopper',
    defaultTitle: 'Sonuç Bulunamadı',
    defaultDesc: 'Chopper her yere baktı. Daha kısa bir kelime dene ya da filtreleri temizle.',
  },
  'brook-lonely': {
    face: 'brook',
    defaultTitle: 'Burası Şimdilik Boş',
    defaultDesc: 'Henüz içerik eklenmemiş. İlk ekleyen sen olabilirsin.',
  },
  'nami-angry': {
    face: 'nami',
    defaultTitle: 'Bir Şeyler Ters Gitti',
    defaultDesc: 'Nami rotayı yeniden çiziyor. Birazdan tekrar dene.',
  },
}

export default function EmptyState({
  theme = 'chopper-searching',
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  const config = THEMES[theme]

  return (
    <div className={cn('animate-fade-in-up flex flex-col items-center px-6 py-14 text-center', className)}>
      <span className="relative mb-6 block h-28 w-24 -rotate-3 overflow-hidden rounded-xl border-4 border-pirate-text bg-ocean-elevated shadow-card">
        <Image src={getCharacterThumb(config.face)} alt="" fill className="object-cover object-[50%_8%]" sizes="96px" />
      </span>
      <h3 className="text-xl font-extrabold text-pirate-text sm:text-2xl">{title ?? config.defaultTitle}</h3>
      <p className="mt-2 max-w-sm text-base text-pirate-muted">{description ?? config.defaultDesc}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
