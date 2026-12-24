export type EraId = 'ancient' | 'past' | 'pre-story' | 'east-blue' | 'grand-line' | 'new-world'

export type Era = { id: EraId; name: string; span: string; hero: string }

export type TimelineEvent = {
  year: string
  title: string
  description: string
  era: EraId
  arc?: { name: string; slug: string }
}

export const ERAS: Era[] = [
  { id: 'ancient', name: 'Antik Tarih', span: '900 ile 800 yıl önce', hero: 'robin' },
  { id: 'past', name: 'Büyük Korsanlar', span: '40 ile 15 yıl önce', hero: 'whitebeard' },
  { id: 'pre-story', name: 'Çocukluk Yılları', span: '12 ile 10 yıl önce', hero: 'shanks' },
  { id: 'east-blue', name: 'East Blue', span: 'Yolculuğun ilk ayları', hero: 'luffy' },
  { id: 'grand-line', name: 'Grand Line', span: 'İki yıllık ayrılığa kadar', hero: 'crocodile' },
  { id: 'new-world', name: 'New World', span: 'İki yıl sonrası', hero: 'kaido' },
]

export const TIMELINE: TimelineEvent[] = [
  { year: '~900 yıl önce', title: 'Büyük Krallığın Varlığı', description: 'Joy Boy\'un yaşadığı ve gizemli bir "Büyük Krallığın" var olduğu dönem. Bu krallık, Void Century sırasında 20 krallığın ittifakı tarafından yıkıldı.', era: 'ancient' },
  { year: '~900 yıl önce', title: 'Void Century (Boş Yüzyıl) Başlangıcı', description: 'Tarihin 100 yıllık bir bölümünün tamamen silindiği dönem. Dünya Hükümeti bu dönemi araştırmayı yasakladı. Poneglyph\'ler bu dönemin bilgilerini saklar.', era: 'ancient' },
  { year: '~800 yıl önce', title: 'Dünya Hükümeti\'nin Kuruluşu', description: '20 krallık birleşerek Dünya Hükümeti\'ni kurdu. Kurucuların soyundan gelenler "Celestial Dragon" (Tenryuubito) olarak Mary Geoise\'de yaşamaya başladı. Nefertari ailesi (Alabasta) katılmayı reddetti.', era: 'ancient' },
  { year: '~800 yıl önce', title: 'Poneglyph\'lerin Yaratılması', description: 'Kozuki ailesi, yok edilemez taşlara (Poneglyph) Void Century\'nin gerçeklerini ve antik silahların yerlerini kazıdı. Bu taşlar dünya geneline dağıtıldı.', era: 'ancient' },
  { year: '~40 yıl önce', title: 'Rocks Korsanlarının Dönemi', description: 'Rocks D. Xebec\'in mürettebatı: Whitebeard, Kaido, Big Mom ve Shiki aynı gemideydi. God Valley olayında Roger ve Garp\'ın ittifakıyla yenildiler.', era: 'past' },
  { year: '~38 yıl önce', title: 'God Valley Olayı', description: 'Roger ve Garp, birlikte Rocks Korsanları\'nı yendiler. Bu olay Garp\'a "Deniz Kuvvetlerinin Kahramanı" unvanını kazandırdı. God Valley gizemli biçimde haritadan silindi.', era: 'past' },
  { year: '~26 yıl önce', title: 'Roger Grand Line\'ı Fethetti', description: 'Gol D. Roger, mürettebatıyla birlikte Grand Line\'ın sonuna ulaştı ve Laugh Tale\'i keşfetti. One Piece\'i bulduğunda güldü. Bu yüzden adaya "Laugh Tale" dedi.', era: 'past' },
  { year: '24 yıl önce', title: 'Roger\'ın İdamı ve Büyük Korsan Çağı', description: 'Gol D. Roger, Loguetown\'da idam edildi. Son sözleri: "Hazinem mi? İstiyorsanız alabilirsiniz. Arayın! Onu dünyanın bir yerine bıraktım!" Bu sözler Büyük Korsan Çağı\'nı başlattı.', era: 'past' },
  { year: '22 yıl önce', title: 'Ohara Olayı (Buster Call)', description: 'Dünya Hükümeti, Void Century\'yi araştıran Ohara adasını Buster Call ile yok etti. Nico Robin (8 yaşında) tek hayatta kalan oldu. "Tarih çalışmak suç oldu."', era: 'past' },
  { year: '20 yıl önce', title: 'Kozuki Oden\'in İdamı', description: 'Wano\'nun efsanevi samurayı Kozuki Oden, shogun Orochi ve Kaido\'nun ihaneti ile idam edildi. Wano\'nun sınırlarını açma vasiyeti 20 yıllık kehanet oldu.', era: 'past' },
  { year: '~15 yıl önce', title: 'Fisher Tiger\'ın Köle Ayaklanması', description: 'Balık-Adam kahraman Fisher Tiger, Mary Geoise\'ye tırmanarak tüm köleleri ırk ayrımı yapmadan serbest bıraktı. Güneş Korsanları\'nı kurdu.', era: 'past' },
  { year: '~12 yıl önce', title: 'Shanks, Luffy\'ye Hasır Şapkayı Verdi', description: 'Shanks, Luffy\'yi bir deniz canavarından kurtarırken sol kolunu kaybetti. Ayrılırken hasır şapkayı verdi: "Bunu bana geri ver, harika bir korsan olduğunda."', era: 'pre-story' },
  { year: '~12 yıl önce', title: 'Luffy, Ace ve Sabo Kardeş Oldu', description: 'Üç çocuk, sake içerek kardeş yemini etti. Sabo\'nun "ölümü" (aslında Dragon tarafından kurtarıldı) Ace ve Luffy\'yi derinden etkiledi.', era: 'pre-story' },
  { year: '~10 yıl önce', title: 'Nami\'nin Annesi Bellemere\'in Ölümü', description: 'Arlong, Cocoyashi Köyü\'nü işgal etti. Bellemere, Nami ve Nojiko\'yu korumak için hayatını feda etti. 10 yaşındaki Nami, yıllarca Arlong için harita çizmek zorunda kaldı.', era: 'pre-story' },
  { year: 'Yıl 1', title: 'Luffy Denize Açıldı', description: '17 yaşındaki Luffy, Foosha Köyü\'nden küçük bir tekneyle yola çıktı. Zoro, Nami, Usopp ve Sanji ile tanışarak mürettebatını kurdu.', era: 'east-blue', arc: { name: 'Romance Dawn', slug: 'romance-dawn' } },
  { year: 'Yıl 1', title: 'Arlong Park Yıkıldı', description: 'Luffy, Arlong\'u yenip Nami\'yi 8 yıllık esaretten kurtardı. "Bana yardım et!" repliği One Piece\'in en duygusal anlarından biri.', era: 'east-blue', arc: { name: 'Arlong Park', slug: 'arlong-park' } },
  { year: 'Yıl 1', title: 'Alabasta Kurtarıldı', description: 'Crocodile ve Baroque Works\'ün planı engellendi. Hasır Şapkalar ilk kez bir Shichibukai\'yi devirdi. Robin mürettebata katıldı.', era: 'grand-line', arc: { name: 'Arabasta', slug: 'arabasta' } },
  { year: 'Yıl 1', title: 'Skypiea: Gökyüzü Adası Macerası', description: 'Enel\'in tiranlığı sona erdi. Roger\'ın Poneglyph\'e bıraktığı mesaj bulundu. 400 yıllık Shandian-Skypiean çatışması sona erdi.', era: 'grand-line', arc: { name: 'Skypiea', slug: 'skypiea' } },
  { year: 'Yıl 1', title: 'Enies Lobby: Dünya Hükümeti\'ne Savaş İlanı', description: 'Robin\'i kurtarmak için Dünya Hükümeti bayrağı yakıldı. Gear 2 ve 3 ilk kez kullanıldı. Going Merry vedası. Franky mürettebata katıldı. Thousand Sunny inşa edildi.', era: 'grand-line', arc: { name: 'Enies Lobby', slug: 'enies-lobby' } },
  { year: 'Yıl 1', title: 'Thriller Bark: "Hiçbir Şey Olmadı"', description: 'Brook mürettebata katıldı. Zoro, Kuma\'dan Luffy\'nin tüm acısını üstlendi. One Piece tarihinin en ikonik fedakarlığı.', era: 'grand-line', arc: { name: 'Thriller Bark', slug: 'thriller-bark' } },
  { year: 'Yıl 1', title: 'Sabaody: Mürettebatın Dağılması', description: 'Kuma, tüm mürettebatı dünyanın dört bir yanına gönderdi. Luffy tek başına Amazon Lily\'ye düştü. 2 yıllık ayrılık başladı.', era: 'grand-line', arc: { name: 'Sabaody Archipelago', slug: 'sabaody-archipelago' } },
  { year: 'Yıl 1', title: 'Marineford Savaşı: Ace\'in Ölümü', description: 'Dünyanın en büyük savaşı. Ace ve Whitebeard öldü. "One Piece gerçek!" Luffy\'nin en büyük kaybı. Shanks savaşı durdurdu.', era: 'grand-line', arc: { name: 'Marineford', slug: 'marineford' } },
  { year: 'Yıl 1 ile 3 arası', title: 'İki Yıllık Eğitim', description: 'Luffy, Rayleigh\'den Haki eğitimi aldı. Her mürettebat üyesi kendi alanında güçlendi. Zoro, Mihawk\'tan kılıç dersi aldı.', era: 'grand-line' },
  { year: 'Yıl 3', title: 'Mürettebat Yeniden Bir Araya Geldi', description: '2 yıl sonra Sabaody\'de buluştular. Herkes çok güçlenmişti. New World macerasına başladılar.', era: 'new-world', arc: { name: 'Return to Sabaody', slug: 'return-to-sabaody' } },
  { year: 'Yıl 3', title: 'Doflamingo Devrildi, Hasır Şapka Büyük Filosu Kuruldu', description: 'Dressrosa\'da Doflamingo yenildi. Sabo geri döndü ve Mera Mera meyvesini yedi. 5.640 kişilik Büyük Filo kuruldu.', era: 'new-world', arc: { name: 'Dressrosa', slug: 'dressrosa' } },
  { year: 'Yıl 3', title: 'Whole Cake Island: Sanji\'nin Kurtarılması', description: 'Sanji\'nin geçmişi ve Germa 66 ortaya çıktı. Luffy, Katakuri\'yi yenip Gelecek Görüşü kazandı. Jinbe, kaçış yolunu açmak için geride kaldı.', era: 'new-world', arc: { name: 'Whole Cake Island', slug: 'whole-cake-island' } },
  { year: 'Yıl 3', title: 'Wano: Kaido Yenildi, Gear 5 Uyandı', description: 'Onigashima Savaşı. Luffy Gear 5\'i uyandırdı: Joy Boy\'un dönüşü. Kaido ve Big Mom yenildi. Wano 20 yıllık esaretten kurtuldu. Luffy Yonko ilan edildi.', era: 'new-world', arc: { name: 'Wano', slug: 'wano' } },
  { year: 'Yıl 3', title: 'Egghead: Vegapunk\'ın Mesajı', description: 'Vegapunk dünyaya mesaj verdi. Void Century hakkında bilgiler ortaya çıktı. Kuma\'nın trajik geçmişi ve fedakarlığı. Gorosei ile yüzleşme.', era: 'new-world', arc: { name: 'Egghead', slug: 'egghead' } },
]
