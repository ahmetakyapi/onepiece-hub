import { memo } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import { cn } from '@/lib/utils'
import { getArcImage } from '@/lib/constants/images'

export type BestScore = { score: number; totalQ: number }

type QuizCardProps = {
  slug: string
  name: string
  sagaName: string
  questionCount: number
  best?: BestScore
  /** Izgarayı deliksiz kapatan genişletme sınıfı */
  className?: string
  large?: boolean
}

function QuizCard({ slug, name, sagaName, questionCount, best, className, large }: QuizCardProps) {
  return (
    <Link
      href={`/quiz/${slug}`}
      className={cn(
        'scene-dark group relative block h-full overflow-hidden rounded-2xl bg-ocean-deep shadow-card',
        className,
      )}
    >
      <Image
        src={getArcImage(slug)}
        alt=""
        fill
        className="object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
        sizes={large ? '(min-width: 1024px) 40rem, 100vw' : '(min-width: 1024px) 20rem, 50vw'}
      />
      <span className="absolute inset-0 bg-gradient-to-t from-ocean-deep from-10% via-ocean-deep/55 via-45% to-transparent" />

      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
        <span className="min-w-0">
          <span
            className={cn(
              'block font-extrabold leading-tight tracking-tight text-pirate-text',
              large ? 'text-xl sm:text-2xl lg:text-4xl' : 'text-lg sm:text-xl',
            )}
          >
            {name}
          </span>
          <span className="mt-1 block text-sm text-pirate-text/80">
            {best ? (
              <>
                En iyi skorun{' '}
                <span className={cn('font-bold', best.score === best.totalQ ? 'text-gold' : 'text-pirate-text')}>
                  {best.score}/{best.totalQ}
                </span>
              </>
            ) : (
              <>
                {questionCount} soru
                <span className="hidden sm:inline">, {sagaName}</span>
              </>
            )}
          </span>
        </span>
        <span
          aria-hidden
          className="hidden h-11 w-11 flex-shrink-0 translate-y-2 items-center justify-center rounded-full bg-gold text-ocean-deep opacity-0 transition-[transform,opacity] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:flex"
        >
          <ArrowRight className="h-5 w-5" />
        </span>
      </span>
    </Link>
  )
}

export default memo(QuizCard)
