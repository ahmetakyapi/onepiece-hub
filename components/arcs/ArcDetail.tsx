'use client'

import Image from 'next/image'
import { ArrowLeft, ArrowRight, BrainCircuit, Check, Clock, Play } from 'lucide-react'
import Link from '@/components/ui/Link'
import PageHero from '@/components/wiki/PageHero'
import CommentSection from '@/components/ui/CommentSection'
import FavoriteButton from '@/components/ui/FavoriteButton'
import { ARCS, getGlobalEpisodeNumber } from '@/lib/constants/arcs'
import { BATTLES } from '@/lib/constants/battles'
import { getCharacterBySlug } from '@/lib/constants/characters'
import { getArcImage, getCharacterImage, getCharacterThumb } from '@/lib/constants/images'
import { QUIZZES } from '@/lib/constants/quizzes'
import { getSagaName } from '@/lib/constants/sagas'
import { formatRuntime, getArcRuntimeSeconds } from '@/lib/constants/stats'
import { isEpisodeAvailable } from '@/lib/player-config'
import { useWatchedEpisodes } from '@/hooks/useWatchedEpisodes'
import type { Arc } from '@/types'

function Neighbor({ arc, dir }: { arc: Arc; dir: 'prev' | 'next' }) {
  const next = dir === 'next'
  return (
    <Link href={`/arcs/${arc.slug}`} className="scene-dark group relative flex h-40 flex-1 overflow-hidden rounded-2xl bg-ocean-elevated sm:h-52">
      <Image src={getArcImage(arc.slug)} alt="" fill sizes="(min-width: 640px) 50vw, 50vw" className="object-cover object-[50%_25%] transition-transform duration-1000 ease-expo-out group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/70 via-40% to-ocean-deep/10" />
      <div className={`relative mt-auto w-full p-4 sm:p-6 ${next ? 'text-right' : ''}`}>
        <p className={`flex items-center gap-1.5 text-sm text-pirate-text/80 ${next ? 'justify-end' : ''}`}>
          {!next && <ArrowLeft className="h-4 w-4" />}
          {next ? 'Sonraki' : 'Önceki'}
          {next && <ArrowRight className="h-4 w-4" />}
        </p>
        <p className="mt-1 text-lg font-extrabold leading-tight text-pirate-text group-hover:text-gold sm:text-3xl">{arc.name}</p>
      </div>
    </Link>
  )
}

export default function ArcDetailClient({ arc }: { arc: Arc }) {
  const { isWatched, watchedCount } = useWatchedEpisodes()

  const firstGlobal = getGlobalEpisodeNumber(arc.slug, 1)
  const available = isEpisodeAvailable(firstGlobal)
  const seconds = getArcRuntimeSeconds(arc.slug)
  const watched = watchedCount(arc.episodes.map((e) => e.slug))
  const nextUp = arc.episodes.find((e) => !isWatched(e.slug) && isEpisodeAvailable(getGlobalEpisodeNumber(arc.slug, e.number))) ?? arc.episodes[0]
  const cast = arc.characters.flatMap((slug) => getCharacterBySlug(slug) ?? [])
  const battles = BATTLES.filter((b) => b.arcSlug === arc.slug)
  const hasQuiz = QUIZZES.some((q) => q.arcSlug === arc.slug)
  const index = ARCS.findIndex((a) => a.slug === arc.slug)
  const prev = ARCS[index - 1]
  const next = ARCS[index + 1]

  return (
    <main className="relative min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav aria-label="Konum" className="mb-4 flex items-center gap-2 text-sm text-pirate-muted">
          <Link href="/arcs" className="py-2 transition-colors hover:text-gold">Arc&apos;lar</Link>
          <span aria-hidden>/</span>
          <Link href={`/sagas/${arc.saga}`} className="py-2 transition-colors hover:text-gold">{getSagaName(arc.saga)} Saga</Link>
        </nav>

        <PageHero
          title={arc.name}
          description={arc.summary}
          arcs={[arc.slug]}
          transitionName={`arc-image-${arc.slug}`}
          stats={[
            { value: arc.episodeCount, label: 'Bölüm' },
            ...(available && seconds > 0 ? [{ value: formatRuntime(seconds), label: 'Süre' }] : []),
            { value: `${firstGlobal}-${firstGlobal + arc.episodeCount - 1}`, label: 'One Pace no' },
          ]}
        >
          <div className="flex flex-wrap items-center gap-3">
            {available ? (
              <Link href={`/arcs/${arc.slug}/${nextUp.slug}`} className="btn-gold !px-6 !py-3.5 !text-base">
                <Play className="h-5 w-5 fill-current" />
                {watched > 0 && watched < arc.episodeCount ? `Bölüm ${nextUp.number} ile devam et` : 'İzlemeye Başla'}
              </Link>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-xl border border-gold/30 bg-gold/10 px-5 py-3.5 text-base font-semibold text-gold">
                <Clock className="h-5 w-5" />
                Türkçe altyazı bekleniyor
              </span>
            )}
            {hasQuiz && (
              <Link href={`/quiz/${arc.slug}`} className="btn-ghost !px-5 !py-3.5 !text-base">
                <BrainCircuit className="h-5 w-5" />
                Quiz Çöz
              </Link>
            )}
            <FavoriteButton targetType="arc" targetSlug={arc.slug} className="!h-12 !w-12" />
          </div>
        </PageHero>

        <div className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-14">
          {/* ── Bölümler ── */}
          <section aria-labelledby="bolumler" className="min-w-0">
            <div className="flex items-baseline justify-between gap-4">
              <h2 id="bolumler" className="text-3xl font-extrabold text-pirate-text sm:text-4xl">Bölümler</h2>
              {watched > 0 && <p className="text-base text-pirate-muted">{watched}/{arc.episodeCount} izlendi</p>}
            </div>
            {watched > 0 && (
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ink/[0.07]">
                <div className="h-full origin-left rounded-full bg-gold transition-transform duration-700" style={{ transform: `scaleX(${watched / arc.episodeCount})` }} />
              </div>
            )}
            <ol className="mt-5 divide-y divide-pirate-border/25">
              {arc.episodes.map((ep) => {
                const seen = isWatched(ep.slug)
                return (
                  <li key={ep.slug} className="[content-visibility:auto] [contain-intrinsic-size:auto_6rem]">
                    <Link href={`/arcs/${arc.slug}/${ep.slug}`} className="group flex items-start gap-4 rounded-xl px-2 py-4 transition-colors hover:bg-ink/[0.04] sm:gap-6 sm:px-4 sm:py-5">
                      <span className={`stat-number w-9 flex-shrink-0 pt-0.5 text-2xl font-extrabold leading-none transition-colors group-hover:text-gold sm:w-12 sm:text-3xl ${seen ? 'text-gold' : 'text-pirate-dim'}`}>
                        {ep.number}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-base font-bold text-pirate-text transition-colors group-hover:text-gold sm:text-lg">{ep.title}</span>
                        {ep.summary && <span className="mt-1 line-clamp-2 text-sm text-pirate-muted sm:text-base">{ep.summary}</span>}
                      </span>
                      <span className="flex flex-shrink-0 items-center gap-3 pt-1 text-sm text-pirate-muted">
                        {!available ? 'Yakında' : <span className="hidden tabular-nums sm:inline">{ep.duration}</span>}
                        {seen
                          ? <Check className="h-5 w-5 text-gold" aria-label="İzlendi" />
                          : <Play className="h-5 w-5 transition-colors group-hover:text-gold" aria-hidden />}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ol>
          </section>

          {/* ── Yan bilgi ── */}
          <aside className="space-y-10">
            {(arc.location || arc.villain) && (
              <dl className="grid grid-cols-2 gap-6 lg:grid-cols-1">
                {arc.location && (
                  <div>
                    <dt className="text-sm text-pirate-muted">Nerede</dt>
                    <dd className="mt-1 text-lg font-bold text-pirate-text">{arc.location}</dd>
                  </div>
                )}
                {arc.villain && (
                  <div>
                    <dt className="text-sm text-pirate-muted">Kime karşı</dt>
                    <dd className="mt-1 text-lg font-bold text-pirate-text">{arc.villain}</dd>
                  </div>
                )}
              </dl>
            )}

            {cast.length > 0 && (
              <section>
                <h2 className="text-2xl font-extrabold text-pirate-text">Sahnede</h2>
                <ul className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-4">
                  {cast.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/characters/${c.slug}`} className="group block text-center">
                        <Image
                          src={getCharacterThumb(c.slug)}
                          alt=""
                          width={80}
                          height={80}
                          className="aspect-square w-full rounded-2xl object-cover object-top ring-gold transition-shadow group-hover:ring-2"
                        />
                        <span className="mt-1.5 line-clamp-2 text-xs font-semibold leading-tight text-pirate-text group-hover:text-gold">{c.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {arc.keyEvents.length > 0 && (
              <section>
                <h2 className="text-2xl font-extrabold text-pirate-text">Dönüm noktaları</h2>
                <ol className="mt-4 space-y-4 border-l-2 border-gold/30 pl-5">
                  {arc.keyEvents.map((event) => (
                    <li key={event} className="relative text-base text-pirate-muted before:absolute before:-left-[1.62rem] before:top-[0.55em] before:h-2 before:w-2 before:rounded-full before:bg-gold">
                      {event}
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </aside>
        </div>

        {arc.detailedSummary && (
          <section className="mt-16 max-w-3xl sm:mt-24">
            <h2 className="text-3xl font-extrabold text-pirate-text sm:text-4xl">Hikâye</h2>
            <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-pirate-muted sm:text-lg sm:leading-relaxed">{arc.detailedSummary}</p>
            {arc.themes.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {arc.themes.map((t) => <li key={t} className="chip !cursor-default">{t}</li>)}
              </ul>
            )}
          </section>
        )}

        {battles.length > 0 && (
          <section className="mt-16 sm:mt-24">
            <h2 className="text-3xl font-extrabold text-pirate-text sm:text-4xl">Dövüşler</h2>
            <div className="mt-6 flex flex-wrap gap-4">
              {battles.map((b) => {
                const pair = [b.participantSlugs?.side1?.[0], b.participantSlugs?.side2?.[0]].flatMap((s) => (s ? getCharacterImage(s) || [] : []))
                return (
                  <Link key={b.slug} href="/battles" className="scene-dark group relative h-64 min-w-0 flex-[1_1_100%] overflow-hidden rounded-2xl bg-ocean-elevated sm:flex-[1_1_22rem]">
                    <div aria-hidden className="absolute inset-0 flex">
                      {pair.map((src, i) => (
                        <div key={src} className={`relative h-full flex-1 overflow-hidden ${pair.length === 1 ? '' : i === 0 ? '-mr-[6%] [clip-path:polygon(0_0,100%_0,84%_100%,0_100%)]' : '-ml-[6%] [clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]'}`}>
                          <Image src={src} alt="" fill sizes="(min-width: 640px) 25vw, 50vw" className="object-cover object-top transition-transform duration-1000 ease-expo-out group-hover:scale-105" />
                        </div>
                      ))}
                      {pair.length === 1 && <div className="flex-1" />}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/60 via-40% to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <h3 className="text-xl font-extrabold text-pirate-text group-hover:text-gold">{b.name}</h3>
                      <p className="mt-1 line-clamp-2 text-sm text-pirate-text/80">{b.significance}</p>
                    </div>
                  </Link>
                )
              })}
            </div>
          </section>
        )}

        <nav aria-label="Komşu arc'lar" className="my-16 flex gap-3 sm:my-24 sm:gap-4">
          {prev && <Neighbor arc={prev} dir="prev" />}
          {next && <Neighbor arc={next} dir="next" />}
        </nav>

        <CommentSection targetType="arc" targetSlug={arc.slug} />
      </div>
    </main>
  )
}
