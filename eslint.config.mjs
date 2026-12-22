import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

/* Next 16'da `next lint` yok; ESLint doğrudan çalışır ("lint": "eslint ."). */
export default defineConfig([
  ...nextVitals,
  {
    /* eslint-config-next 16, react-hooks 7'nin React Compiler kurallarını
       getiriyor; projede derleyici KAPALI ve yakaladıkları desenler bilinçli
       (ör. mount sonrası senkron). Derleyici açılırsa ayrı iş olarak ele alınır. */
    rules: {
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/purity': 'off',
      'react-hooks/immutability': 'off',
      'react/no-unescaped-entities': 'off',
      '@next/next/no-img-element': 'warn',
    },
  },
  {
    files: ['app/**', 'components/**', 'hooks/**'],
    ignores: ['components/ui/Link.tsx', 'hooks/useRouter.ts'],
    rules: {
      'no-restricted-imports': ['error', {
        paths: [
          { name: 'next/link', message: "Rota perdesi için '@/components/ui/Link' kullan." },
          { name: 'next/navigation', importNames: ['useRouter'], message: "Rota perdesi için '@/hooks/useRouter' kullan." },
        ],
      }],
    },
  },
  globalIgnores(['.next/**', 'drizzle/**', 'next-env.d.ts']),
])
