/** Listenin içindeki grup başlığı (saga, tür, kademe, dönem): ad ve altında soluk satır. */
export default function GroupHead({ id, title, note, children }: { id?: string; title: React.ReactNode; note?: string; children?: React.ReactNode }) {
  return (
    <div className="fx-left">
      <h2 id={id} className="title-group">{title}</h2>
      {note && <p className="mt-1 text-base tabular-nums text-pirate-muted">{note}</p>}
      {children}
    </div>
  )
}
