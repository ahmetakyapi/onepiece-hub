import Image from 'next/image'
import { getCharacterImage } from '@/lib/constants/images'

/** Boş süzgeç sonucu: yolunu kaybeden Zoro ve tek çıkış düğmesi. */
export default function NoResults({ title, description, onReset }: { title: string; description: string; onReset: () => void }) {
  return (
    <div className="scene-dark relative overflow-hidden rounded-2xl bg-ocean-deep shadow-card">
      <div aria-hidden className="absolute inset-y-0 right-0 w-2/5 max-w-sm [clip-path:polygon(28%_0,100%_0,100%_100%,0_100%)]">
        <Image src={getCharacterImage('zoro')} alt="" fill sizes="384px" className="object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-r from-ocean-deep/70 to-transparent" />
      </div>
      <div className="relative w-3/5 p-6 sm:p-10">
        <h3 className="text-xl font-extrabold text-pirate-text sm:text-2xl">{title}</h3>
        <p className="mb-6 mt-2 max-w-md text-base text-pirate-text/80">{description}</p>
        <button type="button" onClick={onReset} className="btn-gold">Süzgeci Temizle</button>
      </div>
    </div>
  )
}
