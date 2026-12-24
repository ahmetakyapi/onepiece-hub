import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import HomeHero from '@/components/home/HomeHero'
import HomeQuiz, { type HomeQuestion } from '@/components/home/HomeQuiz'
import SagaVoyage from '@/components/home/SagaVoyage'
import { CrewWall, PaceSection, WantedWall, WikiBento } from '@/components/home/HomeSections'
import SeriesStatus from '@/components/series/SeriesStatus'
import ResumeBar from '@/components/watch/ResumeBar'
import { ARCS, getArcBySlug } from '@/lib/constants/arcs'
import { getArcImage, getCharacterImage } from '@/lib/constants/images'
import { QUIZZES } from '@/lib/constants/quizzes'
import { SITE_STATS } from '@/lib/constants/stats'

/* Ana sayfanın sırası bir yolculuk: sahne → neden burada izlemeli → rota →
   mürettebat → ödüller → ansiklopedi → oyna → serinin bugünü.
   Sayfa sunucuda çizilir; istemciye yalnız hero, saga rotası, quiz gider. */

const QUESTIONS: HomeQuestion[] = ['arabasta', 'enies-lobby', 'arlong-park', 'romance-dawn'].flatMap((slug) => {
  const quiz = QUIZZES.find((q) => q.arcSlug === slug)
  const arc = getArcBySlug(slug)
  const q = quiz?.questions[0]
  return q && arc
    ? [{ arcSlug: slug, arcName: arc.name, image: getArcImage(slug), question: q.question, options: [...q.options], correctIndex: q.correctIndex }]
    : []
})

const PLAY_CARDS = [
  { href: '/vs', title: 'Kim daha güçlü?', text: 'İki karakter seç, güçlerini kapıştır.', images: ['zoro', 'mihawk'] },
  { href: '/achievements', title: 'Rozetlerini topla', text: `İzledikçe açılan ${SITE_STATS.achievements} başarım.`, images: ['usopp', 'nami'] },
] as const

export default function Home() {
  const first = ARCS[0]

  return (
    <main className="relative min-h-screen overflow-x-clip">
      <HomeHero
        firstEpisodeHref={`/arcs/${first.slug}/${first.episodes[0].slug}`}
        stats={[
          { value: SITE_STATS.episodes, label: 'Bölüm' },
          { value: SITE_STATS.arcs, label: 'Arc' },
          { value: SITE_STATS.runtimeHours, label: 'Saat' },
          { value: SITE_STATS.characters, label: 'Karakter' },
        ]}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <ResumeBar className="mt-6" />
      </div>

      <PaceSection />
      <SagaVoyage />
      <CrewWall />
      <WantedWall />
      <WikiBento />

      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-20 sm:px-6 sm:pb-28">
        <h2 className="reveal text-4xl font-extrabold text-pirate-text sm:text-6xl">
          Ne kadar <span className="text-gold">dikkatli</span> izledin?
        </h2>
        <div className="mt-10 grid gap-4 lg:grid-cols-[2fr_1fr]">
          <HomeQuiz questions={QUESTIONS} />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-1">
            {PLAY_CARDS.map((card) => (
              <Link key={card.href} href={card.href} className="scene-dark group relative min-h-56 overflow-hidden rounded-3xl bg-ocean-elevated">
                <div aria-hidden className="absolute inset-0 flex">
                  {card.images.map((slug, i) => (
                    <div key={slug} className={`relative h-full flex-1 overflow-hidden ${i === 0 ? '-mr-[9%] [clip-path:polygon(0_0,100%_0,80%_100%,0_100%)]' : '-ml-[9%] [clip-path:polygon(20%_0,100%_0,100%_100%,0_100%)]'}`}>
                      <Image src={getCharacterImage(slug)} alt="" fill sizes="(min-width: 1024px) 18vw, 28vw" className="object-cover object-[50%_12%] transition-transform duration-1000 ease-expo-out group-hover:scale-105" />
                    </div>
                  ))}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-6">
                  <div>
                    <h3 className="text-lg font-extrabold text-pirate-text sm:text-2xl">{card.title}</h3>
                    <p className="mt-1 text-xs text-pirate-text/80 sm:text-sm">{card.text}</p>
                  </div>
                  <ArrowRight className="mb-1 hidden h-5 w-5 flex-shrink-0 text-gold transition-transform group-hover:translate-x-1 sm:block" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SeriesStatus />
    </main>
  )
}
