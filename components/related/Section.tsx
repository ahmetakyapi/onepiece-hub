import { cn } from '@/lib/utils'

/** Sayfa bölümü: sade başlık, isteğe bağlı soluk cümle, içerik. */
export default function Section({ title, note, children, className }: { title: string; note?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn('mt-20 sm:mt-28', className)}>
      <h2 className="fx-left text-2xl font-bold text-pirate-text sm:text-[2rem] sm:leading-tight">{title}</h2>
      {note && <p className="fx-left mt-2 max-w-xl text-base text-pirate-muted">{note}</p>}
      <div className="mt-6 sm:mt-8">{children}</div>
    </section>
  )
}
