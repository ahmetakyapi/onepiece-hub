# One Piece Hub

Türkçe One Piece fan platformu: arc bazlı filler'sız bölümler (OnePaceTR'ye yönlendirme),
karakter/wiki ansiklopedisi, izleme takibi, quiz, yorumlar.

## Commit yazarı

Commitler her zaman `Ahmet Akyapı <ahmetakyapii@gmail.com>` adına atılır;
yazarı yalnızca "Claude" olan commit atılmaz. Claude, mesajın sonundaki
`Co-Authored-By: Claude …` satırıyla ortak yazar olarak görünür. Oturum
başında, ilk committen önce:

```bash
git config user.name "Ahmet Akyapı"
git config user.email "ahmetakyapii@gmail.com"
```

Bu kural sahibinin tüm repolarında geçerli (9 Ekim 2026).

## Stack ve Komutlar

Next.js 16 App Router (React 19) · TypeScript strict · Tailwind 3.4 (dark + light) ·
Manrope (`next/font`) · Framer Motion 11 · Lenis · Drizzle +
Neon (`@neondatabase/serverless`) · custom JWT (jose + bcryptjs) · Vercel.

```bash
npm run dev | build | lint | typecheck
npm run db:push | db:generate | db:migrate | db:studio   # drizzle-kit
```

Env: `DATABASE_URL`, `AUTH_SECRET` (`openssl rand -base64 32`),
`NEXT_PUBLIC_APP_URL` — üçü de zorunlu, yoksa `lib/env.ts` açılışta throw eder.
`NEXT_PUBLIC_APP_NAME` opsiyonel. `UPSTASH_REDIS_REST_URL/TOKEN` opsiyonel:
`proxy.ts` rate limit'i onlarla, yoksa in-memory çalışır.

## Mimari

- **Statik içerik** (arc, karakter, meyve, savaş, quiz, lokasyon, bounty, crew)
  `lib/constants/*` TS dosyalarında; DB'ye yazılmaz. Arc'lar saga başına
  `lib/constants/arcs/<saga>.ts`, birleşim `arcs/index.ts`.
- **Sayılar** `lib/constants/stats.ts` → `SITE_STATS` tek kaynak (+ `formatRuntime`,
  `getArcRuntimeSeconds`). Bölüm ve süre yalnız kaynakta yayında olanları sayar
  (`PLAYER_SOURCE.lastEpisode`). Arc/bölüm/karakter sayısı UI'da, metadata'da ya da
  dokümanda **elle yazılmaz**.
- **Seri durumu** `lib/constants/series-status.ts` elle güncellenir; `STATUS_AS_OF`
  UI'da "son güncelleme" olarak görünür. OnePaceTR yeni bölüm ekleyince
  birlikte güncellenir: `PLAYER_SOURCE.lastEpisode` + `WATCHABLE_THROUGH`.
- **DB** (`lib/schema.ts`) yalnız kullanıcı etkileşimi: `users`, `watchProgress`,
  `quizScores`, `comments`, `favorites`. `users`'ta e-posta yok → şifre sıfırlama
  bilinçli olarak yok.
- **Auth**: `lib/token.ts` + `lib/password.ts`, httpOnly cookie, 30 gün.
  `proxy.ts` `/profile`'ı korur ve API'ye yol bazlı rate limit uygular.
- **İzleme**: girişli → `/api/progress`; anonim → localStorage, giriş/kayıtta
  `hooks/useAuth.tsx` DB'ye senkronlar.
- **API**: `lib/api.ts` → `ok()` / `err()` / `serverErr()`; mesajlar Türkçe.
- **Arama**: süzgeçler `lib/utils.ts` → `matchesSearch()` / `normalizeSearch()`
  (Türkçe küçük harf + aksansız: "seytan" "Şeytan"ı, "İmu" "Imu"yu bulur).
  Düz `toLowerCase()` ile yeni arama yazma.
- **Kabuk**: `app/layout.tsx` provider'ları (Theme → Auth → SpoilerGate) kurar;
  Header, Footer, Preloader, RouteCurtain, CommandPalette, MobileBottomNav vb.
  `components/layout/ClientLayout.tsx`'te. Yeni sayfa bunları import etmez.

## Tema — "Sakin Arşiv" (Aralık 2026)

Önceki sürüm kalabalık bulundu (sahibinin sözü: "görsel olarak çok karmaşık").
Kural: her ekranın tek işi, tek kahramanı, tek altın butonu var. Yeni bir şey
eklemeden önce neyin çıkacağına bak. Dark "gece seferi" varsayılan, light
"gündüz seferi" parşömen zemin.

### Yüzey ve ritim

- **Kart yok, satır var.** Kutu, cam, gölge, degrade, parıltı ve orb kullanılmaz.
  Ayrım boşlukla ve `border-ink/10` ince çizgiyle yapılır. `bg-ocean-surface`
  yalnız giriş alanı, harita ve yüzen katmanda; `shadow-float` yalnız yüzen
  katmanda (menü, pencere, bildirim).
- **Altın** yalnız üç yerde: ekrandaki tek birincil buton, ilerleme çubuğu,
  kazanan ya da seçili nokta. İkincil gezinme `.more-link` (gövde rengi + ok).
- **Görsel dili `.still`**: kapak ve portreler aynı tona çekilir, üzerine
  gelince kendi rengine döner. Metin görselin ÜSTÜNE binmez, altında durur.
- **Süzgeç** `related/SearchField` + `related/FilterChip` (`FilterSelect`);
  yan yana çip dizisi yapma. Sonuç yoksa `related/NoResults`.
- Sayfa kabı `.page`; başı `wiki/PageHero` (liste) ya da `related/DetailHero`
  (karakter, mürettebat, meyve); bölüm `related/Section`; önceki/sonraki
  `related/Neighbors`; portre kartı `related/PortraitCard`; iskelet
  `ui/Skeleton`.

### Ana sayfa (`app/page.tsx`, server component)

`HomeHero` (Shanks ile Luffy silueti, güneş kaydırınca batar: `DawnScene`,
`.dawn*`) → tek cümlelik süre karşılaştırması → Rota (`SagaRoute`) → Hasır
Şapkalar → ödül afişi + sıralama → ansiklopedi satırları → seri durumu.

### Token mimarisi — anlamadan renk değiştirme

- `app/globals.css` paleti **RGB kanal üçlüsü** tutar (`--gold: 244 163 0`, hex
  DEĞİL); `[data-theme='light']` light karşılıklarını verir; `tailwind.config.ts`
  `rgb(var(--x) / <alpha-value>)` ile sarar. **Hex yazarsan opaklık
  modifier'ı çöker.**
- `--pirate-border` light'ta önceden harmanlanmış opak renk.
- Renk = token sınıfı; ham Tailwind paleti (`cyan-*`, `slate-*` …) YASAK,
  light'ta görünmez oluyor. İçerik verisi renk taşımaz: tür, ekip ve deniz
  yazıyla ayrılır.
- `--accent-emerald|lime|amber|pink`, `--fruit`, `--sea-light` yalnız meyve
  çizimleri (`FruitArt`) ve pusula içindir.
- `.btn-gold` iki temada da aynı altın ve koyu yazı (light'taki `--gold` metin
  için koyulaştırılmış tondur, zemin olarak okunmaz).
- `.scene-dark` içindeki token'ları koyu palete çevirir (izleme sahnesi).

### Kasıtlı olarak tema DIŞI

- Ödül afişi (`.poster-paper`, `WantedPosterCreator`) iki temada açık kâğıt.
- Kahraman sahnesindeki güneş ve siluet renkleri sabit.
- `app/api/og/route.tsx` ve `public/og.jpg` (paylaşım görseli) temasız.
- Pencere arkası karartması `bg-black/*`; `bg-ocean-deep/*` KULLANMA.

### Tema sürme

`<html data-theme>` · next-themes YOK (`hooks/useTheme.tsx` +
`lib/theme-config.ts`). `layout.tsx`'teki blocking script ilk boyamadan önce
yazar; `ThemeProvider` mount'ta **yeniden yazar** (gotcha 17–18).
Toggle: `components/layout/ThemeToggle.tsx`.

### Tipografi

- **Tek aile: Manrope.** Space Mono kaldırıldı; sayılar `tabular-nums`.
- Etiket, başlık ve rozet metni elle Title Case yazılır; `uppercase` + geniş
  `tracking` ve soluk (`/40-60`) etiket yazma. En küçük yazı 13px
  (`xs` 13, `sm` 15, `base` 17). Rozette slug basma, ad veriden gelir
  (`getSagaName`, `getArcBySlug`, `getCharacterBySlug`).
- **Başlık üstü kicker/eyebrow YOK (Ekim 2026, sahibinin isteği).**
- **Cinzel / serif display KULLANILMIYOR** — denendi, beğenilmedi.
- **`subsets: ['latin', 'latin-ext']` ŞART** — `latin` `ğ ş İ` içermez.

### Marka ve ikonlar

- `components/brand/CompassMark.tsx` → `CompassMark` · `Wordmark` · `BrandLockup`;
  SVG renkleri token'lı, temayla döner.
- Favicon'lar temasız sabit renk. `public/icon.svg` → favicon SVG,
  `icon-192/512`, `apple-touch-icon` (köşe yuvarlaması YOK, iOS maskeler);
  `public/icon-small.svg` → `favicon-16/32`, `favicon.ico`. Rasterleştirme:
  headless Chrome, `.ico` = 16+32+48 PNG.

## Hareket Sistemi

Orkestrasyon `lib/motion.ts` (`EASE_CURTAIN`, `EASE_REVEAL`, açılış durumu, rota
etiketleri); bileşenler `components/motion/*`; pencere varyantları
`lib/variants.ts`. Hepsi `prefers-reduced-motion`'da kapalı.

- **Azı yeter**: bir ekranda tek an oynar (kahraman güneşi, sayfa başının
  `.page-rise` girişi). Kaydırınca beliren içerik CSS ile `.reveal`
  (`animation-timeline: view()`, desteklenmeyen yerde düz görünür); Framer
  `whileInView` ekleme. Tam sayfa ekran görüntüsünde bu öğeler boş çıkar.
- **Hareket azaltma**: `ClientLayout` → `MotionConfig reducedMotion="user"`
  (Framer transform'ları anında biter). Bileşende `initial={reduced ? false :
  …}` YAZMA — sunucu `reduced`ı bilmez, her sayfada hydration uyarısı
  veriyordu; `initial` sabit kalır, kısaltma `transition`da.
  Girişler yalnız opaklık + transform: `filter: blur()` canlandırma (boyama + kalan `filter` `fixed`'i hapseder).
- **Açılış — `Preloader.tsx`, "Seyir Haritası", sayaç YOK.** Çizim adımları CSS
  keyframe (`.op-i-*`, ilk boyamada başlar, hydration'ı beklemez); çıkış Framer.
  Oturumda bir kez (sessionStorage `onepiece-intro-seen`); `INTRO_INIT_SCRIPT`
  ilk boyamadan önce `<html data-intro>` yazar, CSS yalnız o varken gösterir →
  **SSR'da render edilir, `ssr:false` YAPMA** (içerik bir an görünüp örtülür).
  JS patlarsa CSS failsafe gizler. Kaydırma kilidi `body`'de (html'de olursa
  mobilde yatay taşma açılır). Dalga kenarının `scaleY`'si saran div'de — kök
  `<svg>`'ye Framer transform yazınca dalga perdeden kopuyor.
- **Kahraman bekler**: perde kalkarken `data-intro="out"` olur, güneş o an
  doğar (`globals.css` → `.dawn-sun`); yoksa perdenin arkasında oynayıp biter.
- **Rota perdesi — `RouteCurtain.tsx`**: gezinmeyi `lib/curtain.ts` üzerinden
  yakalar. Link `@/components/ui/Link`ten, `useRouter` `@/hooks/useRouter`dan
  gelir (`next/link` ve `next/navigation`dakiler perdeyi atlar, lint yasaklar);
  linklerin kendi onClick'i (spoiler kilidi) bozulmaz. Bölümden bölüme, aynı
  rota, `replace` → perde yok. Aktifken `<html data-curtain>`; `useViewTransition`
  o zaman View Transition'ı atlar.
- **Sayfa girişi `app/template.tsx` YALNIZ opacity** — `transform` sayfadaki
  `position: fixed` öğeleri hapseder.
- **Lenis — `SmoothScroll.tsx`**: yalnız fare/trackpad; dialog/`.fixed`/iframe
  üstünde çekilir, `body.style.overflow='hidden'` olunca durur. Gerçek window
  scroll'u sürer → sticky/useScroll/IO çalışır.
- **Spoiler kalkanı ve arama** header'da, telefonda menünün içinde açılır
  (`open-spoiler-gate`, `open-command-palette` olayları); içerik üstünde yüzen
  düğme yok.
- **Header** aşağı kaydırınca gizlenir (`.header-shell[data-hidden]`), menü
  açıkken gizlenmez.
- **View Transitions**: `hooks/useViewTransition.ts` (kart → detay; `viewTransitionName` ile morph).

Tuzaklar:
- **Maske + IO**: `overflow:hidden` dışında bekleyen öğeye (`y:'110%'`) tek tek
  `whileInView` koyma — IO kırpılmış sayar, hiç tetiklenmez. Tetik kapsayıcıda,
  çocuklara varyantla yay.
- **Sticky + overflow**: sticky'nin atalarında `overflow-hidden` olmamalı —
  kaydırma kabı yaratıp sticky'yi öldürür. Ana sayfa `<main>`i bu yüzden
  `overflow-x-clip`.

## Gotcha'lar

> Numaralar koddan referanslanıyor (`§ 2`, `§ 5b`, `§ 16`) — yeniden numaralama.

### 1. Global bölüm numarası ARCS sırasına bağlı
`getGlobalEpisodeNumber` (`lib/constants/arcs/index.ts`) `ARCS` sırasına göre
kümülatif sayar. Arc eklerken/sıra değiştirirken dikkat — yanlış sıra tüm bölüm
linklerini kaydırır.

### 2. Bölüm sahnesi — gömme yok, kaynakta açılır
OnePaceTR `X-Frame-Options: DENY` + `frame-ancestors 'none'` gönderiyor: iframe
hiçbir tarayıcıda açılmaz. Bu kaynağın tercihidir, **proxy'yle aşılmaz**.
- `components/watch/LaunchStage.tsx` bölümü yeni sekmede açar; üç durumu var:
  hazır, açıldı (sıradaki bölüm önerilir), kaynakta henüz yok ("Yakında").
- İzlendi ve "kaldığın yer" kaydı sayfa açılınca değil **bölüm açılınca** yazılır.
- `lib/player-config.ts`: `PLAYER_SOURCE.lastEpisode` kaynaktaki son bölüm,
  `episodeUrl()`, `isEpisodeAvailable()`. Bölüm adresi global numarayla kurulur
  (§ 1): arc bölüm sayısı kaynakla aynı olmalı, yoksa sonraki bütün linkler kayar.
- Kısayollar tek kaynak `PLAYER_SHORTCUTS` (handler + yardım paneli).

### 3. `dynamic(..., { ssr: false })`
Yalnız window/canvas/Web Audio/localStorage'a render'da dokunan bileşenler
(`ClientLayout`'taki overlay'ler …).
SVG statik render edilebilir. **İstisna: `Preloader` SSR ZORUNLU.**

### 4. KULLANMA
- `CustomCursor` / `useMagnetic` — generic AI deseni, silindi; geri ekleme.
- `next-auth` (custom JWT var) · `pg` (Neon serverless var).
- Recharts/Chart.js — çizimler custom SVG/div.

### 5. Body pseudo-element katmanları
Kaldırıldı (gren ve parıltı katmanı yok). Numara koddan referans aldığı için duruyor.

### 5b. next/image optimizasyonu KAPALI
`next.config.mjs` → `images.unoptimized: true`: Vercel optimizasyon kotası dolunca
`/_next/image` production'da 402 döndü (yerelde görünmez). Kota açılırsa tek
satırı kaldır. Bedeli: tam boyut iner, ağırlık elle yönetilir:
- Kaynaklar `.webp`, makul kalitede yeniden kodlandı.
- ≤96px avatar gösterimi `getCharacterThumb(slug)` → `public/characters/thumbs/`
  (192px); büyük kullanım `getCharacterImage()`.
- Arc kartları `getArcThumb(slug)` → `public/arcs/thumbs/` (16:10, 560px,
  üstten %25 kırpma, `sharp` ile); detay başı ve rota sahnesi tam kapak.
  Yeni arc'ta üret, yoksa kart 404.
- **Yeni karakterde thumb da üret** — yoksa avatar 404. Üretim: headless Chrome
  canvas (`sips` webp yazamıyor), yöntem PR #6'da.

Dış görsel host'u eklerken hem `remotePatterns`'a hem `headers()` CSP
`img-src`'ye yaz.

### 7. Bounty listesi
Kademe yok, tek sıralı liste. Veri `lib/constants/bounties.ts`; ana sayfa ve
`/bounties` afişi oradan okur.

### 11. Tarayıcıda kalan kullanıcı verisi
DB'ye yazılmaz, cihaza özel: `onepiece-watched` (anonim izleme),
`onepiece-last-watched`, `onepiece-theme`,
`onepiece-crew-affiliation` (kayıtta seçilir, profilde görünür), `onepiece-sound-enabled`
(quiz sesi opt-in, `lib/audio.ts`), `onepiece-spoiler-gate`, sessionStorage
`onepiece-intro-seen`. Yeni anahtar `onepiece-` önekli, modülde sabit
(`PLAYER_STORAGE_KEYS` deseni).

### 16. Performans
- Liste/grid kartları `memo`, filtre/sıralama `useMemo`.
- Statik slug sayfaları server component + `generateStaticParams`.

### 17. Tema sabiti düz modülde ZORUNLU
`THEME_STORAGE_KEY`, `THEME_INIT_SCRIPT`, `INTRO_INIT_SCRIPT` → `lib/theme-config.ts`,
`'use client'` TAŞIMAZ. Server component `'use client'` modülünden sabit import
ederse gerçek string yerine client referansı gelir, script'e `'[object Object]'`
gömülür ve kayıtlı tema sessizce yok sayılır.

### 18. `<html>`'de `data-theme` JSX'te YOK — bilerek
React bu attribute'a sahip çıkarsa istemci render'ına düşen rotalarda
(`loading.tsx` taşıyanlar) SSR değerine döndürüp init script'in yazdığını siler.
Tek yazar: init script + `ThemeProvider` mount effect'i (yeniden yazar —
kaldırma). Hiç yazılmazsa `:root` dark verir, JS kapalıyken de doğru.

### 19. Mobil tuzaklar
390px'te 16 rota × 2 tema tarandı, yatay taşma sıfır — öyle kalmalı.
- **Dekoratif parıltı viewport'u büyütür**: `left-1/2 w-[500px] -translate-x-1/2`
  ya da negatif `-inset-*` kutular belgeyi genişletir; `body{overflow-x:hidden}`
  her zaman kurtarmaz. Kapsayıcıya `overflow-hidden` + yatayda `inset-x-0`.
- **Tam ödül rakamı mobil karta sığmaz** → mobilde `formatBounty()` kısa biçim
  (`3 milyar`), `sm:` ve üstünde tam rakam.
- **Dokunma hedefi**: küçük metin linklerinde `-my-2 py-2` (alan büyür, aralık
  bozulmaz). En az 44px.

## Proje `.claude/`

- Komutlar: `/new-arc <slug> [saga]`, `/new-character <slug>`, `/new-quiz <arcSlug>`,
  `/add-bounty <slug> <miktar>`, `/mobile-audit`.
- Ajanlar: `op-data-surgeon` (`lib/constants/*` güvenli edit + referans
  bütünlüğü), `op-design-auditor` (mobil/erişilebilirlik/tema/performans
  denetimi, edit etmez).

Ekosistem: `~/.claude/CLAUDE.md` · `~/dev-starter/knowledge/{themes/ahmetakyapi,mistakes,patterns}.md`.
