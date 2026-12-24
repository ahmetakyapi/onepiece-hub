import Image from 'next/image'
import { ArrowRight, Github } from 'lucide-react'
import Link from '@/components/ui/Link'
import PageHero from '@/components/wiki/PageHero'
import { PLAYER_SOURCE } from '@/lib/player-config'
import { SITE_STATS } from '@/lib/constants/stats'
import { WATCHABLE_THROUGH } from '@/lib/constants/series-status'
import { getArcImage, getCharacterImage } from '@/lib/constants/images'

const PILLARS = [
  {
    href: '/arcs',
    title: 'İzle',
    text: `Romance Dawn'dan ${WATCHABLE_THROUGH.arcName}'ya ${SITE_STATS.episodes} filler'sız bölüm, arc arc sıralı. İzlediğini işaretle, kaldığın yer kaybolmasın.`,
    link: 'Arc\'lara Git',
    image: getArcImage('dressrosa'),
  },
  {
    href: '/characters',
    title: 'Oku',
    text: `${SITE_STATS.characters} karakter, ${SITE_STATS.devilFruits} Şeytan Meyvesi, ${SITE_STATS.battles} savaş ve ${SITE_STATS.locations} mekân, hepsi birbirine bağlı.`,
    link: 'Karakterlere Git',
    image: getCharacterImage('robin'),
  },
  {
    href: '/quiz',
    title: 'Oyna',
    text: `${SITE_STATS.quizzes} quizde hafızanı sına, rozet topla, kendi ödül afişini hazırla.`,
    link: 'Quizlere Git',
    image: getCharacterImage('usopp'),
  },
] as const

const FACTS = [
  {
    title: 'Bölümler nereden geliyor?',
    text: `Videoları biz barındırmıyoruz. Bölümler, One Pace kurgusunu Türkçe altyazıyla yayınlayan ${PLAYER_SOURCE.name} sitesinde yeni sekmede açılır.`,
  },
  {
    title: 'Egghead neden izlenmiyor?',
    text: `Rehberi ve bölüm özetleri hazır, videosu kaynakta henüz yok. ${PLAYER_SOURCE.name} yayınladıkça buradaki bağlantılar da açılacak.`,
  },
  {
    title: 'Hesap açmak şart mı?',
    text: 'Hayır. Hesapsızken ilerlemen bu tarayıcıda saklanır. Hesap açarsan her cihazdan ulaşırsın; e‑posta istemiyoruz, kullanıcı adı ve şifre yeter.',
  },
  {
    title: 'Resmî bir site mi?',
    text: 'Değil. Reklamsız, ücretsiz bir hayran projesi. One Piece ve karakterlerinin hakları Eiichiro Oda, Shueisha ve Toei Animation\'a aittir.',
  },
] as const

export default function AboutPage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Hakkında"
          subtitle="Tek site, bütün rota"
          description="One Piece uzun bir seri. Burası onu Türkçe, düzenli ve filler'sız takip etmek isteyenler için yapıldı."
          cast={['luffy', 'zoro', 'sanji', 'jinbe', 'franky']}
          stats={[
            { value: SITE_STATS.arcs, label: 'Arc' },
            { value: SITE_STATS.episodes, label: 'Bölüm' },
            { value: SITE_STATS.runtimeHours, label: 'Saat' },
          ]}
        />

        <section aria-label="Sitede ne var">
          <ul className="grid gap-4 md:grid-cols-3">
            {PILLARS.map((p) => (
              <li key={p.href} className="reveal">
                <Link
                  href={p.href}
                  className="scene-dark group relative flex h-full min-h-[20rem] flex-col justify-end overflow-hidden rounded-2xl bg-ocean-deep shadow-card md:min-h-[30rem]"
                >
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    className="object-cover object-[50%_10%] transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
                    sizes="(min-width: 768px) 26rem, 100vw"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ocean-deep from-25% via-ocean-deep/70 via-50% to-transparent" />
                  <span className="relative p-5 sm:p-7">
                    <span className="block text-4xl font-extrabold tracking-tight text-pirate-text sm:text-5xl">{p.title}</span>
                    <span className="mt-3 block text-sm text-pirate-text/85 sm:text-base">{p.text}</span>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-gold">
                      {p.link}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 sm:mt-24" aria-labelledby="facts-title">
          <h2 id="facts-title" className="mb-6 text-2xl font-extrabold text-pirate-text sm:mb-10 sm:text-4xl">Bilmen Gerekenler</h2>
          <dl className="grid gap-x-14 gap-y-8 md:grid-cols-2 md:gap-y-12">
            {FACTS.map((f) => (
              <div key={f.title}>
                <dt className="text-xl font-extrabold tracking-tight text-pirate-text">{f.title}</dt>
                <dd className="mt-2 text-base text-pirate-muted">{f.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 flex flex-wrap items-center gap-x-2 border-t border-pirate-border pt-6 text-sm text-pirate-muted">
            Geliştiren
            <a
              href="https://github.com/ahmetakyapi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-pirate-text underline decoration-gold decoration-2 underline-offset-4 hover:text-gold"
            >
              <Github className="h-4 w-4" />
              ahmetakyapi
            </a>
          </p>
        </section>
      </div>
    </main>
  )
}
