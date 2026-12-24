import type { DevilFruitEntry } from '@/types'

/* "Tori Tori no Mi, Model: Phoenix" → ad + model. Nika'nın iki adı "/" ile
   ayrılı: bilinen adı başlık, gerçek adı model satırı. */
export function splitFruitName(name: string): { title: string; model: string } {
  const [first, second] = name.split(' / ')
  if (second) return { title: first, model: second }
  const [title, model] = name.split(', Model: ')
  return { title, model: model ? `Model: ${model}` : '' }
}

/** "Sabo (eski: Portgas D. Ace)" → "Sabo" · "Sakazuki / Akainu" → "Sakazuki" */
export function shortUser(user: string): string {
  return user.replace(/\s*\(.*$/, '').split(' / ')[0]
}

export const TYPE_ORDER: readonly DevilFruitEntry['type'][] = [
  'Mythical Zoan', 'Logia', 'Paramecia', 'Special Paramecia', 'Ancient Zoan', 'Zoan',
]
