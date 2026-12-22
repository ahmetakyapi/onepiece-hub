'use client'

import NextLink from 'next/link'
import { useRouter } from 'next/navigation'
import type { ComponentProps } from 'react'
import { runCurtain } from '@/lib/curtain'

type Props = ComponentProps<typeof NextLink>

/**
 * Projenin `Link`i — `next/link` yerine HER YERDE bu kullanılır, yoksa rota
 * perdesi (`lib/curtain.ts`) atlanır.
 *
 * `onNavigate` linkin kendi `onClick`inden SONRA ve yalnız uygulama içi
 * gezinmede çalışır: spoiler kilidi `preventDefault` ederse buraya hiç
 * gelinmez, yeni sekme ve dış link tıklamaları da etkilenmez.
 */
export default function Link({ onNavigate, ...props }: Props) {
  const router = useRouter()

  return (
    <NextLink
      {...props}
      onNavigate={(e) => {
        let cancelled = false
        onNavigate?.({ preventDefault: () => { cancelled = true; e.preventDefault() } })
        const { href, replace, scroll } = props
        if (cancelled || replace || typeof href !== 'string') return
        if (runCurtain(href, () => router.push(href, { scroll }), { scroll })) e.preventDefault()
      }}
    />
  )
}
