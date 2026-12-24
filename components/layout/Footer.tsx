'use client'

import { ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import Link from '@/components/ui/Link'
import { motion, useReducedMotion } from 'framer-motion'
import { BrandLockup } from '@/components/brand/CompassMark'
import { FOOTER_SECTIONS } from '@/lib/constants/navigation'
import { EASE_REVEAL } from '@/lib/motion'
import SplitText from '@/components/motion/SplitText'

const GIANT = 'ONE PIECE'.split('')

/* Dev wordmark — görünür olunca harfler sırayla alttan yükselir; her harf
   üstüne gelince altına döner. Dekoratif: ekran okuyucudan gizli.

   Görünürlük KAPSAYICIDA ölçülür, harf başına değil: harfler başlangıçta
   `overflow: hidden` kutunun dışında durduğu için IntersectionObserver
   onları tamamen kırpılmış sayar ve tek tek `whileInView` hiç tetiklenmez. */
const giantLetter = {
  hidden: { y: '100%' },
  visible: (i: number) => ({ y: '0%', transition: { duration: 1.1, ease: EASE_REVEAL, delay: i * 0.05 } }),
}
const giantLetterStill = {
  hidden: { y: '100%' },
  visible: { y: '0%', transition: { duration: 0 } },
}

function GiantWordmark() {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className="relative select-none overflow-hidden px-2"
      aria-hidden
      /* `initial` sabit kalır — `reduced ? false : …` sunucuda başka,
         istemcide başka HTML verip hydration uyarısı üretiyordu. Hareket
         azaltmada harfler gecikmesiz varyantla anında yerine oturur. */
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '0px 0px -5% 0px' }}
    >
      <div className="footer-giant flex justify-center whitespace-nowrap font-extrabold">
        {GIANT.map((ch, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={reduced ? giantLetterStill : giantLetter}
            className="inline-block text-pirate-text/[0.11] transition-colors duration-500 hover:text-gold/80"
          >
            {ch === ' ' ? '\u00a0' : ch}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Footer() {
  return (
    <footer className="relative border-t border-pirate-border/20 overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20">
        {/* Kapanış çağrısı — büyük, sakin, tek eylem */}
        <div className="mb-16 flex flex-col items-start justify-between gap-8 border-b border-pirate-border/20 pb-14 sm:mb-20 md:flex-row md:items-end">
          <div>
            <SplitText
              as="p"
              className="text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
              parts={[
                { text: 'Yolculuk', className: 'text-pirate-text' },
                { text: 'Devam Ediyor', className: 'text-gold' },
              ]}
              breakAfter={[{ index: 0 }]}
            />
          </div>
          <Link
            href="/arcs"
            className="group relative flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gold/40 text-sm font-bold text-gold transition-colors duration-500 hover:text-ocean-deep sm:h-40 sm:w-40"
          >
            <span className="absolute inset-0 translate-y-full rounded-full bg-gold transition-transform duration-700 ease-expo-out group-hover:translate-y-0" />
            <span className="relative flex flex-col items-center gap-1.5">
              İzlemeye Başla
              <ArrowRight className="h-4 w-4 -rotate-45 transition-transform duration-500 group-hover:rotate-0" />
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-5 md:gap-12">
          {/* Logo + tagline — spans 2 cols */}
          <div className="col-span-2 flex flex-col items-start">
            <Link href="/" aria-label="One Piece Hub ana sayfa" className="group mb-4">
              <BrandLockup
                markSize={32}
                size="md"
                className="transition-all duration-500 group-hover:drop-shadow-[0_0_24px_rgb(var(--gold)/0.25)]"
              />
            </Link>
            <p className="mb-2 max-w-xs text-base text-pirate-muted">
              Filler&apos;sız One Piece, Türkçe ansiklopedi ve izleme takibi.
            </p>
          </div>

          {/* Link sections */}
          {FOOTER_SECTIONS.map((section) => (
            <div
              key={section.title}
            >
              <h3 className="mb-4 text-base font-bold text-pirate-text">
                {section.title}
              </h3>
              <nav className="space-y-2.5">
                {section.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    /* `py-1.5 -my-1.5`: dokunma alanını 20px'ten ~32px'e çıkarır ama
                       negatif margin ile görsel aralığı bozmaz. Mobilde footer
                       linkleri 20px yüksekliğindeydi, isabet ettirmek zordu. */
                    className="group -my-1.5 flex items-center gap-2 py-1.5 text-sm text-pirate-muted transition-all duration-300 hover:text-pirate-text"
                  >
                    <link.icon className="h-3.5 w-3.5 opacity-60 transition-all duration-300 group-hover:opacity-70 group-hover:text-gold" />
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 translate-x-0 transition-all duration-300 group-hover:opacity-30 group-hover:translate-y-0" />
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-gradient-to-r from-transparent via-pirate-border/20 to-transparent" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-pirate-muted" suppressHydrationWarning>
            &copy; {new Date().getFullYear()} One Piece Hub. Fan projesidir; One Piece, Eiichiro Oda&apos;ya aittir.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/ahmetakyapi"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 min-h-10 rounded-lg border border-pirate-border/40 px-3 py-1.5 text-sm font-medium text-pirate-muted transition-all duration-300 hover:border-gold/20 hover:text-gold"
              aria-label="GitHub profili"
            >
              <Github className="h-3 w-3" />
              ahmetakyapi
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-1.5 min-h-10 rounded-lg border border-pirate-border/40 px-3 py-1.5 text-sm font-medium text-pirate-muted transition-all duration-300 hover:border-gold/20 hover:text-gold"
              aria-label="Sayfanın başına dön"
            >
              <ArrowUpRight className="h-3 w-3 -rotate-45" />
              Başa Dön
            </button>
          </div>
        </div>
      </div>

      <GiantWordmark />
    </footer>
  )
}
