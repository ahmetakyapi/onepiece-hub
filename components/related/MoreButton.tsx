/** Uzun listenin sonu: kaç tane kaldığını da söyler. */
export default function MoreButton({ left, onClick }: { left: number; onClick: () => void }) {
  if (left <= 0) return null
  return (
    <button type="button" onClick={onClick} className="btn-ghost mx-auto mt-12 flex">
      Daha Fazla Göster<span className="tabular-nums text-pirate-muted">{left}</span>
    </button>
  )
}
