'use client'

import { useEffect } from 'react'

/* İmleç konumunu altındaki karta (`.card`) ve kahramana (`[data-parallax]`) CSS
   değişkeni olarak yazar. Tek dinleyici, kare başına bir yazım; kartlar
   sunucu bileşeni kalır. Dokunmatikte ve hareket azaltmada çalışmaz. */
const TILT = 9

export default function CardLight() {
  useEffect(() => {
    const ok = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!ok.matches) return
    let frame = 0
    let last: PointerEvent
    const write = () => {
      frame = 0
      const target = last.target as Element | null
      const card = target?.closest?.<HTMLElement>('.card')
      if (card) {
        const box = card.getBoundingClientRect()
        const x = (last.clientX - box.left) / box.width
        const y = (last.clientY - box.top) / box.height
        card.style.setProperty('--mx', `${x * 100}%`)
        card.style.setProperty('--my', `${y * 100}%`)
        card.style.setProperty('--rx', `${(0.5 - y) * TILT}deg`)
        card.style.setProperty('--ry', `${(x - 0.5) * TILT}deg`)
      }
      const scene = target?.closest?.<HTMLElement>('[data-parallax]')
      if (scene) {
        scene.style.setProperty('--px', String(last.clientX / window.innerWidth - 0.5))
        scene.style.setProperty('--py', String(last.clientY / window.innerHeight - 0.5))
      }
    }
    const onMove = (e: PointerEvent) => {
      last = e
      if (!frame) frame = requestAnimationFrame(write)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(frame) }
  }, [])
  return null
}
