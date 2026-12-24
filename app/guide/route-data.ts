import { SAGAS } from '@/lib/constants/sagas'
import { getArcBySlug, getGlobalEpisodeNumber } from '@/lib/constants/arcs'
import { SITE_STATS, durationToSeconds } from '@/lib/constants/stats'
import { isEpisodeAvailable } from '@/lib/player-config'

export type RouteId = 'scratch' | 'netflix'

export type RouteStop = {
  id: string
  title: string
  image: string
  text: string
  /** Kaçırılmayacak an, tek cümle */
  moment: string
  arcs: { slug: string; name: string }[]
  /** Bugün izlenebilen bölümler */
  episodes: number
  /** Rehberi hazır, videosu kaynağa henüz gelmemiş bölümler */
  upcoming: number
  runtimeSeconds: number
}

const STORY: { id: string; title: string; cover: string; text: string; moment: string }[] = [
  {
    id: 'east-blue', title: 'East Blue', cover: 'arlong-park',
    text: 'Luffy denize açılır; Zoro, Nami, Usopp ve Sanji ona katılır. Seriyi sevip sevmeyeceğini burada anlarsın.',
    moment: 'Nami\'nin Arlong Park\'ta yardım istemesi.',
  },
  {
    id: 'alabasta', title: 'Alabasta', cover: 'arabasta',
    text: 'Grand Line\'a giriş. Chopper ekibe katılır, Vivi\'nin ülkesini Crocodile\'ın elinden almak gerekir.',
    moment: 'Mürettebatın Vivi\'ye sessiz vedası.',
  },
  {
    id: 'sky-island', title: 'Sky Island', cover: 'skypiea',
    text: 'Bulutların üstünde bir ada ve kendini tanrı ilan etmiş Enel. Dünyanın tarihine dair ilk büyük ipuçları burada.',
    moment: 'Altın çanın dört yüz yıl sonra yeniden çalması.',
  },
  {
    id: 'water-7', title: 'Water 7', cover: 'enies-lobby',
    text: 'Robin\'in geçmişi ortaya çıkar, ekip Dünya Hükümeti\'ne savaş açar. Franky de bu sagada gemiye biner.',
    moment: 'Robin\'in "Yaşamak istiyorum!" diye haykırması.',
  },
  {
    id: 'thriller-bark', title: 'Thriller Bark', cover: 'thriller-bark',
    text: 'Sisin içinde dev bir hayalet gemi, çalınan gölgeler ve ekibin yeni müzisyeni Brook.',
    moment: 'Zoro\'nun Kuma\'yla yaptığı anlaşma.',
  },
  {
    id: 'summit-war', title: 'Summit War', cover: 'impel-down',
    text: 'Luffy, ağabeyi Ace\'i kurtarmak için önce Impel Down\'a, sonra Marineford\'a girer. Serinin dönüm noktası.',
    moment: 'Bütün büyük güçlerin Marineford\'da karşı karşıya gelmesi.',
  },
  {
    id: 'fish-man-island', title: 'Fish-Man Island', cover: 'fish-man-island',
    text: 'İki yıllık eğitimden sonra ekip yeniden bir arada. Denizin on bin metre altında eski bir nefretle yüzleşirler.',
    moment: 'Dokuz kişinin Sabaody\'de yeniden buluşması.',
  },
  {
    id: 'dressrosa', title: 'Dressrosa', cover: 'dressrosa',
    text: 'Law ile ittifak kurulur, hedef Doflamingo\'nun krallığıdır. Hasır Şapka Büyük Filosu burada doğar.',
    moment: 'Gear 4\'ün ilk kez ortaya çıkması.',
  },
  {
    id: 'four-emperors', title: 'Four Emperors', cover: 'zou',
    text: 'Sanji için Big Mom\'un topraklarına, ardından Kaido için Wano\'ya. Luffy artık İmparatorlarla aynı masada.',
    moment: 'Onigashima\'nın çatısındaki son dövüş.',
  },
  {
    id: 'final', title: 'Final', cover: 'egghead',
    text: 'Dr. Vegapunk\'ın adasında Boş Yüzyıl\'ın sırları açılmaya başlar. Son sagaya hoş geldin.',
    moment: 'Vegapunk\'ın bütün dünyaya yayınlanan mesajı.',
  },
]

/* Netflix dizisi: 1. sezon Arlong Park'a, 2. sezon Drum Island'a kadar.
   Aradaki yan arc'lar da (Gaimon, Buggy, Koby) bu yolda atlanmış sayılır. */
const NETFLIX_COVERED = new Set(
  SAGAS.filter((s) => s.slug === 'east-blue' || s.slug === 'alabasta')
    .flatMap((s) => s.arcs)
    .filter((slug) => slug !== 'arabasta'),
)

function buildStops(skip?: Set<string>): RouteStop[] {
  return STORY.flatMap(({ cover, ...story }) => {
    const slugs = (SAGAS.find((s) => s.slug === story.id)?.arcs ?? []).filter((slug) => !skip?.has(slug))
    if (slugs.length === 0) return []
    let episodes = 0
    let upcoming = 0
    let runtimeSeconds = 0
    const arcs = slugs.flatMap((slug) => {
      const arc = getArcBySlug(slug)
      if (!arc) return []
      for (const ep of arc.episodes) {
        if (isEpisodeAvailable(getGlobalEpisodeNumber(slug, ep.number))) {
          episodes++
          // Kaynak birkaç bölümün süresini vermiyor, ortalamayla sayılır (SITE_STATS gibi)
          runtimeSeconds += durationToSeconds(ep.duration) || SITE_STATS.avgEpisodeMinutes * 60
        } else upcoming++
      }
      return [{ slug, name: arc.name }]
    })
    return [{ ...story, image: cover, arcs, episodes, upcoming, runtimeSeconds }]
  })
}

export const ROUTES: Record<RouteId, RouteStop[]> = {
  scratch: buildStops(),
  netflix: buildStops(NETFLIX_COVERED),
}
