'use client'

import Image from 'next/image'
import { ArrowRight, Play } from 'lucide-react'
import Link from '@/components/ui/Link'
import { PLAYER_SOURCE } from '@/lib/player-config'

type Props = {
  cover: string
  arcSlug: string
  sourceUrl: string
  available: boolean
  /** Kullanıcı bu ziyarette bölümü açtı mı */
  launched: boolean
  onLaunch: () => void
  next: { href: string; title: string } | null
}

/**
 * Bölüm sahnesi: kapak, ortasında tek eylem. Video kaynağın kendi sitesinde
 * yeni sekmede açılır (bkz. `lib/player-config.ts`). Üç durum:
 * hazır · açıldı, sıradaki öne çıkar · kaynakta henüz yok.
 */
export default function LaunchStage({ cover, arcSlug, sourceUrl, available, launched, onLaunch, next }: Props) {
  return (
    <div>
      <div className="scene-dark still aspect-[16/10] sm:aspect-video">
        <Image src={cover} alt="" fill priority sizes="(min-width: 1024px) 860px, 100vw" className="launch-cover object-[50%_25%]" />
        <div aria-hidden className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 flex items-center justify-center p-5">
          {!available ? (
            <p className="max-w-sm text-center text-lg font-semibold text-pirate-text">
              Bu bölüm {PLAYER_SOURCE.name}&apos;de henüz yayında değil. Gelince buradan açılacak.
            </p>
          ) : launched && next ? (
            <div className="flex max-w-full flex-col items-center gap-4 text-center">
              <Link href={next.href} className="btn-gold max-w-full !px-6">
                <span className="truncate">Sıradaki: {next.title}</span>
                <ArrowRight className="h-4 w-4 flex-shrink-0" />
              </Link>
              <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !bg-black/50">Tekrar Aç</a>
            </div>
          ) : (
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer" onClick={onLaunch} className="btn-gold launch !min-h-[3.25rem] !px-7 !text-base">
              <Play className="h-4 w-4 fill-current" />
              Bölümü İzle
            </a>
          )}
        </div>
      </div>
      <p aria-live="polite" className="mt-3 text-sm text-pirate-muted">
        {!available ? (
          <Link href={`/arcs/${arcSlug}`} className="underline decoration-ink/25 underline-offset-4 hover:text-pirate-text">Beklerken arc&apos;ın hikâyesini oku</Link>
        ) : launched ? (
          'Bölüm yan sekmede açıldı ve izlendi olarak işaretlendi.'
        ) : (
          `${PLAYER_SOURCE.name}'de yeni sekmede açılır.`
        )}
      </p>
    </div>
  )
}
