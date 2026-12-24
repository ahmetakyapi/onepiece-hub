/** Boş sonuç: ne oldu, ne yapılır, tek düğme. */
export default function NoResults({ title, description, onReset }: { title: string; description?: string; onReset: () => void }) {
  return (
    <div className="py-20">
      <h3 className="text-2xl font-bold text-pirate-text">{title}</h3>
      <p className="mb-6 mt-2 max-w-md text-base text-pirate-muted">{description ?? 'Başka bir kelime dene ya da süzgeci temizle.'}</p>
      <button type="button" onClick={onReset} className="btn-ghost">Süzgeci Temizle</button>
    </div>
  )
}
