'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Shield, Eye, Crown, Zap, Users, Sparkles, BookOpen, Star,
  Flame, Target, Radio, Award, ChevronRight,
} from 'lucide-react'
import Link from '@/components/ui/Link'
import Image from 'next/image'
import PageHero from '@/components/wiki/PageHero'
import { getCharacterThumb } from '@/lib/constants/images'
import { EASE } from '@/lib/variants'

/* ─── Types ──────────────────────────────────────────────────── */

type HakiUser = {
  name: string
  slug?: string
  level: 'basic' | 'advanced' | 'master'
  note?: string
}

type AdvancedForm = {
  name: string
  description: string
  icon: typeof Shield
}

type HakiType = {
  id: string
  name: string
  japaneseName: string
  meaning: string
  icon: typeof Shield
  color: string
  /** Tema token'ının kanal adı — ör. `--gold`. Hex değil ki iki temada da dönsün. */
  colorToken: string
  bg: string
  borderColor: string
  glowColor: string
  description: string
  howItWorks: string
  advancedForms: AdvancedForm[]
  users: HakiUser[]
  firstSeen: string
  rarity: string
}

/** Token kanallarından (ör. `--gold`) alfa'lı renk üretir — inline style için. */
const tone = (token: string, alpha = 1) => `rgb(var(${token}) / ${alpha})`

/* ─── Data ───────────────────────────────────────────────────── */

const HAKI_TYPES: HakiType[] = [
  {
    id: 'kenbunshoku',
    name: 'Kenbunshoku Haki',
    japaneseName: '見聞色の覇気',
    meaning: 'Gözlem Haki\'si',
    icon: Eye,
    color: 'text-sea-light',
    colorToken: '--sea-light',
    bg: 'bg-sea/10',
    borderColor: 'border-sea/30',
    glowColor: 'rgb(var(--sea) / 0.15)',
    description: 'Çevredeki canlıların varlığını, duygularını ve niyetlerini hissetme yeteneği. İleri seviyede birkaç saniye geleceği görebilir. "Mantra" olarak da bilinir (Skypiea\'da).',
    howItWorks: 'Kullanıcının zihinsel farkındalığını genişleterek çevresindeki yaşam enerjilerini (aura) algılamasını sağlar. Her canlının benzersiz bir aurası vardır ve deneyimli kullanıcılar bu auraları uzak mesafelerden bile algılayabilir. Duygusal durum, niyet ve hatta düşünceler bile ileri seviye kullanıcılar tarafından okunabilir.',
    advancedForms: [
      { name: 'Gelecek Görüşü (Future Sight)', icon: Eye, description: 'En ileri seviye Kenbunshoku. Kullanıcı birkaç saniye ilerisini görebilir. Düşmanın saldırısını gerçekleşmeden önce görerek kaçınır. Charlotte Katakuri bu formun ustasıdır. Luffy, Whole Cake Island\'da bu seviyeye ulaştı.' },
      { name: 'Geniş Alan Taraması', icon: Radio, description: 'Büyük bir alanı tarayarak tüm canlıları algılama. Enel, Goro Goro meyvesiyle kombine ederek tüm Skypiea\'yı tarayabiliyordu. Aisa ve Koby doğastan bu yeteneğe sahip.' },
      { name: 'Duygu Okuma', icon: Sparkles, description: 'Canlıların duygusal durumunu ve niyetini okuma. Otohime bu konuda ustaydı. Luffy, hayvanlarla bile iletişim kurabilecek seviyeye ulaştı.' },
    ],
    users: [
      { name: 'Monkey D. Luffy', slug: 'luffy', level: 'advanced', note: 'Gelecek görüşü' },
      { name: 'Charlotte Katakuri', slug: 'katakuri', level: 'master', note: 'Gelecek görüşü ustası' },
      { name: 'Sanji', slug: 'sanji', level: 'advanced', note: 'Doğal yetenek, niyetleri algılama' },
      { name: 'Usopp', slug: 'usopp', level: 'basic', note: 'Dressrosa\'da uyandı' },
      { name: 'Enel', slug: 'enel', level: 'advanced', note: 'Meyvesiyle kombine' },
      { name: 'Koby', slug: 'koby', level: 'advanced', note: 'Marineford\'da uyandı' },
      { name: 'Fujitora / Issho', slug: 'fujitora', level: 'master', note: 'Kör olmasına rağmen usta' },
      { name: 'Silvers Rayleigh', slug: 'rayleigh', level: 'master', note: 'Üç Haki türünde de usta' },
      { name: 'Aisa', slug: 'aisa', level: 'basic', note: 'Doğastan, Skypiea' },
    ],
    firstSeen: 'Skypiea (Mantra olarak)',
    rarity: 'Yaygın, eğitimle öğrenilebilir',
  },
  {
    id: 'busoshoku',
    name: 'Busoshoku Haki',
    japaneseName: '武装色の覇気',
    meaning: 'Silahlanma Haki\'si',
    icon: Shield,
    color: 'text-fruit',
    colorToken: '--fruit',
    bg: 'bg-fruit-strong/10',
    borderColor: 'border-fruit-strong/30',
    glowColor: 'rgb(var(--fruit) / 0.15)',
    description: 'Vücudu veya silahları görünmez bir zırhla kaplama yeteneği. Saldırı gücünü ve savunmayı artırır. En önemlisi, Logia tipi Şeytan Meyvesi kullanıcılarının gerçek vücuduna dokunabilmeyi sağlar.',
    howItWorks: 'Kullanıcının irade gücünü fiziksel bir zırha dönüştürür. Bu zırh genellikle görünmezdir ancak ileri seviyede vücudu siyah metalik bir katmanla kaplar (Hardening). Haki kaplı saldırılar Logia kullanıcılarının elementel formunu bypass ederek gerçek vücutlarına ulaşır.',
    advancedForms: [
      { name: 'Sertleştirme (Hardening / Koka)', icon: Shield, description: 'Busoshoku\'nun görünür formu. Vücut veya silah siyah metalik bir katmanla kaplanır. Hem saldırı hem savunma gücünü dramatik olarak artırır. Vergo, Luffy ve Zoro bu tekniği sıklıkla kullanır.' },
      { name: 'Emisyon (Ryuo)', icon: Target, description: 'Wano\'da "Ryuo" olarak bilinen ileri seviye. Haki\'yi vücuttan dışarı yayarak dokunmadan hasar verme. Rayleigh bunu Luffy\'ye öğretti. Sentomaru bu tekniğin erken bir örneğiydi.' },
      { name: 'İç Yıkım', icon: Flame, description: 'En ileri seviye Busoshoku. Haki\'yi düşmanın vücudunun içine göndererek içeriden hasar verme. Luffy bunu Wano\'da Kaido\'ya karşı kullandı.' },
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
    name: 'Haoshoku Haki',
    japaneseName: '覇王色の覇気',
    meaning: 'Fatih Haki\'si / Kralın Haki\'si',
    icon: Crown,
    color: 'text-gold',
    colorToken: '--gold',
    bg: 'bg-gold/10',
    borderColor: 'border-gold/30',
    glowColor: 'rgb(var(--gold) / 0.15)',
    description: 'Milyonda bir kişide bulunan en nadir Haki türü. Kullanıcının iradesini başkalarına dayatmasını sağlar. Zayıf iradeli kişiler bayılır. İleri seviyede saldırılara Haki akıtılarak yıkıcı güç elde edilir.',
    howItWorks: 'Haoshoku Haki, kullanıcının ruhani iradesinin fiziksel bir güç olarak dışa vurumudur. Eğitimle öğrenilemez: ya doğuştan sahipsinizdir ya da değilsinizdir. Temel formda iradenizi dalgalar halinde yayarak zayıf iradeliyi bayıltırsınız. İleri seviyede fiziksel temas olmadan saldırı yapılabilir.',
    advancedForms: [
      { name: 'Haoshoku İnfüzyonu (Coating)', icon: Crown, description: 'En ileri seviye. Saldırılara Haoshoku Haki akıtarak fiziksel temas olmadan yıkıcı hasar verme. Gök ikiye bölünür. Luffy, Kaido\'ya karşı bu seviyeye ulaştı. Zoro da Enma ile kılıcına Haoshoku akıttı.' },
      { name: 'İrade Dalgası', icon: Zap, description: 'Geniş alana irade dalgası yayarak zayıf iradeliyi bayıltma. Luffy, Fish-Man Island\'da 50.000 Balık-Adam\'ı tek seferde bayılttı. Shanks, Whitebeard\'in gemisinde yürürken mürettebatı bayılttı.' },
      { name: 'Hayvan Evcilleştirme', icon: Sparkles, description: 'Dev ve vahşi hayvanları tek bakışla evcilleştirme. Luffy bunu Amazon Lily\'de ve Fish-Man Island\'da gösterdi.' },
    ],
    users: [
      { name: 'Monkey D. Luffy', slug: 'luffy', level: 'master', note: 'İnfüzyon, 50k bayıltma' },
      { name: 'Roronoa Zoro', slug: 'zoro', level: 'advanced', note: 'Enma ile Haoshoku kılıç' },
      { name: 'Shanks', slug: 'shanks', level: 'master', note: 'En güçlü kullanıcılarından' },
      { name: 'Gol D. Roger', slug: 'roger', level: 'master', note: 'Korsanlar Kralı' },
      { name: 'Edward Newgate', slug: 'whitebeard', level: 'master', note: 'Dünyanın en güçlü adamı' },
      { name: 'Kaido', slug: 'kaido', level: 'master', note: 'İnfüzyon ustası' },
      { name: 'Charlotte Linlin', slug: 'bigmom', level: 'master', note: 'Doğastan' },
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
    firstSeen: 'Marineford (bilinçsiz)',
    rarity: 'Ultra nadir, milyonda bir',
  },
]

const LEVEL_CONFIG: Record<string, { label: string; color: string; percent: number }> = {
  basic: { label: 'Temel', color: 'text-pirate-muted', percent: 33 },
  advanced: { label: 'İleri', color: 'text-sea', percent: 66 },
  master: { label: 'Usta', color: 'text-gold', percent: 100 },
}

type HakiMaster = {
  name: string
  slug?: string
  title: string
  types: { id: string; level: 'basic' | 'advanced' | 'master' }[]
}

const HAKI_MASTERS: HakiMaster[] = [
  { name: 'Monkey D. Luffy', slug: 'luffy', title: 'Beşinci Yonko', types: [{ id: 'kenbunshoku', level: 'advanced' }, { id: 'busoshoku', level: 'master' }, { id: 'haoshoku', level: 'master' }] },
  { name: 'Silvers Rayleigh', slug: 'rayleigh', title: 'Karanlık Kral', types: [{ id: 'kenbunshoku', level: 'master' }, { id: 'busoshoku', level: 'master' }, { id: 'haoshoku', level: 'master' }] },
  { name: 'Gol D. Roger', slug: 'roger', title: 'Korsanlar Kralı', types: [{ id: 'kenbunshoku', level: 'master' }, { id: 'busoshoku', level: 'master' }, { id: 'haoshoku', level: 'master' }] },
  { name: 'Shanks', slug: 'shanks', title: 'Kızıl Saçlı Yonko', types: [{ id: 'kenbunshoku', level: 'master' }, { id: 'busoshoku', level: 'master' }, { id: 'haoshoku', level: 'master' }] },
  { name: 'Edward Newgate', slug: 'whitebeard', title: 'En Güçlü Adam', types: [{ id: 'kenbunshoku', level: 'advanced' }, { id: 'busoshoku', level: 'master' }, { id: 'haoshoku', level: 'master' }] },
  { name: 'Kaido', slug: 'kaido', title: 'En Güçlü Yaratık', types: [{ id: 'kenbunshoku', level: 'advanced' }, { id: 'busoshoku', level: 'master' }, { id: 'haoshoku', level: 'master' }] },
  { name: 'Charlotte Linlin', slug: 'bigmom', title: 'Big Mom', types: [{ id: 'kenbunshoku', level: 'advanced' }, { id: 'busoshoku', level: 'master' }, { id: 'haoshoku', level: 'master' }] },
  { name: 'Roronoa Zoro', slug: 'zoro', title: 'Korsan Avcısı', types: [{ id: 'busoshoku', level: 'master' }, { id: 'haoshoku', level: 'advanced' }] },
  { name: 'Vinsmoke Sanji', slug: 'sanji', title: 'Kara Bacak', types: [{ id: 'kenbunshoku', level: 'advanced' }, { id: 'busoshoku', level: 'advanced' }] },
  { name: 'Monkey D. Garp', slug: 'garp', title: 'Denizlerin Kahramanı', types: [{ id: 'busoshoku', level: 'master' }, { id: 'haoshoku', level: 'master' }] },
]

type HakiFact = {
  text: string
  character: string
  slug?: string
  hakiType: 'haoshoku' | 'busoshoku' | 'kenbunshoku' | 'all'
  arc?: string
}

const FUN_FACTS: HakiFact[] = [
  { text: 'Whitebeard\'in gemisine çıktığında sadece Haoshoku Haki\'siyle gemiyi çatırdattı.', character: 'Shanks', slug: 'shanks', hakiType: 'haoshoku', arc: 'Marineford' },
  { text: 'Fish-Man Island\'da 50.000 Balık-Adam\'ı tek seferde Haoshoku ile bayılttı.', character: 'Luffy', slug: 'luffy', hakiType: 'haoshoku', arc: 'Fish-Man Island' },
  { text: 'Luffy\'ye 18 ay boyunca Rusukaina Adası\'nda üç Haki türünün eğitimini verdi.', character: 'Rayleigh', slug: 'rayleigh', hakiType: 'all' },
  { text: 'Haoshoku çarpışmasında silahları temas etmeden gökyüzü ikiye bölündü.', character: 'Roger & Whitebeard', slug: 'roger', hakiType: 'haoshoku', arc: 'Wano (flashback)' },
  { text: 'Wano\'da farkında olmadan kılıcına Haoshoku Haki akıttı. Bu, King\'i yenmesini sağladı.', character: 'Zoro', slug: 'zoro', hakiType: 'haoshoku', arc: 'Wano' },
  { text: 'Marineford Savaşı\'nda aşırı stres altında Kenbunshoku Haki\'yi uyandırdı.', character: 'Koby', slug: 'koby', hakiType: 'kenbunshoku', arc: 'Marineford' },
  { text: 'Şeytan Meyvesi olmadan sadece Haki ile "Deniz Kuvvetlerinin Kahramanı" unvanını kazandı.', character: 'Garp', slug: 'garp', hakiType: 'busoshoku' },
  { text: 'Dressrosa\'da Sugar\'ı vurabilmek için bilinçsizce Kenbunshoku Haki uyandırdı.', character: 'Usopp', slug: 'usopp', hakiType: 'kenbunshoku', arc: 'Dressrosa' },
  { text: '5 yaşında farkında olmadan Haoshoku Haki kullanarak Elbaf devlerini bayılttı.', character: 'Big Mom', slug: 'bigmom', hakiType: 'haoshoku', arc: 'Whole Cake Island (flashback)' },
  { text: 'Galaxy Impact ile Şeytan Meyvesi kullanmadan, sadece Haki gücüyle Yonko seviyesinde savaştı.', character: 'Garp', slug: 'garp', hakiType: 'busoshoku', arc: 'Hachinosu' },
]

const HERO_ORBS = [
  { color: 'rgb(var(--sea) / 0.4)', size: 280, x: '5%', y: '10%', delay: 0 },
  { color: 'rgb(var(--gold) / 0.35)', size: 220, x: '65%', y: '20%', delay: 1.5 },
  { color: 'rgb(var(--fruit) / 0.3)', size: 200, x: '35%', y: '60%', delay: 3 },
  { color: 'rgb(var(--sea) / 0.2)', size: 160, x: '80%', y: '70%', delay: 2 },
]

const HAKI_COLOR_MAP: Record<string, { token: string; label: string }> = {
  kenbunshoku: { token: '--sea-light', label: 'Gözlem' },
  busoshoku: { token: '--fruit', label: 'Silahlanma' },
  haoshoku: { token: '--gold', label: 'Fatih' },
}

/* ─── Helper Components ──────────────────────────────────────── */

function LevelBadge({ level, colorToken }: { level: string; colorToken: string }) {
  const config = LEVEL_CONFIG[level]
  return (
    <div className="flex items-center gap-2.5">
      <div className="h-2 w-20 overflow-hidden rounded-full bg-ocean-surface">
        {/* Dolgu `width` yerine `scaleX` ile — düz renk olduğu için görünüm
            birebir aynı, ama animasyon layout tetiklemiyor. Degrade taşıyan
            çubuklarda bu dönüşüm yapılamaz (degrade sıkışır). */}
        <div
          className="h-full w-full origin-left rounded-full transition-transform duration-700 ease-out"
          style={{ background: tone(colorToken), transform: `scaleX(${config.percent / 100})` }}
        />
      </div>
      <span className={`eyebrow ${config.color}`}>
        {config.label}
      </span>
    </div>
  )
}

function UserCard({ user, colorToken }: { user: HakiUser; colorToken: string }) {
  const img = user.slug ? getCharacterThumb(user.slug) : ''

  const content = (
    <div className="group flex items-center gap-4 rounded-2xl border border-pirate-border/30 bg-ocean-surface/50 px-5 py-4 transition-all duration-300 hover:border-pirate-border/60 hover:bg-ocean-surface">
      {img ? (
        <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl border border-pirate-border/40 bg-ocean-deep">
          <Image src={img} alt={user.name} fill className="object-cover object-top" sizes="56px" />
        </div>
      ) : (
        <div
          className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl border border-pirate-border/40"
          style={{ background: tone(colorToken, 0.06) }}
        >
          <span className="text-sm font-bold" style={{ color: tone(colorToken) }}>
            {user.name.charAt(0)}
          </span>
        </div>
      )}
      <div className="min-w-0 flex-1">
        {/* Eskiden `group-hover:text-white` idi — light temada beyaz üstüne
            beyaz düşüyordu. Metin zaten `pirate-text`, ayrıca hover rengi
            gerekmiyor. */}
        <p className="truncate text-base font-bold text-pirate-text">
          {user.name}
        </p>
        {user.note && (
          <p className="mt-1 truncate text-sm text-pirate-muted">{user.note}</p>
        )}
      </div>
      <LevelBadge level={user.level} colorToken={colorToken} />
    </div>
  )

  return user.slug ? (
    <Link href={`/characters/${user.slug}`}>{content}</Link>
  ) : (
    <div>{content}</div>
  )
}

/* ─── Page ───────────────────────────────────────────────────── */

export default function HakiPage() {
  const [activeTab, setActiveTab] = useState(0)
  const activeHaki = HAKI_TYPES[activeTab]
  const HakiIcon = activeHaki.icon

  const totalUsers = HAKI_TYPES.reduce((sum, h) => sum + h.users.length, 0)
  const masterCount = HAKI_MASTERS.filter((m) => m.types.length === 3).length

  /* overflow-x-clip: aktif Haki'nin `-right-40` ışıması telefonda sayfayı
     136px yana genişletiyordu (sticky yok, clip kaydırma kabı açmaz). */
  return (
      <main className="relative min-h-screen overflow-x-clip pt-24">
        <div className="mx-auto max-w-6xl px-6">
          {/* Hero */}
          <PageHero
            icon={Shield}
            title="Haki"
            subtitle="Rehberi"
            accentColor="gold"
            orbs={HERO_ORBS}
          >
            <div className="flex flex-wrap items-center gap-4">
              <div className="bento-card inline-flex items-center gap-3 rounded-xl px-5 py-3">
                <Shield className="h-5 w-5 text-fruit" />
                <div>
                  <p className="eyebrow text-pirate-muted">Haki Türü</p>
                  <p className="text-lg font-extrabold text-pirate-text stat-number">3</p>
                </div>
              </div>
              <div className="bento-card inline-flex items-center gap-3 rounded-xl px-5 py-3">
                <Users className="h-5 w-5 text-sea" />
                <div>
                  <p className="eyebrow text-pirate-muted">Bilinen Kullanıcı</p>
                  <p className="text-lg font-extrabold text-sea stat-number">{totalUsers}</p>
                </div>
              </div>
              <div className="bento-card inline-flex items-center gap-3 rounded-xl px-5 py-3">
                <Crown className="h-5 w-5 text-gold" />
                <div>
                  <p className="eyebrow text-pirate-muted">Üç Haki Ustası</p>
                  <p className="text-lg font-extrabold text-gold stat-number">{masterCount}</p>
                </div>
              </div>
            </div>
          </PageHero>

          {/* ── Haki Nedir? Summary ─────────────────────────────────── */}
          <div className="bento-card mb-10 p-6 sm:p-8 animate-fade-in-up">
            <div className="mb-4 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-gold" />
              <h2 className="text-base font-bold text-pirate-text">Haki Nedir?</h2>
            </div>
            <p className="text-sm leading-relaxed text-pirate-muted">
              Haki (覇気), tüm canlılarda potansiyel olarak bulunan gizemli bir güçtür.
              Rayleigh&apos;in açıklamasına göre Haki &quot;tüm canlılarda var olan iradenin tezahürüdür&quot;.
              Çoğu insan bu gücün farkında bile değildir veya onu uyandırmaz. Grand Line&apos;da,
              özellikle New World&apos;de Haki kullanmak hayatta kalmak için zorunludur.
              Silvers Rayleigh, Luffy&apos;ye 2 yıllık zaman atlama süresinde Rusukaina Adası&apos;nda Haki eğitimi vermiştir.
            </p>
          </div>

          {/* ── Tab Navigation ──────────────────────────────────────── */}
          <div className="mb-8 grid grid-cols-3 gap-3 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            {HAKI_TYPES.map((haki, idx) => {
              const TabIcon = haki.icon
              const isActive = activeTab === idx
              return (
                <button
                  key={haki.id}
                  onClick={() => setActiveTab(idx)}
                  className={`group relative overflow-hidden rounded-2xl border p-4 sm:p-5 text-left transition-all duration-500 ${
                    isActive
                      ? `${haki.borderColor} ${haki.bg}`
                      : 'border-pirate-border/30 bg-ocean-surface/30 hover:border-pirate-border/50 hover:bg-ocean-surface/50'
                  }`}
                >
                  {/* Active glow */}
                  {isActive && (
                    <motion.div
                      layoutId="haki-tab-glow"
                      className="absolute inset-0 rounded-2xl"
                      style={{
                        boxShadow: `0 0 40px ${haki.glowColor}, inset 0 1px 0 ${tone(haki.colorToken, 0.08)}`,
                      }}
                      transition={{ duration: 0.4, ease: EASE }}
                    />
                  )}

                  <div className="relative z-10">
                    <div className="mb-3 flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                          isActive ? `${haki.borderColor} ${haki.bg}` : 'border-pirate-border/30 bg-ocean-surface/50'
                        }`}
                      >
                        <TabIcon className={`h-5 w-5 transition-colors ${isActive ? haki.color : 'text-pirate-muted group-hover:text-pirate-text'}`} />
                      </div>
                      <div className="min-w-0">
                        <p className={`text-sm font-bold transition-colors sm:text-base ${isActive ? haki.color : 'text-pirate-muted group-hover:text-pirate-text'}`}>
                          {haki.meaning}
                        </p>
                        <p className="hidden text-xs text-pirate-muted sm:block">{haki.japaneseName}</p>
                      </div>
                    </div>
                    <p className={`text-[11px] leading-relaxed transition-colors sm:text-xs ${isActive ? 'text-pirate-muted' : 'text-pirate-muted/60'}`}>
                      {haki.users.length} kullanıcı · {haki.advancedForms.length} ileri form
                    </p>
                  </div>

                  <div
                    className="absolute inset-x-0 bottom-0 h-0.5 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${tone(haki.colorToken)}, transparent)`,
                      opacity: isActive ? 1 : 0,
                    }}
                  />
                </button>
              )
            })}
          </div>

          {/* ── Active Haki Content ─────────────────────────────────── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeHaki.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="relative mb-16"
            >
              {/* Background glow */}
              <div
                className="pointer-events-none absolute -right-40 -top-20 h-96 w-96 rounded-full blur-3xl"
                style={{ background: activeHaki.glowColor, opacity: 0.3 }}
              />

              {/* Section Header */}
              <div className="relative z-10 mb-8 flex items-center gap-4">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl border ${activeHaki.borderColor} ${activeHaki.bg} shadow-lg`}
                >
                  <HakiIcon className={`h-8 w-8 ${activeHaki.color}`} />
                </div>
                <div>
                  <h2 className={`text-2xl font-extrabold sm:text-3xl ${activeHaki.color}`}>{activeHaki.name}</h2>
                  <p className="font-mono text-xs text-pirate-muted/60">
                    {activeHaki.japaneseName}: {activeHaki.meaning}
                  </p>
                </div>
              </div>

              {/* Description + How it works */}
              <div className="relative z-10 mb-8 grid gap-4 sm:grid-cols-2">
                <div className="bento-card p-6">
                  <h3 className="eyebrow mb-3 text-pirate-text">Açıklama</h3>
                  <p className="text-sm leading-relaxed text-pirate-muted">{activeHaki.description}</p>
                </div>
                <div className="bento-card p-6">
                  <h3 className="eyebrow mb-3 text-pirate-text">Nasıl Çalışır?</h3>
                  <p className="text-sm leading-relaxed text-pirate-muted">{activeHaki.howItWorks}</p>
                </div>
              </div>

              {/* Meta info */}
              <div className="relative z-10 mb-8 flex flex-wrap gap-3">
                <div className="bento-card rounded-xl px-5 py-3">
                  <p className="eyebrow text-pirate-muted">İlk Görünüm</p>
                  <p className="text-sm font-semibold text-pirate-text">{activeHaki.firstSeen}</p>
                </div>
                <div className="bento-card rounded-xl px-5 py-3">
                  <p className="eyebrow text-pirate-muted">Nadirlik</p>
                  <p className={`text-sm font-semibold ${activeHaki.color}`}>{activeHaki.rarity}</p>
                </div>
                <div className="bento-card rounded-xl px-5 py-3">
                  <p className="eyebrow text-pirate-muted">Kullanıcı Sayısı</p>
                  <p className={`text-sm font-semibold ${activeHaki.color}`}>{activeHaki.users.length}</p>
                </div>
              </div>

              {/* Advanced Forms */}
              <div className="relative z-10 mb-8">
                <h3 className="mb-5 flex items-center gap-2 text-base font-bold text-pirate-text">
                  <Star className={`h-4 w-4 ${activeHaki.color}`} />
                  İleri Seviye Formlar
                </h3>
                <div className="grid gap-4 sm:grid-cols-3">
                  {activeHaki.advancedForms.map((form) => {
                    const FormIcon = form.icon
                    return (
                      <div
                        key={form.name}
                        className="bento-card group relative overflow-hidden p-5"
                      >
                        <div
                          className="absolute inset-x-0 top-0 h-0.5"
                          style={{ background: `linear-gradient(90deg, ${tone(activeHaki.colorToken)}, transparent)` }}
                        />
                        <div className="mb-3 flex items-center gap-2">
                          <div
                            className="flex h-8 w-8 items-center justify-center rounded-lg"
                            style={{ background: tone(activeHaki.colorToken, 0.08) }}
                          >
                            <FormIcon className={`h-4 w-4 ${activeHaki.color}`} />
                          </div>
                          <h4 className={`text-sm font-bold ${activeHaki.color}`}>{form.name}</h4>
                        </div>
                        <p className="text-xs leading-relaxed text-pirate-muted">{form.description}</p>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Known Users */}
              <div className="relative z-10">
                <h3 className="mb-6 flex items-center gap-2 text-lg font-extrabold text-pirate-text">
                  <Users className={`h-5 w-5 ${activeHaki.color}`} />
                  Bilinen Kullanıcılar
                </h3>
                {/* `grid-cols-1` = minmax(0, 1fr): düz `grid` sütunu en uzun
                    `truncate` notun genişliğine açılıp 390px'te satırları
                    ekran dışına taşırıyordu. */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeHaki.users.map((user) => (
                    <UserCard key={user.name} user={user} colorToken={activeHaki.colorToken} />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* ── Haki Ustaları ───────────────────────────────────────── */}
          <section className="mb-16">
            <div className="relative mb-10 flex items-center justify-center">
              <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
              <div className="absolute flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-ocean-deep">
                <Award className="h-4 w-4 text-gold" />
              </div>
            </div>

            <h2 className="mb-3 text-center text-2xl font-extrabold text-pirate-text sm:text-3xl">
              Haki <span className="text-gold-gradient">Ustaları</span>
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-center text-sm text-pirate-muted">
              Birden fazla Haki türüne hükmeden efsanevi savaşçılar. Üç türde de usta olanlar tarihin en güçlüleridir.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {HAKI_MASTERS.map((master) => {
                const img = master.slug ? getCharacterThumb(master.slug) : ''
                const isTriple = master.types.length === 3

                return (
                  <Link
                    key={master.name}
                    href={master.slug ? `/characters/${master.slug}` : '#'}
                    className={`group flex items-center gap-4 rounded-2xl border p-4 transition-all duration-300 ${
                      isTriple
                        ? 'border-gold/25 bg-gradient-to-r from-gold/[0.04] to-transparent hover:border-gold/40 hover:shadow-[0_0_30px_rgb(var(--gold)/0.08)]'
                        : 'border-pirate-border/30 bg-ocean-surface/40 hover:border-pirate-border/60 hover:bg-ocean-surface/60'
                    }`}
                  >
                    {img ? (
                      <div className={`relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl border ${
                        isTriple ? 'border-gold/30' : 'border-pirate-border/40'
                      } bg-ocean-deep`}>
                        <Image src={img} alt={master.name} fill className="object-cover object-top" sizes="56px" />
                      </div>
                    ) : (
                      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl border border-pirate-border/40 bg-ocean-surface">
                        <Crown className="h-6 w-6 text-gold/40" />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-pirate-text">
                        {master.name}
                      </p>
                      <p className={`text-[11px] ${isTriple ? 'text-gold/70' : 'text-pirate-muted/70'}`}>
                        {master.title}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        {master.types.map((t) => {
                          const hakiInfo = HAKI_COLOR_MAP[t.id]
                          return (
                            <div key={t.id} className="flex items-center gap-1">
                              <div className="h-2 w-2 rounded-full" style={{ background: tone(hakiInfo.token) }} />
                              <span className="text-xs font-semibold text-pirate-muted">{hakiInfo.label}</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    <div className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg ${
                      isTriple ? 'bg-gold/15' : 'bg-ocean-surface'
                    }`}>
                      <span className={`text-xs font-extrabold ${isTriple ? 'text-gold' : 'text-pirate-muted'}`}>
                        {master.types.length}
                      </span>
                    </div>

                    <ChevronRight className="h-4 w-4 flex-shrink-0 text-pirate-muted/40 transition-transform group-hover:translate-x-0.5 group-hover:text-pirate-muted" />
                  </Link>
                )
              })}
            </div>
          </section>

          {/* ── Fun Facts ───────────────────────────────────────────── */}
          <section className="mb-8">
            <div className="relative mb-10 flex items-center justify-center">
              <div className="h-px w-full bg-gradient-to-r from-transparent via-sea/25 to-transparent" />
              <div className="absolute flex h-10 w-10 items-center justify-center rounded-full border border-sea/30 bg-ocean-deep">
                <Sparkles className="h-4 w-4 text-sea" />
              </div>
            </div>

            <h2 className="mb-3 text-center text-2xl font-extrabold text-pirate-text sm:text-3xl">
              Haki <span className="text-gold-gradient">Efsaneleri</span>
            </h2>
            <p className="mx-auto mb-8 max-w-lg text-center text-sm text-pirate-muted">
              One Piece tarihinde Haki ile yazılmış unutulmaz anlar.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {FUN_FACTS.map((fact, i) => {
                const hakiInfo = HAKI_COLOR_MAP[fact.hakiType] ?? { token: '--gold', label: 'Haki' }
                const colorToken = fact.hakiType === 'all' ? '--gold' : hakiInfo.token
                const img = fact.slug ? getCharacterThumb(fact.slug) : ''

                return (
                  <div
                    key={i}
                    className="group relative overflow-hidden rounded-2xl border border-pirate-border/30 bg-ocean-surface/40 transition-all duration-500 hover:border-pirate-border/50 hover:bg-ocean-surface/60"
                  >
                    <div
                      className="h-0.5 w-full"
                      style={{ background: `linear-gradient(90deg, ${tone(colorToken)}, transparent)` }}
                    />

                    <div className="flex items-center gap-4 p-5">
                      {img ? (
                        <div
                          className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border bg-ocean-deep"
                          style={{ borderColor: tone(colorToken, 0.19) }}
                        >
                          <Image src={img} alt={fact.character} fill className="object-cover object-top" sizes="64px" />
                        </div>
                      ) : (
                        <div
                          className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl border"
                          style={{ borderColor: tone(colorToken, 0.19), background: tone(colorToken, 0.03) }}
                        >
                          <Zap className="h-6 w-6" style={{ color: tone(colorToken) }} />
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="mb-1.5 flex items-center gap-2">
                          <span className="text-sm font-bold text-pirate-text">{fact.character}</span>
                          <span
                            className="eyebrow rounded-md px-1.5 py-0.5"
                            style={{ background: tone(colorToken, 0.08), color: tone(colorToken) }}
                          >
                            {fact.hakiType === 'all' ? 'Tüm Haki' : hakiInfo.label}
                          </span>
                          {fact.arc && (
                            <span className="hidden font-mono text-xs text-pirate-muted sm:inline">
                              {fact.arc}
                            </span>
                          )}
                        </div>
                        <p className="text-sm leading-relaxed text-pirate-muted transition-colors group-hover:text-pirate-text/90">
                          {fact.text}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        </div>

        <div className="mt-16" />
      </main>
  )
}
