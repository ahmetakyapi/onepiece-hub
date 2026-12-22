/* Rota perdesinin kayıt noktası. Perde (`components/motion/RouteCurtain`)
   burada bir yakalayıcı kaydeder; gezinme başlatan her yer (`ui/Link`,
   `hooks/useRouter`) önce ona sorar.

   Eskiden perde `router.push`ı yerinde değiştiriyordu. Next 16'da bu iki
   sebeple ölü: `useRouter()` her bileşene ayrı bir kopya veriyor ve
   `next/link` `push`ı hiç çağırmıyor. */

export type CurtainOptions = { scroll?: boolean }
type Interceptor = (href: string, navigate: () => void, options?: CurtainOptions) => boolean

let interceptor: Interceptor | null = null

/** Perdeyi devreye alır; dönen fonksiyon devreden çıkarır. */
export function registerCurtain(fn: Interceptor): () => void {
  interceptor = fn
  return () => { if (interceptor === fn) interceptor = null }
}

/** `true`: gezinmeyi perde üstlendi, `navigate`i o çağıracak. */
export function runCurtain(href: string, navigate: () => void, options?: CurtainOptions): boolean {
  return interceptor?.(href, navigate, options) ?? false
}
