import PageHero from '@/components/wiki/PageHero'
import { PLAYER_SOURCE } from '@/lib/player-config'
import { SITE_STATS } from '@/lib/constants/stats'
import { ANIME_EQUIVALENT, SERIES_STATUS, STATUS_AS_OF, WATCHABLE_THROUGH } from '@/lib/constants/series-status'
import { formatDate } from '@/lib/utils'
import RoutePlanner from './RoutePlanner'

const animeHours = Math.round((ANIME_EQUIVALENT.episodes * ANIME_EQUIVALENT.minutesPerEpisode) / 60)

/** "Bölüm 1180" → "1180" */
const episodeNo = (current: string) => current.replace('Bölüm ', '')

const AFTER = [
  {
    title: 'One Pace',
    where: `${WATCHABLE_THROUGH.arcName} arc'ının içlerine kadar`,
    text: `${PLAYER_SOURCE.name} şu an ${SITE_STATS.episodes}. bölümde. Yeni bölüm geldikçe burada da açılır.`,
  },
  {
    title: 'Anime',
    where: `Yaklaşık ${ANIME_EQUIVALENT.episodes}. bölümden devam`,
    text: `Buradaki son bölümü izlediysen animeye bu civardan geç. Yayın şu an ${episodeNo(SERIES_STATUS.anime.current)}. bölümde, ${SERIES_STATUS.currentArcName} arc'ında.`,
  },
  {
    title: 'Manga',
    where: 'En güncel nokta',
    text: `Hikâyenin en ilerideki hali. Son yayınlanan bölüm ${episodeNo(SERIES_STATUS.manga.current)}, ${SERIES_STATUS.currentArcName} arc'ı sürüyor.`,
  },
]

const QUESTIONS = [
  {
    q: 'Filler\'sız ne demek?',
    a: `One Pace, animeyi mangadaki tempoya göre yeniden kurgular: uzatılmış sahneler ve mangada olmayan bölümler çıkar. Bu noktaya animeyle gelmek ${ANIME_EQUIVALENT.episodes} bölüm ve ${animeHours} saat sürerken burada ${SITE_STATS.episodes} bölüm ve ${SITE_STATS.runtimeHours} saat sürer.`,
  },
  {
    q: 'Bölümler nerede açılıyor?',
    a: `Türkçe altyazılı bölümler ${PLAYER_SOURCE.name} sitesinde, yeni sekmede açılır. Özet, izleme takibi ve sıradaki bölüm burada seni bekler.`,
  },
  {
    q: 'Saga atlayabilir miyim?',
    a: 'Atlamamanı öneririz. Yan duran arc\'lar bile yıllar sonra geri döner. Vaktin kısıtlıysa bir arc\'ın özetini okuyup sonrakine geçebilirsin.',
  },
  {
    q: 'Netflix dizisi animeyle aynı mı?',
    a: 'Ana olaylar aynı, bazı karakterler ve sahneler farklı sırada. İki sezonu izlediysen Arabasta\'dan rahatça devam edersin; merak edersen East Blue\'ya sonra dönebilirsin.',
  },
]

export default function GuidePage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="İzleme Rehberi"
          subtitle="Nereden başlasam?"
          description="Nerede kaldığını söyle, sana sırasıyla ne izleyeceğini gösterelim. Uzatma yok, hikâyenin kendisi var."
          arcs={['skypiea', 'enies-lobby', 'dressrosa', 'fish-man-island', 'egghead']}
        />

        <RoutePlanner />

        <section className="mt-16 sm:mt-24" aria-labelledby="after-title">
          <h2 id="after-title" className="text-2xl font-extrabold text-pirate-text sm:text-4xl">Bitirince Nereden Devam?</h2>
          <p className="mt-2 text-sm text-pirate-muted sm:text-base">Son güncelleme: {formatDate(STATUS_AS_OF)}.</p>
          <ol className="mt-6 grid overflow-hidden rounded-2xl border border-pirate-border bg-ocean-surface sm:mt-8 md:grid-cols-3">
            {AFTER.map((step, i) => (
              <li
                key={step.title}
                className="border-pirate-border p-5 sm:p-7 [&:not(:first-child)]:border-t md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-t-0"
              >
                <h3 className="flex items-baseline gap-3 text-xl font-extrabold text-pirate-text sm:text-2xl">
                  <span className="stat-number text-gold">{i + 1}</span>
                  {step.title}
                </h3>
                <p className="mt-3 text-base font-semibold text-pirate-text">{step.where}</p>
                <p className="mt-1.5 text-sm text-pirate-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 sm:mt-24" aria-labelledby="faq-title">
          <h2 id="faq-title" className="mb-6 text-2xl font-extrabold text-pirate-text sm:mb-8 sm:text-4xl">Sık Sorulanlar</h2>
          <dl className="grid gap-x-14 gap-y-8 md:grid-cols-2">
            {QUESTIONS.map((item) => (
              <div key={item.q}>
                <dt className="text-lg font-bold text-pirate-text">{item.q}</dt>
                <dd className="mt-2 text-sm text-pirate-muted sm:text-base">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  )
}
