import Link from '@/components/ui/Link'
import PageHero from '@/components/wiki/PageHero'
import { PLAYER_SOURCE } from '@/lib/player-config'
import { SITE_STATS } from '@/lib/constants/stats'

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
    <main className="page">
      <PageHero
        title="Hakkında"
        description={`One Piece'i Türkçe, düzenli ve filler'sız takip etmek için: ${SITE_STATS.arcs} arc, ${SITE_STATS.episodes} bölüm, ${SITE_STATS.characters} karakter ve kaldığın yeri tutan bir defter.`}
      >
        <Link href="/guide" className="btn-gold">Nereden Başlasam?</Link>
      </PageHero>
      <dl>
        {FACTS.map((f) => (
          <div key={f.title} className="grid gap-2 border-t border-ink/10 py-8 lg:grid-cols-[22rem_1fr] lg:gap-12">
            <dt className="text-xl font-semibold text-pirate-text">{f.title}</dt>
            <dd className="max-w-2xl text-lg leading-relaxed text-pirate-muted">{f.text}</dd>
          </div>
        ))}
        <div className="grid gap-2 border-t border-ink/10 py-8 lg:grid-cols-[22rem_1fr] lg:gap-12">
          <dt className="text-xl font-semibold text-pirate-text">Kim yapıyor?</dt>
          <dd className="text-lg text-pirate-muted">
            <a href="https://github.com/ahmetakyapi" target="_blank" rel="noopener noreferrer" className="text-pirate-text underline decoration-ink/25 underline-offset-4">ahmetakyapi</a>
          </dd>
        </div>
      </dl>
    </main>
  )
}
