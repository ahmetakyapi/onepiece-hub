import Image from 'next/image'
import HakiStage from '@/components/haki/HakiStage'
import { FUN_FACTS, HAKI_LEVELS, HAKI_MASTERS, HAKI_TONE, HAKI_TYPES } from '@/components/haki/haki-data'
import Meter from '@/components/lore/Meter'
import Link from '@/components/ui/Link'
import PageHero from '@/components/wiki/PageHero'
import { getCharacterImage, getCharacterThumb } from '@/lib/constants/images'

const USER_COUNT = new Set(HAKI_TYPES.flatMap((h) => h.users.map((u) => u.slug))).size
const TRIPLE_COUNT = HAKI_MASTERS.filter((m) => Object.keys(m.levels).length === HAKI_TYPES.length).length

export default function HakiPage() {
  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          title="Haki"
          subtitle="İradenin gücü"
          description="Her canlının içinde uyuyan irade. Çoğu insan farkına bile varmaz, New World'de ise onsuz hayatta kalınmaz."
          cast={['rayleigh', 'garp', 'oden', 'yamato', 'ace']}
          stats={[
            { value: HAKI_TYPES.length, label: 'Haki türü' },
            { value: USER_COUNT, label: 'Bilinen kullanıcı' },
            { value: TRIPLE_COUNT, label: 'Üçüne de hâkim' },
          ]}
        />

        <HakiStage />

        <section aria-labelledby="haki-masters" className="mt-16">
          <h2 id="haki-masters" className="text-3xl font-extrabold text-pirate-text sm:text-4xl">Birden Fazlasına Hükmedenler</h2>
          <div className="mt-6 overflow-hidden rounded-2xl bg-ocean-surface shadow-card">
            <table className="w-full table-fixed text-left">
              <thead>
                <tr className="text-sm text-pirate-muted">
                  <th scope="col" className="w-[44%] py-3.5 pl-4 font-semibold sm:w-[40%] sm:pl-6">Karakter</th>
                  {HAKI_TYPES.map((h) => (
                    <th key={h.id} scope="col" className="px-1 py-3.5 font-semibold sm:px-4">
                      <span className="sm:hidden">{h.short.slice(0, 6)}{h.short.length > 6 && '.'}</span>
                      <span className="hidden sm:inline">{h.short}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {HAKI_MASTERS.map((m) => (
                  <tr key={m.slug} className="border-t border-ink/10">
                    <th scope="row" className="py-2.5 pl-4 pr-2 sm:pl-6">
                      <Link href={`/characters/${m.slug}`} className="group flex min-h-11 items-center gap-3 sm:gap-4">
                        <Image src={getCharacterThumb(m.slug)} alt="" width={48} height={48} className="hidden h-12 w-12 rounded-lg object-cover object-top sm:block" />
                        <span className="min-w-0">
                          <span className="block text-sm font-bold leading-snug text-pirate-text transition-colors group-hover:text-gold sm:text-base">{m.name}</span>
                          <span className="hidden text-sm font-normal text-pirate-muted sm:block">{m.title}</span>
                        </span>
                      </Link>
                    </th>
                    {HAKI_TYPES.map((h) => {
                      const level = m.levels[h.id]
                      return (
                        <td key={h.id} className="px-1 py-2.5 text-sm text-pirate-text sm:px-4">
                          {level ? (
                            <span className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
                              <Meter label="Seviye" value={HAKI_LEVELS[level].value} max={3} tone={HAKI_TONE[h.id].bar} />
                              {HAKI_LEVELS[level].label}
                            </span>
                          ) : (
                            <span className="text-pirate-muted">Yok</span>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="haki-moments" className="mt-16">
          <h2 id="haki-moments" className="mb-6 text-3xl font-extrabold text-pirate-text sm:text-4xl">Haki&apos;nin Konuştuğu Anlar</h2>
          <ul className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FUN_FACTS.map((fact) => (
              <li key={fact.text} className="reveal grid grid-cols-[6rem_1fr] overflow-hidden rounded-2xl bg-ocean-surface shadow-card last:md:col-span-2 last:lg:col-span-1">
                <div className="relative min-h-36 bg-ocean-elevated">
                  <Image src={getCharacterImage(fact.slug)} alt="" fill sizes="96px" className="object-cover object-[50%_8%]" />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-extrabold text-pirate-text">
                    {fact.character}
                    {fact.arc && <span className="font-normal text-pirate-muted">, {fact.arc}</span>}
                  </h3>
                  <p className="mt-1.5 text-sm text-pirate-muted">{fact.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
