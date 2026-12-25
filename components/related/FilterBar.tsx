import { X } from 'lucide-react'
import SearchField from './SearchField'

type Props = {
  search?: { value: string; onChange: (value: string) => void; label: string }
  /** `FilterSelect`ler */
  children?: React.ReactNode
  /** "12 karakter": süzgeç açıkken görünür, ekran okuyucu hep duyar */
  result: string
  active: boolean
  onReset: () => void
}

/* Bütün listelerin tek süzgeç satırı: solda arama, yanında seçimler, süzünce
   altta kaç sonuç kaldığı ve tek dokunuşla temizleme. */
export default function FilterBar({ search, children, result, active, onReset }: Props) {
  return (
    <div className="mb-10 sm:mb-14">
      <div className="flex flex-wrap gap-3">
        {search && <SearchField {...search} className="basis-full sm:basis-0" />}
        {children}
      </div>
      <div className={active ? 'mt-3 flex items-center gap-2' : 'sr-only'}>
        <p role="status" className="text-base tabular-nums text-pirate-muted"><span key={result} className="pop inline-block">{result}</span></p>
        {active && (
          <button type="button" onClick={onReset} className="press inline-flex min-h-11 items-center gap-1.5 px-2 text-base font-semibold text-pirate-text">
            <X aria-hidden className="h-4 w-4 text-pirate-muted" /><span className="link-line">Temizle</span>
          </button>
        )}
      </div>
    </div>
  )
}
