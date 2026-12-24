export type HakiLevel = 'basic' | 'advanced' | 'master'
export type HakiId = 'kenbunshoku' | 'busoshoku' | 'haoshoku'

type HakiUser = { name: string; slug: string; level: HakiLevel }
type HakiForm = { name: string; description: string }

export type HakiType = {
  id: HakiId
  /** Bölümün portresi */
  hero: string
  name: string
  japaneseName: string
  meaning: string
  description: string
  howItWorks: string
  advancedForms: HakiForm[]
  users: HakiUser[]
  firstSeen: string
  rarity: string
}

/** Yüksekten düşüğe: sayfada kullananlar bu sırayla gruplanır. */
export const HAKI_LEVELS: readonly { id: HakiLevel; label: string }[] = [
  { id: 'master', label: 'Usta' },
  { id: 'advanced', label: 'İleri' },
  { id: 'basic', label: 'Temel' },
]

export const HAKI_TYPES: HakiType[] = [
  {
    id: 'kenbunshoku',
    hero: 'katakuri',
    name: 'Kenbunshoku Haki',
    japaneseName: '見聞色の覇気',
    meaning: 'Gözlem Haki\'si',
    description: 'Çevredeki canlıların varlığını, duygularını ve niyetlerini hissetme yeteneği. İleri seviyede birkaç saniye geleceği görebilir. "Mantra" olarak da bilinir (Skypiea\'da).',
    howItWorks: 'Kullanıcının zihinsel farkındalığını genişleterek çevresindeki yaşam enerjilerini algılamasını sağlar. Her canlının benzersiz bir aurası vardır ve deneyimli kullanıcılar bu auraları uzak mesafelerden bile algılayabilir. Duygusal durum, niyet ve hatta düşünceler bile ileri seviye kullanıcılar tarafından okunabilir.',
    advancedForms: [
      { name: 'Gelecek Görüşü', description: 'En ileri seviye Kenbunshoku. Kullanıcı birkaç saniye ilerisini görebilir. Düşmanın saldırısını gerçekleşmeden önce görerek kaçınır. Charlotte Katakuri bu formun ustasıdır. Luffy, Whole Cake Island\'da bu seviyeye ulaştı.' },
      { name: 'Geniş Alan Taraması', description: 'Büyük bir alanı tarayarak tüm canlıları algılama. Enel, Goro Goro meyvesiyle kombine ederek tüm Skypiea\'yı tarayabiliyordu. Aisa ve Koby doğuştan bu yeteneğe sahip.' },
      { name: 'Duygu Okuma', description: 'Canlıların duygusal durumunu ve niyetini okuma. Otohime bu konuda ustaydı. Luffy, hayvanlarla bile iletişim kurabilecek seviyeye ulaştı.' },
    ],
    users: [
      { name: 'Monkey D. Luffy', slug: 'luffy', level: 'advanced' },
      { name: 'Charlotte Katakuri', slug: 'katakuri', level: 'master' },
      { name: 'Sanji', slug: 'sanji', level: 'advanced' },
      { name: 'Usopp', slug: 'usopp', level: 'basic' },
      { name: 'Enel', slug: 'enel', level: 'advanced' },
      { name: 'Koby', slug: 'koby', level: 'advanced' },
      { name: 'Fujitora', slug: 'fujitora', level: 'master' },
      { name: 'Silvers Rayleigh', slug: 'rayleigh', level: 'master' },
      { name: 'Aisa', slug: 'aisa', level: 'basic' },
      { name: 'Gol D. Roger', slug: 'roger', level: 'master' },
      { name: 'Shanks', slug: 'shanks', level: 'master' },
      { name: 'Edward Newgate', slug: 'whitebeard', level: 'advanced' },
      { name: 'Kaido', slug: 'kaido', level: 'advanced' },
      { name: 'Charlotte Linlin', slug: 'bigmom', level: 'advanced' },
    ],
    firstSeen: 'Skypiea (Mantra olarak)',
    rarity: 'Yaygın, eğitimle öğrenilebilir',
  },
  {
    id: 'busoshoku',
    hero: 'zoro',
    name: 'Busoshoku Haki',
    japaneseName: '武装色の覇気',
    meaning: 'Silahlanma Haki\'si',
    description: 'Vücudu veya silahları görünmez bir zırhla kaplama yeteneği. Saldırı gücünü ve savunmayı artırır. En önemlisi, Logia tipi Şeytan Meyvesi kullanıcılarının gerçek vücuduna dokunabilmeyi sağlar.',
    howItWorks: 'Kullanıcının iradesini bedensel bir zırha dönüştürür. Bu zırh genellikle görünmezdir ancak ileri seviyede vücudu siyah metalik bir katmanla kaplar (Hardening). Haki kaplı saldırılar Logia kullanıcılarının elementel formunu aşarak gerçek vücutlarına ulaşır.',
    advancedForms: [
      { name: 'Sertleştirme', description: 'Busoshoku\'nun görünür formu. Vücut veya silah siyah metalik bir katmanla kaplanır. Hem saldırı hem savunma gücünü belirgin biçimde artırır. Vergo, Luffy ve Zoro bu tekniği sıklıkla kullanır.' },
      { name: 'Emisyon', description: 'Wano\'da "Ryuo" olarak bilinen ileri seviye. Haki\'yi vücuttan dışarı yayarak dokunmadan hasar verme. Hyogoro bunu Luffy\'ye Wano\'da öğretti. Sentomaru bu tekniğin erken bir örneğiydi.' },
      { name: 'İç Yıkım', description: 'En ileri seviye Busoshoku. Haki\'yi düşmanın vücudunun içine göndererek içeriden hasar verme. Luffy bunu Wano\'da Kaido\'ya karşı kullandı.' },
    ],
    users: [
      { name: 'Monkey D. Luffy', slug: 'luffy', level: 'master' },
      { name: 'Roronoa Zoro', slug: 'zoro', level: 'master' },
      { name: 'Sanji', slug: 'sanji', level: 'advanced' },
      { name: 'Garp', slug: 'garp', level: 'master' },
      { name: 'Silvers Rayleigh', slug: 'rayleigh', level: 'master' },
      { name: 'Vergo', slug: 'vergo', level: 'advanced' },
      { name: 'Sentomaru', slug: 'sentomaru', level: 'advanced' },
      { name: 'Jinbe', slug: 'jinbe', level: 'advanced' },
      { name: 'Smoker', slug: 'smoker', level: 'basic' },
      { name: 'Tashigi', slug: 'tashigi', level: 'basic' },
      { name: 'Gol D. Roger', slug: 'roger', level: 'master' },
      { name: 'Shanks', slug: 'shanks', level: 'master' },
      { name: 'Edward Newgate', slug: 'whitebeard', level: 'master' },
      { name: 'Kaido', slug: 'kaido', level: 'master' },
      { name: 'Charlotte Linlin', slug: 'bigmom', level: 'master' },
    ],
    firstSeen: 'Sabaody Archipelago',
    rarity: 'Yaygın, eğitimle öğrenilebilir',
  },
  {
    id: 'haoshoku',
    hero: 'shanks',
    name: 'Haoshoku Haki',
    japaneseName: '覇王色の覇気',
    meaning: 'Fatih Haki\'si',
    description: 'Milyonda bir kişide bulunan en nadir Haki türü. Kullanıcının iradesini başkalarına dayatmasını sağlar. Zayıf iradeli kişiler bayılır. İleri seviyede saldırılara Haki akıtılarak yıkıcı güç elde edilir.',
    howItWorks: 'Haoshoku Haki, kullanıcının ruhani iradesinin fiziksel bir güç olarak dışa vurumudur. Eğitimle öğrenilemez: ya doğuştan sahipsinizdir ya da değilsinizdir. Temel formda iradenizi dalgalar halinde yayarak zayıf iradeliyi bayıltırsınız. İleri seviyede fiziksel temas olmadan saldırı yapılabilir.',
    advancedForms: [
      { name: 'Haoshoku Kaplama', description: 'En ileri seviye. Saldırılara Haoshoku Haki akıtarak fiziksel temas olmadan yıkıcı hasar verme. Gök ikiye bölünür. Luffy, Kaido\'ya karşı bu seviyeye ulaştı. Zoro da Enma ile kılıcına Haoshoku akıttı.' },
      { name: 'İrade Dalgası', description: 'Geniş alana irade dalgası yayarak zayıf iradeliyi bayıltma. Luffy, Fish-Man Island\'da 50.000 Balık-Adam\'ı tek seferde bayılttı. Shanks, Whitebeard\'in gemisinde yürürken mürettebatı bayılttı.' },
      { name: 'Hayvan Evcilleştirme', description: 'Dev ve vahşi hayvanları tek bakışla evcilleştirme. Luffy bunu Amazon Lily\'de ve Fish-Man Island\'da gösterdi.' },
    ],
    users: [
      { name: 'Monkey D. Luffy', slug: 'luffy', level: 'master' },
      { name: 'Roronoa Zoro', slug: 'zoro', level: 'advanced' },
      { name: 'Shanks', slug: 'shanks', level: 'master' },
      { name: 'Gol D. Roger', slug: 'roger', level: 'master' },
      { name: 'Edward Newgate', slug: 'whitebeard', level: 'master' },
      { name: 'Kaido', slug: 'kaido', level: 'master' },
      { name: 'Charlotte Linlin', slug: 'bigmom', level: 'master' },
      { name: 'Silvers Rayleigh', slug: 'rayleigh', level: 'master' },
      { name: 'Boa Hancock', slug: 'hancock', level: 'advanced' },
      { name: 'Portgas D. Ace', slug: 'ace', level: 'basic' },
      { name: 'Donquixote Doflamingo', slug: 'doflamingo', level: 'advanced' },
      { name: 'Eustass Kid', slug: 'kid', level: 'basic' },
      { name: 'Kozuki Oden', slug: 'oden', level: 'master' },
      { name: 'Yamato', slug: 'yamato', level: 'advanced' },
      { name: 'Sengoku', slug: 'sengoku', level: 'advanced' },
      { name: 'Monkey D. Garp', slug: 'garp', level: 'master' },
    ],
    firstSeen: 'Romance Dawn, Shanks',
    rarity: 'Milyonda bir kişide, doğuştan',
  },
]
