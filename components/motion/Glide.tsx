'use client'

import { useCallback, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

type Props = React.HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'nav' | 'ul'
  /** Zemin imleci izlesin mi. Seçimi kendi süren listede `false`. */
  follow?: boolean
}

/* Menülerin ortak hareketi: tek zemin, imlecin altındaki `[data-g]` öğesine
   kayar; imleç çıkınca seçili olana (`data-on`) döner. Konum CSS değişkeniyle
   yazılır, render tetiklemez. Kap konumlanmış olmalı (`.glide` öyle). */
export default function Glide({ as: Tag = 'div', follow = true, className, children, ...rest }: Props) {
  const root = useRef<HTMLElement | null>(null)
  const pill = useRef<HTMLSpanElement>(null)

  const place = useCallback((el: HTMLElement | null) => {
    const box = root.current
    const p = pill.current
    if (!box || !p) return
    if (!el) { p.style.opacity = '0'; return }
    let x = 0
    let y = 0
    for (let n: HTMLElement | null = el; n && n !== box; n = n.offsetParent as HTMLElement | null) { x += n.offsetLeft; y += n.offsetTop }
    /* Görünmezken yerine sessizce geçer, soldan uçup gelmez */
    const jump = p.style.opacity !== '1'
    if (jump) p.style.transitionProperty = 'opacity'
    p.style.translate = `${x}px ${y}px`
    p.style.width = `${el.offsetWidth}px`
    p.style.height = `${el.offsetHeight}px`
    if (jump) { void p.offsetWidth; p.style.transitionProperty = '' }
    p.style.opacity = '1'
  }, [])

  const rest0 = useCallback(() => {
    const box = root.current
    const on = Array.from(box?.querySelectorAll<HTMLElement>('[data-on="true"]') ?? []).find((n) => n.closest('.glide') === box)
    place(on ?? null)
  }, [place])

  useEffect(rest0)
  useEffect(() => {
    if (!root.current) return
    const ro = new ResizeObserver(rest0)
    ro.observe(root.current)
    return () => ro.disconnect()
  }, [rest0])

  const move = (e: React.SyntheticEvent) => {
    if (!follow || ('pointerType' in e.nativeEvent && e.nativeEvent.pointerType === 'touch')) return
    const el = (e.target as Element).closest<HTMLElement>('[data-g]')
    if (el && el.closest('.glide') === root.current) place(el)
  }

  return (
    <Tag
      {...rest}
      ref={(n: HTMLElement | null) => { root.current = n }}
      className={cn('glide', className)}
      onPointerOver={move}
      onPointerLeave={rest0}
      onFocus={move}
      onBlur={rest0}
    >
      <span ref={pill} aria-hidden className="glide-pill" />
      {children}
    </Tag>
  )
}
