import Link from '@/components/ui/Link'
import Sea from '@/components/motion/Sea'
import { BrandLockup } from '@/components/brand/CompassMark'
import { FOOTER_SECTIONS } from '@/lib/constants/navigation'

/** Alt bölüm: marka, bağlantılar, telif. Çağrı yok, sayfanın kendi eylemi var. */
export default function Footer() {
  return (
    <footer>
      {/* Sayfa denize iner */}
      <div aria-hidden className="relative h-28 overflow-clip sm:h-36"><Sea /></div>
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-8 sm:px-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <Link href="/" aria-label="One Piece Hub ana sayfa" className="brand col-span-2 self-start md:col-span-1">
            <BrandLockup markSize={30} size="md" />
          </Link>
          {FOOTER_SECTIONS.map((section) => (
            <nav key={section.title} aria-label={section.title} className="last:col-span-2 md:last:col-span-1">
              <h3 className="text-sm font-semibold text-pirate-text">{section.title}</h3>
              <ul className="fx-rise mt-2 [nav:last-child>&]:grid [nav:last-child>&]:grid-cols-2 [nav:last-child>&]:gap-x-6 md:[nav:last-child>&]:block">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="slide block py-1.5 text-sm text-pirate-muted transition-colors duration-150 hover:text-pirate-text"><span>{link.label}</span></Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-16 text-sm text-pirate-muted">
          Hayran projesidir. One Piece, Eiichiro Oda&apos;ya aittir.{' '}
          <a href="https://github.com/ahmetakyapi" target="_blank" rel="noopener noreferrer" className="link-line is-set hover:text-pirate-text">GitHub</a>
        </p>
      </div>
    </footer>
  )
}
