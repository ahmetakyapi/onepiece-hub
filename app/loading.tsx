/* Rota yükleniyor: saf CSS, sunucu bileşeni. */
export default function Loading() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center" aria-busy="true">
      <div role="status">
        <svg viewBox="0 0 72 72" className="h-14 w-14" fill="none" aria-hidden>
          <circle className="loader-ring" cx="36" cy="36" r="32" stroke="rgb(var(--ink) / 0.25)" strokeWidth="2.5" pathLength={1} />
          <path className="loader-needle" d="M36 9 L42 36 L36 63 L30 36 Z" fill="rgb(var(--gold))" />
        </svg>
        <span className="sr-only">Sayfa yükleniyor</span>
      </div>
    </main>
  )
}
