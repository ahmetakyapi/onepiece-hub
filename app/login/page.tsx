'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowRight, Check, Eye, EyeOff, Loader2 } from 'lucide-react'
import { useRouter } from '@/hooks/useRouter'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'
import { getCharacterImage, getCharacterThumb } from '@/lib/constants/images'
import { CREW_AFFILIATIONS, setStoredAffiliation, type CrewAffiliationId } from '@/lib/crew-affiliation'

const SCENE = ['ace', 'shanks', 'nami', 'law'] as const

const CAPTAINS: Record<CrewAffiliationId, string> = {
  'straw-hat': 'luffy',
  'red-hair': 'shanks',
  heart: 'law',
  blackbeard: 'blackbeard',
  whitebeard: 'whitebeard',
  revolutionary: 'dragon',
}

const PERKS = [
  'İzlediğin bölümler her cihazda aynı.',
  'En iyi quiz skorların ve rozetlerin saklı.',
  'Favorilerin ve yorumların profilinde.',
]

const INPUT =
  'h-12 w-full rounded-xl border border-pirate-dim/60 bg-ocean-surface px-4 text-base text-pirate-text placeholder:text-pirate-muted/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25'

/** Giriş sonrası dönülecek yol. Yalnız site içi adres kabul edilir. */
function getReturnPath(): string {
  const from = new URLSearchParams(window.location.search).get('from')
  return from && /^\/(?![/\\])/.test(from) ? from : '/'
}

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [name, setName] = useState('')
  const [crewPick, setCrewPick] = useState<CrewAffiliationId>('straw-hat')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { user, login, register } = useAuth()
  const router = useRouter()

  /* Zaten girişliyse ya da giriş az önce olduysa geri dön */
  useEffect(() => {
    if (user) router.replace(getReturnPath())
  }, [user, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const result = isRegister
        ? await register(username, password, name || undefined)
        : await login(username, password)
      if (result.error) {
        setError(result.error)
        setLoading(false)
        return
      }
      if (isRegister) setStoredAffiliation(crewPick)
      window.dispatchEvent(new Event('route-loading:start'))
    } catch {
      setError('Sunucuya ulaşılamadı. Bağlantını kontrol edip tekrar dene.')
      setLoading(false)
    }
  }

  const switchMode = (register: boolean) => {
    setIsRegister(register)
    setError('')
  }

  return (
    <main className="relative z-10 min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl border border-pirate-border bg-ocean-surface shadow-card lg:min-h-[42rem] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          {/* Telefonda formun altında, masaüstünde solda */}
          <section className="scene-dark relative order-2 flex min-h-[24rem] flex-col justify-end overflow-hidden bg-ocean-deep lg:order-1">
            <div aria-hidden className="absolute inset-0 -mx-[6%] flex">
              {SCENE.map((slug, i) => (
                <div
                  key={slug}
                  className="hero-strip relative -ml-[5%] h-full flex-1 overflow-hidden bg-ocean-elevated"
                  style={{ '--i': i } as React.CSSProperties}
                >
                  <Image
                    src={getCharacterImage(slug)}
                    alt=""
                    fill
                    className="object-cover object-[50%_10%]"
                    sizes="(min-width: 1024px) 14rem, 30vw"
                  />
                </div>
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep from-20% via-ocean-deep/70 via-50% to-transparent" />
            <div className="relative p-6 sm:p-10 lg:p-12">
              <h2 className="max-w-md text-3xl font-extrabold text-pirate-text sm:text-4xl lg:text-5xl">Seyir defterin kaybolmasın</h2>
              <ul className="mt-5 space-y-2.5">
                {PERKS.map((perk) => (
                  <li key={perk} className="flex items-start gap-3 text-base text-pirate-text/85">
                    <Check className="mt-1 h-5 w-5 flex-shrink-0 text-gold" />
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="order-1 flex flex-col justify-center p-5 sm:p-10 lg:order-2 lg:p-12">
            <h1 className="text-3xl font-extrabold text-pirate-text sm:text-4xl">{isRegister ? 'Tayfaya Katıl' : 'Tekrar Hoş Geldin'}</h1>
            <p className="mt-2 text-base text-pirate-muted">
              {isRegister ? 'Bir kullanıcı adı ve şifre yeter, e‑posta istemiyoruz.' : 'Giriş yap, kaldığın bölümden devam et.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              {isRegister && (
                <div>
                  <label htmlFor="login-name" className="mb-1.5 block text-sm font-semibold text-pirate-text">
                    Görünen isim <span className="font-normal text-pirate-muted">(isteğe bağlı)</span>
                  </label>
                  <input id="login-name" type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={INPUT} />
                </div>
              )}

              <div>
                <label htmlFor="login-username" className="mb-1.5 block text-sm font-semibold text-pirate-text">Kullanıcı adı</label>
                <input
                  id="login-username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  minLength={3}
                  maxLength={20}
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  aria-describedby={error ? 'login-error' : undefined}
                  className={INPUT}
                />
              </div>

              <div>
                <label htmlFor="login-password" className="mb-1.5 block text-sm font-semibold text-pirate-text">Şifre</label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    autoComplete={isRegister ? 'new-password' : 'current-password'}
                    aria-describedby={isRegister ? 'password-note' : undefined}
                    className={cn(INPUT, 'pr-14')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-pressed={showPassword}
                    aria-label="Şifreyi göster"
                    className="absolute right-1 top-1 flex h-10 w-11 items-center justify-center rounded-lg text-pirate-muted transition-colors hover:text-pirate-text"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {isRegister && (
                  <p id="password-note" className="mt-2 text-sm text-pirate-muted">
                    En az 6 karakter. Sıfırlama yok, unutmayacağın bir şey seç.
                  </p>
                )}
              </div>

              {isRegister && (
                <fieldset>
                  <legend className="mb-2 text-sm font-semibold text-pirate-text">Mürettebatını seç</legend>
                  <div className="grid grid-cols-3 gap-2.5">
                    {CREW_AFFILIATIONS.map((c) => {
                      const active = crewPick === c.id
                      return (
                        <label
                          key={c.id}
                          className={cn(
                            'cursor-pointer rounded-xl border-2 p-1.5 text-center transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold',
                            active ? 'border-gold bg-gold/10' : 'border-pirate-border hover:border-pirate-dim',
                          )}
                        >
                          <input type="radio" name="crew" value={c.id} checked={active} onChange={() => setCrewPick(c.id)} className="sr-only" />
                          <span className="relative block h-16 overflow-hidden rounded-lg sm:h-20">
                            <Image src={getCharacterThumb(CAPTAINS[c.id])} alt="" fill className="object-cover object-[50%_8%]" sizes="9rem" />
                          </span>
                          <span className="mt-1.5 block text-xs font-semibold text-pirate-text sm:text-sm">{c.name}</span>
                        </label>
                      )
                    })}
                  </div>
                </fieldset>
              )}

              {error && (
                <p id="login-error" role="alert" className="rounded-xl border border-luffy/40 bg-luffy/10 px-4 py-3 text-sm font-semibold text-pirate-text">
                  {error}
                </p>
              )}

              <button type="submit" disabled={loading || !!user} aria-busy={loading} className="btn-gold min-h-[3.25rem] w-full text-base disabled:opacity-60">
                {isRegister ? 'Hesap Oluştur' : 'Giriş Yap'}
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ArrowRight className="h-5 w-5" />}
              </button>
            </form>

            <p className="mt-5 flex flex-wrap items-center gap-x-2 text-base text-pirate-muted">
              {isRegister ? 'Zaten hesabın var mı?' : 'Hesabın yok mu?'}
              <button
                type="button"
                onClick={() => switchMode(!isRegister)}
                className="min-h-11 font-bold text-pirate-text underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-gold"
              >
                {isRegister ? 'Giriş Yap' : 'Kayıt Ol'}
              </button>
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
