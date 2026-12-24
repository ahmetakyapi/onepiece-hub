/**
 * Saga anlatı bilgisi: alt başlık, tanıtım, dönem ve kapak arc'ı
 */

export interface SagaMeta {
  tagline: string
  description: string
  era: string
  featuredArc: string
}

export const SAGA_META: Record<string, SagaMeta> = {
  'east-blue': {
    tagline: 'Macera Başlıyor',
    description: 'Luffy\'nin hasır şapka yolculuğu Doğu Mavi\'de başlıyor. Mürettebatın ilk üyeleri toplanıyor, ilk düşmanlar yeniliyor.',
    era: 'Başlangıç',
    featuredArc: 'arlong-park',
  },
  'alabasta': {
    tagline: 'Çöl Krallığı',
    description: 'Grand Line\'a giriş, gölgelerdeki Baroque Works ve iç savaşın eşiğindeki bir çöl krallığı.',
    era: 'Grand Line I',
    featuredArc: 'arabasta',
  },
  'sky-island': {
    tagline: 'Gökyüzü Rüyası',
    description: 'Göklerde uçan adalar, kayıp Poneglyph\'ler ve tanrı olduğunu iddia eden Enel.',
    era: 'Grand Line II',
    featuredArc: 'skypiea',
  },
  'water-7': {
    tagline: 'İhanet ve Kardeşlik',
    description: 'Robin\'in kurtuluşu, CP9 ile çatışma, Going Merry\'ye veda ve Enies Lobby\'de hükümete açılan savaş bayrağı.',
    era: 'Grand Line III',
    featuredArc: 'enies-lobby',
  },
  'thriller-bark': {
    tagline: 'Hayalet Gemi',
    description: 'Gölgelerin çalındığı sisli bir gemi-ada, zombi ordusu ve Shichibukai Gecko Moria.',
    era: 'Yeni Dünya Öncesi',
    featuredArc: 'thriller-bark',
  },
  'summit-war': {
    tagline: 'Zirve Savaşı',
    description: 'Ace\'in kurtarma operasyonu, Impel Down firarı ve Marineford\'da Beyaz Sakal\'ın son savaşı. Bir devrin sonu.',
    era: 'Dönüm Noktası',
    featuredArc: 'marineford',
  },
  'fish-man-island': {
    tagline: 'Derinlerde Tarih',
    description: '2 yıllık eğitim sonrası mürettebatın yeniden birleşmesi ve Balık-İnsan ırkının geçmişiyle yüzleşme.',
    era: 'Yeni Dünya I',
    featuredArc: 'fish-man-island',
  },
  'dressrosa': {
    tagline: 'Kuklanın Krallığı',
    description: 'Dünya Hükümeti\'nin karanlık tarafı, Donquixote Doflamingo\'nun düşürülmesi ve SMILE fabrikasının yıkılması.',
    era: 'Yeni Dünya II',
    featuredArc: 'dressrosa',
  },
  'four-emperors': {
    tagline: 'İmparatorlara Karşı',
    description: 'Big Mom\'un düğünü, samuray ittifakı ve Wano\'da Kaido\'ya karşı Gear 5.',
    era: 'Yeni Dünya III',
    featuredArc: 'wano',
  },
  'final': {
    tagline: 'Son Saga',
    description: 'Boş Yüzyıl\'ın sırları, Egghead ve sonrası. One Piece\'in gerçek anlamına giden son yolculuk.',
    era: 'Final',
    featuredArc: 'egghead',
  },
}
