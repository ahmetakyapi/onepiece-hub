import Image from 'next/image'
import { cn } from '@/lib/utils'
import type { Battle } from '@/types'
import { sideImage } from './battle-view'

/** İki tarafın portresi, eğik kesikle yan yana; ortada kılıç izi. `now`: pencere açılınca bir kez oynar. */
export default function Clash({ battle, sizes, now }: { battle: Battle; sizes: string; now?: boolean }) {
  return (
    <span aria-hidden className={cn('clash', now && 'clash-now')}>
      {(['side1', 'side2'] as const).map((side) => (
        <span key={side} className="side"><Image src={sideImage(battle, side)} alt="" fill sizes={sizes} /></span>
      ))}
      <span className="blade" />
    </span>
  )
}
