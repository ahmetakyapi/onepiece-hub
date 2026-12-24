/* Her gezinmede sayfa içeriği yumuşakça belirir — rota perdesi kalkarken
   ve perdesiz gezinmede (geri/ileri tuşu, programatik push) aynı his.

   YALNIZCA opacity. `transform`/`filter` YAZMA: ikisi de containing block
   yaratır ve sayfadaki `position: fixed` öğeleri (pencereler) hapseder. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>
}
