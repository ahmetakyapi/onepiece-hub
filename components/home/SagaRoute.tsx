'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import Link from '@/components/ui/Link'
import { cn } from '@/lib/utils'

export type RouteStop = { slug: string; name: string; tagline: string; image: string
  thumb: string; meta: string }

/* Saga rotası. Solda adlar akar, sağda tek görsel sabit durur; ekranın
   ortasına gelen ad koyulaşır, yeni kapak alttan açılarak öncekini örter. Telefonda küçük kapaklı
   düz liste. Sticky'nin atalarında `overflow-hidden` olmamalı. */
export default function SagaRoute({ stops }: { stops: RouteStop[] }) {
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list || !window.matchMedia('(min-width: 1024px)').matches) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
      },
      { rootMargin: '-46% 0px -46% 0px' },
    )
    for (const li of Array.from(list.children)) io.observe(li)
    return () => io.disconnect()
  }, [])

  return (
    <div className="mt-10 lg:mt-4 lg:grid lg:grid-cols-[1fr_1.05fr] lg:gap-20">
      <ol ref={listRef} className="lg:py-[16vh]">
        {stops.map((s, i) => (
          <li key={s.slug} data-i={i}>
            <Link
              href={`/sagas/${s.slug}`}
              className={cn(
                'group flex items-center gap-4 py-3 transition-[color,transform] duration-500 lg:block lg:py-5',
                i === active ? 'lg:translate-x-4 lg:text-pirate-text' : 'lg:text-pirate-dim lg:hover:text-pirate-muted',
              )}
            >
              <span className="still fx-wipe block h-[4.5rem] w-24 flex-shrink-0 lg:hidden">
                <Image src={s.thumb} alt="" fill sizes="96px" />
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-semibold leading-tight tracking-[-0.02em] lg:text-[3.25rem] lg:font-bold lg:leading-[1.05] lg:tracking-[-0.035em]">{s.name}</span>
                <span className={cn('mt-1 block text-sm text-pirate-muted transition-opacity duration-300 lg:mt-2 lg:text-base', i !== active && 'lg:opacity-0')}>
                  {s.tagline}, {s.meta}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="hidden lg:block">
        <div className="sticky top-[18vh]">
          <div className="still h-[64vh] w-full">
            {stops.map((s, i) => (
              <Image
                key={s.slug}
                src={s.image}
                alt=""
                fill
                loading="lazy"
                sizes="640px"
                style={{ clipPath: i <= active ? 'inset(0)' : 'inset(100% 0 0 0)', scale: i === active ? 1 : 1.12, transition: 'clip-path 0.8s cubic-bezier(0.76,0,0.24,1), scale 1.1s cubic-bezier(0.16,1,0.3,1)' }}
                className="object-[50%_25%]"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
