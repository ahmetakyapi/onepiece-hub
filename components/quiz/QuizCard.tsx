import { memo } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { getArcThumb } from '@/lib/constants/images'

export type BestScore = { score: number; totalQ: number }

type Props = {
  slug: string
  name: string
  questionCount: number
  best?: BestScore
}

function QuizCard({ slug, name, questionCount, best }: Props) {
  return (
    <Link href={`/quiz/${slug}`} className="card h-full">
      <span className="still block aspect-[16/10]">
        <Image src={getArcThumb(slug)} alt="" fill sizes="(min-width: 1024px) 24vw, 45vw" />
      </span>
      <span className="card-body">
      <span className="block text-base font-semibold leading-snug sm:text-lg">{name}</span>
      <span className="mt-0.5 block text-sm tabular-nums text-pirate-muted">
        {best ? `En iyi skorun ${best.score}/${best.totalQ}` : `${questionCount} soru`}
      </span>
      </span>
    </Link>
  )
}

export default memo(QuizCard)
