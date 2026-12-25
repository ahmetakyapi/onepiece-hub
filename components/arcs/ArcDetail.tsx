'use client'

import Image from 'next/image'
import { ArrowLeft, Check, Play } from 'lucide-react'
import Link from '@/components/ui/Link'
import PageHero from '@/components/wiki/PageHero'
import Clash from '@/components/battles/Clash'
import Neighbors from '@/components/related/Neighbors'
import Section from '@/components/related/Section'
import CommentSection from '@/components/ui/CommentSection'
import FavoriteButton from '@/components/ui/FavoriteButton'
import { ARCS, getGlobalEpisodeNumber } from '@/lib/constants/arcs'
import { BATTLES } from '@/lib/constants/battles'
import { getCharacterBySlug } from '@/lib/constants/characters'
import { getArcImage, getArcThumb, getCharacterThumb } from '@/lib/constants/images'
import { QUIZZES } from '@/lib/constants/quizzes'
import { getSagaName } from '@/lib/constants/sagas'
import { formatRuntime, getArcRuntimeSeconds } from '@/lib/constants/stats'
import { isEpisodeAvailable } from '@/lib/player-config'
import { useWatchedEpisodes } from '@/hooks/useWatchedEpisodes'
import type { Arc } from '@/types'

const stop = (arc?: Arc) => arc && { href: `/arcs/${arc.slug}`, name: arc.name, image: getArcThumb(arc.slug) }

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
    <main className="page">
      <Link href={`/sagas/${arc.saga}`} className="crumb gap-2"><ArrowLeft aria-hidden className="h-4 w-4" />{getSagaName(arc.saga)} Saga</Link>

      <PageHero
        title={arc.name}
        description={arc.summary}
        meta={available && seconds > 0 ? `${arc.episodeCount} bölüm, ${formatRuntime(seconds)}` : `${arc.episodeCount} bölüm`}
        image={getArcImage(arc.slug)}
        transitionName={`arc-image-${arc.slug}`}
      >
        {available ? (
          <Link href={`/arcs/${arc.slug}/${nextUp.slug}`} className="btn-gold">
            <Play className="h-4 w-4 fill-current" />
            {watched > 0 && watched < arc.episodeCount ? `Bölüm ${nextUp.number} ile Devam Et` : 'İzlemeye Başla'}
          </Link>
        ) : (
          <p className="text-base font-semibold text-pirate-text">Türkçe altyazı bekleniyor</p>
        )}
        {hasQuiz && <Link href={`/quiz/${arc.slug}`} className="btn-ghost">Quiz Çöz</Link>}
        <FavoriteButton targetType="arc" targetSlug={arc.slug} className="!h-11 !w-11" />
      </PageHero>

      <div className="grid gap-14 lg:grid-cols-[1fr_19rem] lg:gap-12">
        <section aria-labelledby="bolumler" className="min-w-0">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="bolumler" className="fx-left text-2xl font-bold text-pirate-text sm:text-[2rem]">Bölümler</h2>
            {watched > 0 && <p className="text-base tabular-nums text-pirate-muted">{watched}/{arc.episodeCount} izlendi</p>}
          </div>
          {watched > 0 && (
            <div aria-hidden className="mt-4 h-1.5 overflow-clip rounded-full bg-ink/10">
              <div className="grow-now h-full rounded-full bg-sun" style={{ width: `${(watched / arc.episodeCount) * 100}%` }} />
            </div>
          )}
          <ol className="fx-rise mt-6 space-y-2.5">
            {arc.episodes.map((ep) => {
              const seen = isWatched(ep.slug)
              return (
                <li key={ep.slug}>
                  <Link href={`/arcs/${arc.slug}/${ep.slug}`} className="card group flex items-center gap-4 p-4 sm:gap-5 sm:p-5">
                    <span className="relative flex h-11 w-11 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-ink/[0.07] text-base font-semibold tabular-nums">
                      <span className="transition-transform duration-300 group-hover:-translate-y-8">{ep.number}</span>
                      <span aria-hidden className="absolute inset-0 flex translate-y-full items-center justify-center bg-[rgb(244_163_0)] text-[rgb(8_13_21)] transition-transform duration-300 group-hover:translate-y-0"><Play className="h-4 w-4 fill-current" /></span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-semibold leading-snug">{ep.title}</span>
                      {ep.summary && <span className="mt-1 line-clamp-2 text-base text-pirate-muted">{ep.summary}</span>}
                    </span>
                    <span className="flex flex-shrink-0 items-center text-sm tabular-nums text-pirate-muted">
                      {seen ? <Check className="h-5 w-5 text-gold" aria-label="İzlendi" /> : available ? ep.duration : 'Yakında'}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ol>
        </section>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          {(arc.location || arc.villain) && (
            <dl className="card card-pad space-y-4">
              {[['Nerede', arc.location], ['Kime karşı', arc.villain]].map(([k, v]) => v && (
                <div key={k} className="mark">
                  <dt className="text-sm text-pirate-muted">{k}</dt>
                  <dd className="mt-0.5 text-base font-semibold text-pirate-text">{v}</dd>
                </div>
              ))}
            </dl>
          )}
          {cast.length > 0 && (
            <section className="card card-pad">
              <h2 className="text-lg font-bold text-pirate-text">Sahnede</h2>
              <ul className="fx-rise mt-3 grid grid-cols-2 gap-x-4 lg:grid-cols-1">
                {cast.slice(0, 8).map((c) => (
                  <li key={c.slug}>
                    <Link href={`/characters/${c.slug}`} className="row-link flex items-center gap-3 py-2">
                      <Image src={getCharacterThumb(c.slug)} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover object-top" />
                      <span className="text-sm font-medium lg:text-base">{c.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>

      {arc.detailedSummary && (
        <Section title="Hikâye">
          <div className="fx-read max-w-3xl space-y-5 text-lg leading-relaxed text-pirate-muted">
            {arc.detailedSummary.split(/\n+/).filter(Boolean).map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
          </div>
          {arc.keyEvents.length > 0 && (
            <>
              <h3 className="mt-12 text-lg font-bold text-pirate-text">Dönüm Noktaları</h3>
              <ol className="fx-sides mt-4 grid gap-3 md:grid-cols-2">
                {arc.keyEvents.map((event) => <li key={event} className="card mark px-5 py-4 text-base">{event}</li>)}
              </ol>
            </>
          )}
        </Section>
      )}

      {battles.length > 0 && (
        <Section title="Dövüşler">
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-5">
            {battles.map((b) => (
              <li key={b.slug}>
                <Link href="/battles" className="card h-full">
                  <Clash battle={b} sizes="(min-width: 640px) 360px, 60vw" />
                  <span className="block p-5">
                    <span className="block text-lg font-semibold">{b.name}</span>
                    <span className="mt-1 line-clamp-2 text-base text-pirate-muted">{b.significance}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Neighbors label="Komşu arc'lar" prev={stop(prev)} next={stop(next)} />
      <div className="mt-20 sm:mt-28"><CommentSection targetType="arc" targetSlug={arc.slug} /></div>
    </main>
  )
}
