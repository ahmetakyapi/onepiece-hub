'use client'

import { Moon, Sun } from 'lucide-react'
import { flushSync } from 'react-dom'
import { useTheme } from '@/hooks/useTheme'

/* "Gece seferi" ⇄ "gündüz seferi" anahtarı.

   `mounted` guard: blocking script `data-theme`'i sunucudan gelen HTML'e
   göre değiştirebilir, o yüzden ikon hydrate olana kadar nötr kalır —
   yoksa React "sunucuda ay, istemcide güneş" uyumsuzluğu veriyor. */

type Props = {
  /** `bar` header'daki pill sırasına, `row` mobil çekmecedeki satıra oturur. */
  variant?: 'bar' | 'row'
  className?: string
}

type Transition = { finished: Promise<void> }

/** Yeni tema, düğmenin olduğu yerden daire gibi yayılır (`details.css`). */
function wipe(from: HTMLElement, apply: () => void) {
  const doc = document as unknown as { startViewTransition?: (cb: () => void) => Transition }
  if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { apply(); return }
  const box = from.getBoundingClientRect()
  const html = document.documentElement
  html.style.setProperty('--tx', `${box.right - 22}px`)
  html.style.setProperty('--ty', `${box.top + box.height / 2}px`)
  html.setAttribute('data-theme-wipe', '')
  doc.startViewTransition(() => flushSync(apply)).finished.finally(() => html.removeAttribute('data-theme-wipe'))
}

/** Güneş batar, ay doğar. */
function Sky({ light }: { light: boolean }) {
  return (
    <span aria-hidden className="sky">
      <Moon data-away={!light} className="h-5 w-5" />
      <Sun data-away={light} className="h-5 w-5" />
    </span>
  )
}

export function ThemeToggle({ variant = 'bar', className }: Props) {
  const { theme, mounted, toggleTheme } = useTheme()

  const isLight = mounted && theme === 'light'
  const label = !mounted ? 'Temayı Değiştir' : isLight ? 'Gece Seferine Geç' : 'Gündüz Seferine Geç'

  if (variant === 'row') {
    return (
      <button
        type="button"
        onClick={(e) => wipe(e.currentTarget, toggleTheme)}
        className={`flex min-h-12 w-full items-center justify-between text-base font-medium text-pirate-text ${className ?? ''}`}
      >
        {label}
        <span className="text-pirate-muted"><Sky light={isLight} /></span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={(e) => wipe(e.currentTarget, toggleTheme)}
      title={label}
      aria-label={label}
      className={`ico flex h-11 w-11 items-center justify-center rounded-full transition-[color,background-color,scale] duration-150 hover:bg-ink/[0.07] hover:text-pirate-text ${className ?? ''}`}
    >
      <Sky light={isLight} />
    </button>
  )
}
