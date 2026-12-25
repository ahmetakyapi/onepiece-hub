'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import Words from '@/components/motion/Words'
import { useRouter } from '@/hooks/useRouter'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'
import { getCharacterImage, getCharacterThumb } from '@/lib/constants/images'
import { CREW_AFFILIATIONS, setStoredAffiliation, type CrewAffiliationId } from '@/lib/crew-affiliation'

const CAPTAINS: Record<CrewAffiliationId, string> = {
  'straw-hat': 'luffy',
  'red-hair': 'shanks',
  heart: 'law',
  blackbeard: 'blackbeard',
  whitebeard: 'whitebeard',
  revolutionary: 'dragon',
}

const INPUT =
  'h-12 w-full rounded-xl bg-ink/[0.07] px-4 text-base text-pirate-text placeholder:text-pirate-muted focus:outline-none focus:ring-2 focus:ring-sun/60'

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
    <main className="page">
      <div className="mx-auto grid max-w-md gap-16 pt-6 lg:max-w-none lg:grid-cols-2 lg:items-center lg:gap-24">
        <section className="card mx-auto w-full max-w-lg p-6 sm:p-10">
          <h1 className="text-4xl font-bold text-pirate-text sm:text-5xl"><Words key={String(isRegister)} text={isRegister ? 'Tayfaya Katıl' : 'Tekrar Hoş Geldin'} /></h1>
          <p className="mt-3 text-lg text-pirate-muted">
            {isRegister ? 'Kullanıcı adı ve şifre yeter, e-posta istemiyoruz.' : 'Giriş yap, kaldığın bölümden devam et.'}
          </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {isRegister && (
            <div className="after-title">
              <label htmlFor="login-name" className="mb-1.5 block text-sm font-semibold text-pirate-text">
                Görünen isim <span className="font-normal text-pirate-muted">(isteğe bağlı)</span>
              </label>
              <input id="login-name" type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={INPUT} />
            </div>
          )}

          <div>
            <label htmlFor="login-username" className="mb-1.5 block text-sm font-semibold text-pirate-text">Kullanıcı Adı</label>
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
                className="ico absolute right-1 top-1 flex h-10 w-11 items-center justify-center rounded-lg text-pirate-muted transition-colors hover:text-pirate-text"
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
            <fieldset className="after-title">
              <legend className="mb-2 text-sm font-semibold text-pirate-text">Mürettebatını seç</legend>
              <div className="grid grid-cols-3 gap-2.5">
                {CREW_AFFILIATIONS.map((c) => {
                  const active = crewPick === c.id
                  return (
                    <label
                      key={c.id}
                      className={cn(
                        'pick cursor-pointer rounded-2xl border-2 p-1.5 text-center transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold',
                        active ? 'border-sun' : 'border-transparent hover:bg-ink/[0.05]',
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
            <p id="login-error" role="alert" className="is-wrong text-base font-medium text-luffy">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading || !!user} aria-busy={loading} className="btn-gold !min-h-[3.25rem] w-full !text-base disabled:opacity-60">
            {isRegister ? 'Hesap Oluştur' : 'Giriş Yap'}
            {loading && <Loader2 className="h-5 w-5 animate-spin" />}
          </button>
        </form>

          <p className="mt-6 flex flex-wrap items-center gap-x-2 text-base text-pirate-muted">
            {isRegister ? 'Zaten hesabın var mı?' : 'Hesabın yok mu?'}
            <button
              type="button"
              onClick={() => switchMode(!isRegister)}
              className="min-h-11 font-semibold text-pirate-text"
            >
              <span className="link-line is-set">{isRegister ? 'Giriş Yap' : 'Kayıt Ol'}</span>
            </button>
          </p>
        </section>
        <div key={isRegister ? crewPick : 'ace'} aria-hidden className="still swap-in hidden h-[38rem] lg:block">
          <Image src={getCharacterImage(isRegister ? CAPTAINS[crewPick] : 'ace')} alt="" fill sizes="600px" className="object-top" />
        </div>
      </div>
    </main>
  )
}
