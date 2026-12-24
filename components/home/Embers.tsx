'use client'

import { useEffect, useRef } from 'react'

/* Kahraman görselindeki yanan gökyüzünden kopan kıvılcımlar. Hafif tutulur:
   en fazla 34 nokta, degrade yok, ekrandan çıkınca döngü tamamen durur,
   hareket azaltmada hiç başlamaz. */
export default function Embers() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let w = 0
    let h = 0
    const count = window.innerWidth < 768 ? 14 : 34
    const spawn = (anywhere: boolean) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: 0.7 + Math.random() * 1.9,
      vy: 0.25 + Math.random() * 0.7,
      sway: Math.random() * Math.PI * 2,
      hot: Math.random() > 0.35,
    })
    let sparks: ReturnType<typeof spawn>[] = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 1.5)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      sparks = Array.from({ length: count }, () => spawn(true))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i]
        s.y -= s.vy
        s.sway += 0.015
        s.x += Math.sin(s.sway) * 0.35
        if (s.y < -10) { sparks[i] = spawn(false); continue }
        const life = Math.min(1, s.y / (h * 0.7))
        ctx.globalAlpha = life * (0.55 + Math.sin(s.sway * 5) * 0.25)
        ctx.fillStyle = s.hot ? 'rgb(255 170 60)' : 'rgb(255 214 140)'
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }

    resize()
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting) raf = requestAnimationFrame(draw)
    })
    io.observe(canvas)
    window.addEventListener('resize', resize, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
}
