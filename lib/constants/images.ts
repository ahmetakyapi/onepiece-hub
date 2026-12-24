// Yerel görsel dosyaları (public/ altında)

export const ARC_IMAGES: Record<string, string> = {
  'romance-dawn': '/arcs/romance-dawn.webp',
  'orange-town': '/arcs/orange-town.webp',
  'syrup-village': '/arcs/syrup-village.webp',
  'gaimon': '/arcs/gaimon.webp',
  'baratie': '/arcs/baratie.webp',
  'arlong-park': '/arcs/arlong-park.webp',
  'buggys-crew': '/arcs/buggys-crew.webp',
  'loguetown': '/arcs/loguetown.webp',
  'reverse-mountain': '/arcs/reverse-mountain.webp',
  'whiskey-peak': '/arcs/whiskey-peak.webp',
  'koby-meppo': '/arcs/koby-meppo.webp',
  'little-garden': '/arcs/little-garden.webp',
  'drum-island': '/arcs/drum-island.webp',
  'arabasta': '/arcs/arabasta.webp',
  'jaya': '/arcs/jaya.webp',
  'skypiea': '/arcs/skypiea.webp',
  'long-ring-long-land': '/arcs/long-ring-long-land.webp',
  'water-seven': '/arcs/water-seven.webp',
  'enies-lobby': '/arcs/enies-lobby.webp',
  'post-enies-lobby': '/arcs/post-enies-lobby.webp',
  'thriller-bark': '/arcs/thriller-bark.webp',
  'sabaody-archipelago': '/arcs/sabaody.webp',
  'amazon-lily': '/arcs/amazon-lily.webp',
  'impel-down': '/arcs/impel-down.webp',
  'straw-hats-adventures': '/arcs/straw-hats-adventures.webp',
  'marineford': '/arcs/marineford.webp',
  'post-war': '/arcs/post-war.webp',
  'return-to-sabaody': '/arcs/return-sabaody.webp',
  'fish-man-island': '/arcs/fish-man-island.webp',
  'punk-hazard': '/arcs/punk-hazard.webp',
  'dressrosa': '/arcs/dressrosa.webp',
  'zou': '/arcs/zou.webp',
  'whole-cake-island': '/arcs/whole-cake-island.webp',
  'reverie': '/arcs/reverie.webp',
  'wano': '/arcs/wano.webp',
  'egghead': '/arcs/egghead.webp',
}

export const CHARACTER_IMAGES: Record<string, string> = {
  'luffy': '/characters/luffy.webp',
  'zoro': '/characters/zoro.webp',
  'nami': '/characters/nami.webp',
  'usopp': '/characters/usopp.webp',
  'sanji': '/characters/sanji.webp',
  'chopper': '/characters/chopper.webp',
  'robin': '/characters/robin.webp',
  'franky': '/characters/franky.webp',
  'brook': '/characters/brook.webp',
  'jinbe': '/characters/jinbe.webp',
  'shanks': '/characters/shanks.webp',
  'ace': '/characters/ace.webp',
  'law': '/characters/law.webp',
  'hancock': '/characters/hancock.webp',
  'mihawk': '/characters/mihawk.webp',
  'kaido': '/characters/kaido.webp',
  'whitebeard': '/characters/whitebeard.webp',
  'blackbeard': '/characters/blackbeard.webp',
  'sabo': '/characters/sabo.webp',
  'vivi': '/characters/vivi.webp',
  'crocodile': '/characters/crocodile.webp',
  'doflamingo': '/characters/doflamingo.webp',
  'enel': '/characters/enel.webp',
  'kuma': '/characters/kuma.webp',
  'smoker': '/characters/smoker.webp',
  'koby': '/characters/koby.webp',
  'garp': '/characters/garp.webp',
  'akainu': '/characters/akainu.webp',
  'aokiji': '/characters/aokiji.webp',
  'kizaru': '/characters/kizaru.webp',
  'buggy': '/characters/buggy.webp',
  'bigmom': '/characters/bigmom.webp',
  'kid': '/characters/kid.webp',
  'yamato': '/characters/yamato.webp',
  'carrot': '/characters/carrot.webp',
  'vegapunk': '/characters/vegapunk.webp',
  'roger': '/characters/roger.webp',
  'rayleigh': '/characters/rayleigh.webp',
  'dragon': '/characters/dragon.webp',
  'rob-lucci': '/characters/rob-lucci.webp',
  'katakuri': '/characters/katakuri.webp',
  'marco': '/characters/marco.webp',
  'oden': '/characters/oden.webp',
  'sengoku': '/characters/sengoku.webp',
  'arlong': '/characters/arlong.webp',
  'gecko-moria': '/characters/gecko-moria.webp',
  'bon-clay': '/characters/bon-clay.webp',
  'ivankov': '/characters/ivankov.webp',
  'caesar-clown': '/characters/caesar-clown.webp',
  'fujitora': '/characters/fujitora.webp',
  'momonosuke': '/characters/momonosuke.webp',
  'king': '/characters/king.webp',
  'queen': '/characters/queen.webp',
  'rosinante': '/characters/rosinante.webp',
  'hody-jones': '/characters/hody-jones.webp',
  'magellan': '/characters/magellan.webp',
  'perona': '/characters/perona.webp',
  'bartolomeo': '/characters/bartolomeo.webp',
  'nico-olvia': '/characters/nico-olvia.webp',
  'cobra': '/characters/cobra.webp',
  'jewelry-bonney': '/characters/jewelry-bonney.webp',
  'aisa': '/characters/aisa.webp',
  'tashigi': '/characters/tashigi.webp',
  'sentomaru': '/characters/sentomaru.webp',
  'vergo': '/characters/vergo.webp',
  'zeff': '/characters/zeff.webp',
}

export function getArcImage(slug: string): string {
  return ARC_IMAGES[slug] ?? ''
}

/** Liste kartı için 16:10 kırpılmış kapak (`public/arcs/thumbs/`, 560px).
 *  Tam kapak dikey; kart onun yarısını hiç göstermeden indiriyordu. */
export function getArcThumb(slug: string): string {
  return getArcImage(slug).replace('/arcs/', '/arcs/thumbs/')
}

export function getCharacterImage(slug: string): string {
  return CHARACTER_IMAGES[slug] ?? ''
}

/* ─── Avatar küçük resimleri ────────────────────────────────────────────
   `public/characters/thumbs/` altında 192px genişlikte kopyalar.

   Neden var: `next.config.mjs` → `images.unoptimized: true` (Vercel görsel
   kotası doldu, bkz. CLAUDE.md § 5b). Optimizasyon kapalı olduğu için
   next/image artık dosyayı OLDUĞU GİBİ servis ediyor — 48px'lik bir
   avatar için 40 KB'lık tam portre iniyordu. /bounties tek başına 33
   avatar × tam portre yüklüyordu.

   Nerede kullanılır: gösterim ölçüsü ~96px ve altındaysa (`sizes="32px"`
   … `sizes="96px"`). Kart/hero gibi büyük kullanımlar `getCharacterImage`
   ile tam portreyi almaya devam eder.

   Dosya adları birebir aynı; kayıt tutmaya gerek yok, yol türetiliyor. */
export function getCharacterThumb(slug: string): string {
  const full = CHARACTER_IMAGES[slug]
  return full ? full.replace('/characters/', '/characters/thumbs/') : ''
}
