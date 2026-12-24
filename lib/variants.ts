/** Pencere ve perde geçişleri için ortak Framer Motion varyantları. */

export const EASE = [0.22, 1, 0.36, 1] as const

export const modalBackdrop = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit:    { opacity: 0, transition: { duration: 0.15 } },
}

export const modalPanel = {
  hidden:  { opacity: 0, scale: 0.96, y: -16 },
  visible: { opacity: 1, scale: 1,    y: 0, transition: { duration: 0.25, ease: EASE } },
  exit:    { opacity: 0, scale: 0.96, y: -16, transition: { duration: 0.15 } },
}
