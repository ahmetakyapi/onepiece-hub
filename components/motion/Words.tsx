import { Fragment } from 'react'

/** Başlık: kelimeler maskenin altından sırayla yükselir (CSS, `.word`). */
export default function Words({ text }: { text: string }) {
  return text.split(' ').map((w, i) => (
    <Fragment key={`${w}-${i}`}>
      {i > 0 && ' '}
      <span className="word" style={{ '--i': i } as React.CSSProperties}><span>{w}</span></span>
    </Fragment>
  ))
}
