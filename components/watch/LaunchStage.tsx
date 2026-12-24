'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Clock, ExternalLink, Hourglass, Play, RotateCcw } from 'lucide-react'
import Link from '@/components/ui/Link'
import { EASE } from '@/lib/variants'
import { PLAYER_SOURCE } from '@/lib/player-config'

type Props = {
  cover: string
  arcName: string
  arcSlug: string
  episodeTitle: string
  globalEpisode: number
  duration: string
  sourceUrl: string
  available: boolean
  /** Kullanıcı bu ziyarette bölümü açtı mı */
  launched: boolean
  watched: boolean
  onLaunch: () => void
  next: { href: string; title: string } | null
}

/**
 * Bölüm sahnesi. Video kaynağın kendi sitesinde yeni sekmede açılır
 * (bkz. `lib/player-config.ts`); bu sahne üç durumdan birini gösterir:
 * izlemeye hazır · açıldı, dönünce sıradaki · kaynakta henüz yok.
 */
export default function LaunchStage({
  cover, arcName, arcSlug, episodeTitle, globalEpisode, duration,
  sourceUrl, available, launched, watched, onLaunch, next,
}: Props) {
  const state = !available ? 'soon' : launched ? 'launched' : 'ready'

  return (
    <div className="scene-dark relative overflow-hidden rounded-3xl bg-ocean-deep shadow-card">
      <div aria-hidden className="absolute inset-0">
        <Image src={cover} alt="" fill priority sizes="100vw" className="scale-110 object-cover opacity-30 blur-2xl" />
        <div className="absolute inset-0 bg-gradient-to-r from-ocean-deep via-ocean-deep/80 to-ocean-deep/20" />
      </div>

      {/* Kapak net boyunda kalsın diye tam ekran değil, eğik kesilmiş şerit */}
      <div aria-hidden className="hero-strip absolute -right-[6%] top-0 hidden h-full w-[44%] sm:block">
        <Image src={cover} alt="" fill priority sizes="40vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ocean-deep/50 to-transparent" />
      </div>
      <div aria-hidden className="relative h-44 sm:hidden">
        <Image src={cover} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col justify-center px-6 pb-8 pt-2 sm:min-h-[27rem] sm:max-w-[60%] sm:px-10 sm:py-10 lg:px-12">
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-pirate-muted">
          <span className="font-semibold text-gold">Bölüm {globalEpisode}</span>
          <span>{arcName}</span>
          {duration && (
            <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{duration}</span>
          )}
          {watched && (
            <span className="inline-flex items-center gap-1 font-semibold text-haki"><Check className="h-3.5 w-3.5" />İzlendi</span>
          )}
        </div>
        <h1 className="text-3xl font-extrabold text-pirate-text sm:text-4xl lg:text-5xl">{episodeTitle}</h1>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={state}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="mt-7"
          >
            {state === 'ready' && (
              <>
                <a href={sourceUrl} target="_blank" rel="noopener noreferrer" onClick={onLaunch} className="btn-gold !px-7 !py-4 !text-base">
                  <Play className="h-5 w-5 fill-current" />
                  Bölümü İzle
                  <ExternalLink className="h-4 w-4 opacity-70" />
                </a>
                <p className="mt-4 max-w-sm text-sm text-pirate-muted">
                  {PLAYER_SOURCE.name}&apos;de yeni sekmede açılır. Türkçe altyazılı, filler&apos;sız. Bu sayfa kaldığın yeri tutar.
                </p>
              </>
            )}

            {state === 'launched' && (
              <>
                <p className="max-w-sm text-base text-pirate-text/85">
                  İyi seyirler. Bölüm yan sekmede açıldı ve izlendi olarak işaretlendi.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {next && (
                    <Link href={next.href} className="btn-gold max-w-full !px-6 !py-3.5">
                      <span className="truncate">Sıradaki: {next.title}</span>
                      <ArrowRight className="h-4 w-4 flex-shrink-0" />
                    </Link>
                  )}
                  <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-5 !py-3.5">
                    <RotateCcw className="h-4 w-4" />
                    Tekrar Aç
                  </a>
                </div>
              </>
            )}

            {state === 'soon' && (
              <>
                <p className="flex max-w-md items-start gap-3 text-base text-pirate-text/85">
                  <Hourglass className="mt-1 h-5 w-5 flex-shrink-0 text-gold" />
                  <span>
                    Bu bölüm {PLAYER_SOURCE.name}&apos;de henüz yayında değil. Kaynaktaki son bölüm {PLAYER_SOURCE.lastEpisode}; yenisi gelince buradan açılacak.
                  </span>
                </p>
                <Link href={`/arcs/${arcSlug}`} className="btn-gold mt-6 !px-6 !py-3.5">
                  Arc Rehberini Oku
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
