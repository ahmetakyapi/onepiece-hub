/** Veri dosyalarındaki uzun tireyi arayüzde virgüle çevirir. */
export function tidy(text: string): string {
  return text.replace(/\s*[—–]\s+/g, ', ')
}

/** 3000000000 → "3.000.000.000" */
export function trNumber(value: number): string {
  return value.toLocaleString('tr-TR')
}
