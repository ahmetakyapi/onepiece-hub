import type { Config } from 'tailwindcss'

/* Palet tokenları `app/globals.css` içinde RGB kanal üçlüsü olarak tanımlı
   (`--ocean-deep: 6 14 26`). Burada `rgb(var(--x) / <alpha-value>)` sarmalı
   sayesinde `bg-ocean-deep` de `bg-ocean-deep/40` de çalışır — ve ikisi de
   `<html data-theme>` değişince otomatik olarak tema değiştirir.

   Bu yüzden bileşenlerde renk sınıfı değiştirmeye gerek yok: 3300'den fazla
   `bg-` · `text-` · `border-` kullanımı tek yerden iki temaya bağlandı. */
const token = (name: string) => `rgb(var(${name}) / <alpha-value>)`

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  /* Tema `<html data-theme="light|dark">` ile sürülür (next-themes yok —
     `ThemeProvider` custom). `dark:` varyantı yine de çalışsın diye selector
     olarak data-attribute veriliyor. */
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      /* Yükseklik tabanlı varyant. Yatay mobilde ve kısa masaüstü pencerelerinde
         modal chrome'unu kısmak için; genişlik breakpoint'leriyle çakışmaz. */
      screens: {
        short: { raw: '(max-height: 500px)' },
      },
      /* Okunur ölçek: sitenin en küçük metni 13px. `text-[9px]`…`text-[12px]`
         gibi elle ölçü yazma, `text-xs` zaten en küçüğü. */
      fontSize: {
        xs:   ['0.8125rem', { lineHeight: '1.2rem' }],
        sm:   ['0.9375rem', { lineHeight: '1.45rem' }],
        base: ['1.0625rem', { lineHeight: '1.7rem' }],
      },
      fontFamily: {
        sans: ['var(--font-sans)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      colors: {
        ocean: {
          deep:     token('--ocean-deep'),
          surface:  token('--ocean-surface'),
          elevated: token('--ocean-elevated'),
        },
        gold: {
          DEFAULT: token('--gold'),
        },
        /* Dolgu altını: çubuk ve seçili nokta. Yazıda `gold` kullan. */
        sun: token('--sun'),
        luffy: {
          DEFAULT: token('--luffy'),
        },
        pirate: {
          text:   token('--pirate-text'),
          muted:  token('--pirate-muted'),
          border: token('--pirate-border'),
          /* Üçüncül metin — "sırada / izlenmedi" satırları, pasif rozetler.
             Tasarımda dark `#3d5a7a`, light `#9aa7b5`. */
          dim:    token('--pirate-dim'),
        },
        /* İzlendi / tamamlandı durumu. Dark #22c55e · light #16a34a. */
        haki: {
          DEFAULT: token('--haki'),
          deep:    token('--haki-deep'),
        },
        /* Metin rengiyle aynı yönde saydam katman: dark'ta beyaz, light'ta
           lacivert. `bg-white/[0.04]` yerine `bg-ink/[0.04]` yazılır — light
           temada beyaz üstüne beyaz yıkama görünmez oluyordu. */
        ink: token('--ink'),

      },
      borderRadius: {
        'xl': '14px',
        '2xl': '20px',
        '3xl': '28px',
      },
      boxShadow: {
        /* Yalnız gerçekten yüzen katman (menü, pencere) gölge taşır */
        'float': '0 24px 60px -12px rgb(0 0 0 / 0.45)',
      },
    },
  },
  plugins: [],
}

export default config
