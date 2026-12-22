'use client'

import { useMemo } from 'react'
import { useRouter as useNextRouter } from 'next/navigation'
import { runCurtain } from '@/lib/curtain'

/** `next/navigation`daki `useRouter`ın aynısı; `push` rota perdesinden geçer. */
export function useRouter() {
  const router = useNextRouter()
  return useMemo<typeof router>(
    () => ({
      ...router,
      push: (href, options) => {
        const navigate = () => router.push(href, options)
        if (!runCurtain(href, navigate, options)) navigate()
      },
    }),
    [router],
  )
}
