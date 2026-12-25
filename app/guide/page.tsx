import { ChevronDown } from 'lucide-react'
import Section from '@/components/related/Section'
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
    <main className="page">
        <PageHero emblem="route"
          title="İzleme Rehberi"
          description="Nerede kaldığını seç, sıradakini gösterelim."
        />

        <RoutePlanner />

        <Section title="Bitirince Nereden Devam?" note={`Son güncelleme: ${formatDate(STATUS_AS_OF)}.`}>
          <dl className="fx-rise fx-row grid gap-3 sm:gap-5 lg:grid-cols-3">
            {AFTER.map((step) => (
              <div key={step.title} className="card mark card-pad">
                <dt className="text-xl font-bold text-pirate-text">{step.title}</dt>
                <dd className="mt-2 text-base text-pirate-muted">
                  <span className="text-pirate-text">{step.where}.</span> {step.text}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Sık Sorulanlar">
          <div className="fx-rise max-w-3xl space-y-3">
            {QUESTIONS.map((item) => (
              <details key={item.q} className="card fold group px-5">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold text-pirate-text [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown aria-hidden className="h-5 w-5 flex-shrink-0 text-pirate-muted transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="after-title pb-5 text-base text-pirate-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </Section>
    </main>
  )
}
