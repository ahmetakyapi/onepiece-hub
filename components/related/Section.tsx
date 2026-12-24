import { cn } from '@/lib/utils'

/** Detay sayfası bölümü: büyük başlık, isteğe bağlı açıklama, içerik. */
export default function Section({ title, note, children, className }: { title: string; note?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn('mt-16 sm:mt-20', className)}>
      <div className="reveal mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="text-2xl font-extrabold text-pirate-text sm:text-3xl">{title}</h2>
        {note && <p className="text-sm text-pirate-muted">{note}</p>}
      </div>
      {children}
    </section>
  )
}
