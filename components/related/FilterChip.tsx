'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import Glide from '@/components/motion/Glide'
import { cn } from '@/lib/utils'

type Props = { active: boolean; onClick: () => void; label: string }

/** Süzgeç sekmesi: seçili olanın zemini `FilterRail` içinde kayar. 44px hedef. */
export default function FilterChip({ active, onClick, label }: Props) {
  return (
    <button
      type="button"
      data-g
      data-on={active}
      aria-pressed={active}
      onClick={onClick}
      className={cn('press inline-flex h-11 flex-shrink-0 items-center whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors duration-200', active ? 'text-pirate-text' : 'text-pirate-muted hover:text-pirate-text')}
    >
      {label}
    </button>
  )
}

/** Yana kayan süzgeç satırı. 6'dan çok seçenekte bunun yerine `FilterSelect` kullan. */
export function FilterRail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <Glide className="glide-round flex w-max gap-1">{children}</Glide>
    </div>
  )
}

export type SelectOption = { value: string; label: string }

const TYPE_RESET = 600

/* Çok seçenekli süzgeç ve sıralama. Yerel `<select>` listesi canlandırılamadığı
   için ARIA "select-only combobox": odak düğmede kalır, oklar listede gezer,
   harf yazınca o seçeneğe atlar. */
export function FilterSelect({ label, value, onChange, options, className }: {
  label: string
  value: string
  onChange: (value: string) => void
  options: readonly SelectOption[]
  className?: string
}) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [right, setRight] = useState(false)
  const root = useRef<HTMLSpanElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const typed = useRef({ text: '', at: 0 })
  const selected = Math.max(0, options.findIndex((o) => o.value === value))

  useEffect(() => {
    if (!open) return
    const away = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [open])

  /* Yalnız listenin kendisi kayar, sayfa kaymaz */
  useEffect(() => {
    const box = list.current
    const el = box?.querySelector<HTMLElement>(`[data-i="${active}"]`)
    if (!open || !box || !el) return
    if (el.offsetTop < box.scrollTop) box.scrollTop = el.offsetTop - 8
    else if (el.offsetTop + el.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = el.offsetTop + el.offsetHeight - box.clientHeight + 8
  }, [open, active])

  const show = () => {
    const box = root.current?.getBoundingClientRect()
    setRight(!!box && box.left + 288 > window.innerWidth)
    setActive(selected)
    setOpen(true)
  }
  const pick = (i: number) => { setOpen(false); if (options[i].value !== value) onChange(options[i].value) }

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = options.length - 1
    const to = (i: number) => { e.preventDefault(); if (open) setActive(Math.min(last, Math.max(0, i))); else show() }
    if (e.key === 'ArrowDown') to(active + 1)
    else if (e.key === 'ArrowUp') to(active - 1)
    else if (open && e.key === 'Home') to(0)
    else if (open && e.key === 'End') to(last)
    else if (e.key === 'Enter' || (e.key === ' ' && !typed.current.text)) { e.preventDefault(); if (open) pick(active); else show() }
    else if (open && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setOpen(false) }
    else if (open && e.key === 'Tab') setOpen(false)
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const t = typed.current
      t.text = (e.timeStamp - t.at > TYPE_RESET ? '' : t.text) + e.key.toLocaleLowerCase('tr-TR')
      t.at = e.timeStamp
      const hit = options.findIndex((o) => o.label.toLocaleLowerCase('tr-TR').startsWith(t.text))
      if (hit >= 0) { if (!open) show(); setActive(hit) }
    }
  }

  return (
    <span ref={root} className={cn('relative inline-flex min-w-0', open && 'z-30', className)}>
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        onBlur={(e) => { if (!root.current?.contains(e.relatedTarget)) setOpen(false) }}
        className="press select-btn relative flex h-12 w-full min-w-0 items-center rounded-full bg-ocean-surface pl-5 pr-11 text-left text-sm font-semibold text-pirate-text transition-colors duration-200 hover:bg-ocean-elevated"
      >
        <span className="block min-w-0 overflow-clip"><span key={value} className="roll-in block truncate">{options[selected]?.label}</span></span>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 text-pirate-muted" />
      </button>
      {open && (
        <div
          ref={list}
          id={`${id}-list`}
          role="listbox"
          aria-label={label}
          data-lenis-prevent
          onPointerDown={(e) => e.preventDefault()}
          className={cn('unroll scrollbar-thin absolute top-full mt-2 max-h-80 w-max min-w-full max-w-[min(18rem,calc(100vw-2.5rem))] overflow-y-auto overscroll-contain rounded-3xl bg-ocean-surface p-2 shadow-float', right ? 'right-0' : 'left-0')}
        >
          <Glide follow={false} className="cascade">
            {options.map((o, i) => (
              <div
                key={o.value}
                id={`${id}-${i}`}
                role="option"
                data-g
                data-i={i}
                data-on={i === active}
                aria-selected={i === selected}
                onPointerMove={() => { if (i !== active) setActive(i) }}
                onClick={() => pick(i)}
                className="flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-2xl px-4 py-2 text-sm font-medium text-pirate-text"
              >
                {o.label}
                {i === selected && <Check aria-hidden className="h-4 w-4 flex-shrink-0 text-gold" />}
              </div>
            ))}
          </Glide>
        </div>
      )}
    </span>
  )
}
