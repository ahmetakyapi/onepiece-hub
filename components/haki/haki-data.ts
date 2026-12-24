export type HakiLevel = 'basic' | 'advanced' | 'master'
export type HakiId = 'kenbunshoku' | 'busoshoku' | 'haoshoku'

type HakiUser = { name: string; slug: string; level: HakiLevel; note?: string }
type HakiForm = { name: string; image: string; description: string }

export type HakiType = {
  id: HakiId
  short: string
  /** Sahnede duran karakter */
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

type HakiMaster = { name: string; slug: string; title: string; levels: Partial<Record<HakiId, HakiLevel>> }
type HakiFact = { text: string; character: string; slug: string; arc?: string }

export const HAKI_LEVELS: Record<HakiLevel, { label: string; value: number }> = {
  basic: { label: 'Temel', value: 1 },
  advanced: { label: 'İleri', value: 2 },
  master: { label: 'Usta', value: 3 },
}

export const HAKI_TONE: Record<HakiId, { text: string; bar: string }> = {
  kenbunshoku: { text: 'text-sea-light', bar: 'bg-sea-light' },
  busoshoku: { text: 'text-fruit', bar: 'bg-fruit' },
  haoshoku: { text: 'text-gold', bar: 'bg-gold' },
}

export const HAKI_TYPES: HakiType[] = [
  {
    id: 'kenbunshoku',
    short: 'Gözlem',
    hero: 'katakuri',
    name: 'Kenbunshoku Haki',
    japaneseName: '見聞色の覇気',
    meaning: 'Gözlem Haki\'si',
    description: 'Çevredeki canlıların varlığını, duygularını ve niyetlerini hissetme yeteneği. İleri seviyede birkaç saniye geleceği görebilir. "Mantra" olarak da bilinir (Skypiea\'da).',
    howItWorks: 'Kullanıcının zihinsel farkındalığını genişleterek çevresindeki yaşam enerjilerini algılamasını sağlar. Her canlının benzersiz bir aurası vardır ve deneyimli kullanıcılar bu auraları uzak mesafelerden bile algılayabilir. Duygusal durum, niyet ve hatta düşünceler bile ileri seviye kullanıcılar tarafından okunabilir.',
    advancedForms: [
      { name: 'Gelecek Görüşü', image: 'luffy', description: 'En ileri seviye Kenbunshoku. Kullanıcı birkaç saniye ilerisini görebilir. Düşmanın saldırısını gerçekleşmeden önce görerek kaçınır. Charlotte Katakuri bu formun ustasıdır. Luffy, Whole Cake Island\'da bu seviyeye ulaştı.' },
      { name: 'Geniş Alan Taraması', image: 'enel', description: 'Büyük bir alanı tarayarak tüm canlıları algılama. Enel, Goro Goro meyvesiyle kombine ederek tüm Skypiea\'yı tarayabiliyordu. Aisa ve Koby doğuştan bu yeteneğe sahip.' },
      { name: 'Duygu Okuma', image: 'aisa', description: 'Canlıların duygusal durumunu ve niyetini okuma. Otohime bu konuda ustaydı. Luffy, hayvanlarla bile iletişim kurabilecek seviyeye ulaştı.' },
    ],
    users: [
      { name: 'Monkey D. Luffy', slug: 'luffy', level: 'advanced', note: 'Gelecek görüşü' },
      { name: 'Charlotte Katakuri', slug: 'katakuri', level: 'master', note: 'Gelecek görüşü ustası' },
      { name: 'Sanji', slug: 'sanji', level: 'advanced', note: 'Doğal yetenek, niyetleri algılama' },
      { name: 'Usopp', slug: 'usopp', level: 'basic', note: 'Dressrosa\'da uyandı' },
      { name: 'Enel', slug: 'enel', level: 'advanced', note: 'Meyvesiyle kombine' },
      { name: 'Koby', slug: 'koby', level: 'advanced', note: 'Marineford\'da uyandı' },
      { name: 'Fujitora', slug: 'fujitora', level: 'master', note: 'Kör olmasına rağmen usta' },
      { name: 'Silvers Rayleigh', slug: 'rayleigh', level: 'master', note: 'Üç Haki türünde de usta' },
      { name: 'Aisa', slug: 'aisa', level: 'basic', note: 'Doğuştan, Skypiea' },
    ],
    firstSeen: 'Skypiea (Mantra olarak)',
    rarity: 'Yaygın, eğitimle öğrenilebilir',
  },
  {
    id: 'busoshoku',
    short: 'Silahlanma',
    hero: 'zoro',
    name: 'Busoshoku Haki',
    japaneseName: '武装色の覇気',
    meaning: 'Silahlanma Haki\'si',
    description: 'Vücudu veya silahları görünmez bir zırhla kaplama yeteneği. Saldırı gücünü ve savunmayı artırır. En önemlisi, Logia tipi Şeytan Meyvesi kullanıcılarının gerçek vücuduna dokunabilmeyi sağlar.',
    howItWorks: 'Kullanıcının iradesini bedensel bir zırha dönüştürür. Bu zırh genellikle görünmezdir ancak ileri seviyede vücudu siyah metalik bir katmanla kaplar (Hardening). Haki kaplı saldırılar Logia kullanıcılarının elementel formunu aşarak gerçek vücutlarına ulaşır.',
    advancedForms: [
      { name: 'Sertleştirme', image: 'vergo', description: 'Busoshoku\'nun görünür formu. Vücut veya silah siyah metalik bir katmanla kaplanır. Hem saldırı hem savunma gücünü belirgin biçimde artırır. Vergo, Luffy ve Zoro bu tekniği sıklıkla kullanır.' },
      { name: 'Emisyon', image: 'sentomaru', description: 'Wano\'da "Ryuo" olarak bilinen ileri seviye. Haki\'yi vücuttan dışarı yayarak dokunmadan hasar verme. Hyogoro bunu Luffy\'ye Wano\'da öğretti. Sentomaru bu tekniğin erken bir örneğiydi.' },
      { name: 'İç Yıkım', image: 'rayleigh', description: 'En ileri seviye Busoshoku. Haki\'yi düşmanın vücudunun içine göndererek içeriden hasar verme. Luffy bunu Wano\'da Kaido\'ya karşı kullandı.' },
    ],
    users: [
      { name: 'Monkey D. Luffy', slug: 'luffy', level: 'master', note: 'İç yıkım + Gear 4' },
      { name: 'Roronoa Zoro', slug: 'zoro', level: 'master', note: 'Enma kılıcıyla kombine' },
      { name: 'Sanji', slug: 'sanji', level: 'advanced', note: 'İfrit Jambe ile kombine' },
      { name: 'Garp', slug: 'garp', level: 'master', note: 'Galaxy Impact' },
      { name: 'Silvers Rayleigh', slug: 'rayleigh', level: 'master', note: 'Luffy\'nin hocası' },
      { name: 'Vergo', slug: 'vergo', level: 'advanced', note: 'Tam vücut sertleştirme' },
      { name: 'Sentomaru', slug: 'sentomaru', level: 'advanced', note: 'Emisyon tekniği' },
      { name: 'Jinbe', slug: 'jinbe', level: 'advanced', note: 'Balık-Adam Karatesi ile kombine' },
      { name: 'Smoker', slug: 'smoker', level: 'basic' },
      { name: 'Tashigi', slug: 'tashigi', level: 'basic' },
    ],
    firstSeen: 'Sabaody Archipelago',
    rarity: 'Yaygın, eğitimle öğrenilebilir',
  },
  {
    id: 'haoshoku',
    short: 'Fatih',
    hero: 'shanks',
    name: 'Haoshoku Haki',
    japaneseName: '覇王色の覇気',
    meaning: 'Fatih Haki\'si',
    description: 'Milyonda bir kişide bulunan en nadir Haki türü. Kullanıcının iradesini başkalarına dayatmasını sağlar. Zayıf iradeli kişiler bayılır. İleri seviyede saldırılara Haki akıtılarak yıkıcı güç elde edilir.',
    howItWorks: 'Haoshoku Haki, kullanıcının ruhani iradesinin fiziksel bir güç olarak dışa vurumudur. Eğitimle öğrenilemez: ya doğuştan sahipsinizdir ya da değilsinizdir. Temel formda iradenizi dalgalar halinde yayarak zayıf iradeliyi bayıltırsınız. İleri seviyede fiziksel temas olmadan saldırı yapılabilir.',
    advancedForms: [
      { name: 'Haoshoku Kaplama', image: 'kaido', description: 'En ileri seviye. Saldırılara Haoshoku Haki akıtarak fiziksel temas olmadan yıkıcı hasar verme. Gök ikiye bölünür. Luffy, Kaido\'ya karşı bu seviyeye ulaştı. Zoro da Enma ile kılıcına Haoshoku akıttı.' },
      { name: 'İrade Dalgası', image: 'whitebeard', description: 'Geniş alana irade dalgası yayarak zayıf iradeliyi bayıltma. Luffy, Fish-Man Island\'da 50.000 Balık-Adam\'ı tek seferde bayılttı. Shanks, Whitebeard\'in gemisinde yürürken mürettebatı bayılttı.' },
      { name: 'Hayvan Evcilleştirme', image: 'hancock', description: 'Dev ve vahşi hayvanları tek bakışla evcilleştirme. Luffy bunu Amazon Lily\'de ve Fish-Man Island\'da gösterdi.' },
    ],
    users: [
      { name: 'Monkey D. Luffy', slug: 'luffy', level: 'master', note: 'Saldırılarını kaplar' },
      { name: 'Roronoa Zoro', slug: 'zoro', level: 'advanced', note: 'Enma ile Haoshoku kılıç' },
      { name: 'Shanks', slug: 'shanks', level: 'master', note: 'En güçlü kullanıcılarından' },
      { name: 'Gol D. Roger', slug: 'roger', level: 'master', note: 'Korsanlar Kralı' },
      { name: 'Edward Newgate', slug: 'whitebeard', level: 'master', note: 'Dünyanın en güçlü adamı' },
      { name: 'Kaido', slug: 'kaido', level: 'master', note: 'Kaplama ustası' },
      { name: 'Charlotte Linlin', slug: 'bigmom', level: 'master', note: 'Doğuştan' },
      { name: 'Silvers Rayleigh', slug: 'rayleigh', level: 'master', note: 'Karanlık Kral' },
      { name: 'Boa Hancock', slug: 'hancock', level: 'advanced' },
      { name: 'Portgas D. Ace', slug: 'ace', level: 'basic' },
      { name: 'Donquixote Doflamingo', slug: 'doflamingo', level: 'advanced' },
      { name: 'Eustass Kid', slug: 'kid', level: 'basic' },
      { name: 'Kozuki Oden', slug: 'oden', level: 'master', note: 'Enma\'nın orijinal sahibi' },
      { name: 'Yamato', slug: 'yamato', level: 'advanced' },
      { name: 'Sengoku', slug: 'sengoku', level: 'advanced' },
      { name: 'Monkey D. Garp', slug: 'garp', level: 'master', note: 'Galaxy Impact' },
    ],
    firstSeen: 'Romance Dawn, Shanks',
    rarity: 'Milyonda bir kişide, doğuştan',
  },
]

export const HAKI_MASTERS: HakiMaster[] = [
  { name: 'Monkey D. Luffy', slug: 'luffy', title: 'Beşinci Yonko', levels: { kenbunshoku: 'advanced', busoshoku: 'master', haoshoku: 'master' } },
  { name: 'Silvers Rayleigh', slug: 'rayleigh', title: 'Karanlık Kral', levels: { kenbunshoku: 'master', busoshoku: 'master', haoshoku: 'master' } },
  { name: 'Gol D. Roger', slug: 'roger', title: 'Korsanlar Kralı', levels: { kenbunshoku: 'master', busoshoku: 'master', haoshoku: 'master' } },
  { name: 'Shanks', slug: 'shanks', title: 'Kızıl Saçlı Yonko', levels: { kenbunshoku: 'master', busoshoku: 'master', haoshoku: 'master' } },
  { name: 'Edward Newgate', slug: 'whitebeard', title: 'En Güçlü Adam', levels: { kenbunshoku: 'advanced', busoshoku: 'master', haoshoku: 'master' } },
  { name: 'Kaido', slug: 'kaido', title: 'En Güçlü Yaratık', levels: { kenbunshoku: 'advanced', busoshoku: 'master', haoshoku: 'master' } },
  { name: 'Charlotte Linlin', slug: 'bigmom', title: 'Big Mom', levels: { kenbunshoku: 'advanced', busoshoku: 'master', haoshoku: 'master' } },
  { name: 'Roronoa Zoro', slug: 'zoro', title: 'Korsan Avcısı', levels: { busoshoku: 'master', haoshoku: 'advanced' } },
  { name: 'Vinsmoke Sanji', slug: 'sanji', title: 'Kara Bacak', levels: { kenbunshoku: 'advanced', busoshoku: 'advanced' } },
  { name: 'Monkey D. Garp', slug: 'garp', title: 'Denizlerin Kahramanı', levels: { busoshoku: 'master', haoshoku: 'master' } },
]

export const FUN_FACTS: HakiFact[] = [
  { text: 'Whitebeard\'in gemisine çıktığında sadece Haoshoku Haki\'siyle gemiyi çatırdattı.', character: 'Shanks', slug: 'shanks', arc: 'Marineford' },
  { text: 'Fish-Man Island\'da 50.000 Balık-Adam\'ı tek seferde Haoshoku ile bayılttı.', character: 'Luffy', slug: 'luffy', arc: 'Fish-Man Island' },
  { text: 'Luffy\'ye 18 ay boyunca Rusukaina Adası\'nda üç Haki türünün eğitimini verdi.', character: 'Rayleigh', slug: 'rayleigh' },
  { text: 'Haoshoku çarpışmasında silahları temas etmeden gökyüzü ikiye bölündü.', character: 'Roger ve Whitebeard', slug: 'roger', arc: 'Wano' },
  { text: 'Wano\'da farkında olmadan kılıcına Haoshoku Haki akıttı. Bu, King\'i yenmesini sağladı.', character: 'Zoro', slug: 'zoro', arc: 'Wano' },
  { text: 'Marineford Savaşı\'nda aşırı stres altında Kenbunshoku Haki\'yi uyandırdı.', character: 'Koby', slug: 'koby', arc: 'Marineford' },
  { text: 'Şeytan Meyvesi olmadan sadece Haki ile "Deniz Kuvvetlerinin Kahramanı" unvanını kazandı.', character: 'Garp', slug: 'garp' },
  { text: 'Dressrosa\'da Sugar\'ı vurabilmek için bilinçsizce Kenbunshoku Haki uyandırdı.', character: 'Usopp', slug: 'usopp', arc: 'Dressrosa' },
  { text: '5 yaşında farkında olmadan Haoshoku Haki kullanarak Elbaf devlerini bayılttı.', character: 'Big Mom', slug: 'bigmom', arc: 'Whole Cake Island' },
]
