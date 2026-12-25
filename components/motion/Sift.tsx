'use client'

import { useEffect, useRef } from 'react'

type Props = {
  as?: 'div' | 'ul' | 'ol'
  /** Görünen öğelerin kimliği; değişince liste yeniden dizilir */
  sift: string
  className?: string
  children: React.ReactNode
}

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'
const MAX = 24
const FAR = 1400

/* Süzgeç ve sıralama değişince kalan kartlar yeni yerine kayar, yeni gelenler
   art arda belirir. `offsetLeft/Top` kaydırma animasyonlarından etkilenmez. */
export default function Sift({ as: Tag = 'div', sift, className, children }: Props) {
  const ref = useRef<HTMLElement | null>(null)
  const seen = useRef<Map<Element, [number, number]> | null>(null)

  useEffect(() => {
    const items = Array.from(ref.current?.children ?? []) as HTMLElement[]
    const before = seen.current
    const now = new Map<Element, [number, number]>(items.map((el) => [el, [el.offsetLeft, el.offsetTop]]))
    seen.current = now
    if (!before || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let fresh = 0
    items.forEach((el) => {
      const old = before.get(el)
      const [x, y] = now.get(el) ?? [0, 0]
      if (old && Math.abs(old[1] - y) < FAR) {
        if (old[0] !== x || old[1] !== y) el.animate([{ translate: `${old[0] - x}px ${old[1] - y}px`, opacity: 1 }, { translate: '0 0', opacity: 1 }], { duration: 560, easing: EASE })
      } else if (fresh < MAX) {
        el.animate([{ opacity: 0, scale: 0.82 }, { opacity: 1, scale: 1 }], { duration: 460, delay: fresh++ * 28, easing: EASE, fill: 'backwards' })
      }
    })
  }, [sift])

  return <Tag ref={(n: HTMLElement | null) => { ref.current = n }} className={className}>{children}</Tag>
}
