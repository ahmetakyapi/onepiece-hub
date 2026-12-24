/**
 * İzleme kaynağı yapılandırması.
 *
 * Bölümler OnePaceTR'de yayınlanıyor. Site kendini başka sayfalara gömülmeye
 * kapattı (`X-Frame-Options: DENY`, `frame-ancestors 'none'`), bu yüzden
 * eskiden kullandığımız iframe hiçbir tarayıcıda açılmıyor. Kaynağın tercihine
 * uyuyoruz: bölüm orada, yeni sekmede açılır; ilerleme, özet ve sıradaki bölüm
 * burada kalır. Aracı sunucuyla başlık silip gömmeye ÇALIŞMA.
 */

export const PLAYER_SOURCE = {
  name: 'OnePaceTR',
  baseUrl: 'https://onepacetr.net',
  /** Kaynakta yayında olan son global bölüm. Yeni bölüm gelince ELLE artır,
      sayaçlar ve "yakında" etiketleri buna bağlı. */
  lastEpisode: 451,
  episodeUrl: (globalEpisodeNumber: number) =>
    `https://onepacetr.net/bolum/${globalEpisodeNumber}`,
} as const

/** Bölüm kaynakta yayında mı? */
export function isEpisodeAvailable(globalEpisodeNumber: number): boolean {
  return globalEpisodeNumber <= PLAYER_SOURCE.lastEpisode
}

/** Klavye kısayolları — hem handler hem yardım paneli bu listeden beslenir */
export const PLAYER_SHORTCUTS = [
  { keys: ['O'], label: 'Bölümü aç' },
  { keys: ['→', 'N'], label: 'Sonraki bölüm' },
  { keys: ['←', 'P'], label: 'Önceki bölüm' },
  { keys: ['W'], label: 'İzlendi işaretle' },
  { keys: ['U'], label: 'Sıradaki izlenmemiş bölüm' },
  { keys: ['?'], label: 'Bu yardım' },
  { keys: ['Esc'], label: 'Kapat' },
] as const

export const PLAYER_STORAGE_KEYS = {
  lastWatched: 'onepiece-last-watched',
} as const
