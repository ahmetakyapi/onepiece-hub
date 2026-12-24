'use client'

import { Moon, Sun } from 'lucide-react'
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

export function ThemeToggle({ variant = 'bar', className }: Props) {
  const { theme, mounted, toggleTheme } = useTheme()

  const isLight = mounted && theme === 'light'
  const label = !mounted ? 'Temayı Değiştir' : isLight ? 'Gece Seferine Geç' : 'Gündüz Seferine Geç'

  if (variant === 'row') {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        className={`flex min-h-12 w-full items-center justify-between text-base font-medium text-pirate-text ${className ?? ''}`}
      >
        {label}
        {isLight ? <Moon className="h-5 w-5 text-pirate-muted" /> : <Sun className="h-5 w-5 text-pirate-muted" />}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={label}
      aria-label={label}
      className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-150 hover:bg-ink/[0.07] hover:text-pirate-text ${className ?? ''}`}
    >
      {isLight ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
    </button>
  )
}
