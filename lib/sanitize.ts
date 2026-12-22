import sanitize from 'sanitize-html'

/**
 * Kullanıcı metnindeki tüm HTML etiketlerini atar, `<` ve `&` gibi
 * karakterleri kaçışlar.
 *
 * `isomorphic-dompurify` kullanılmaz: sunucuda jsdom'a dayanıyor, jsdom'un
 * ESM bağımlılığını Vercel'in Node'u `require` edemiyor ve yorum servisi
 * komple 500 dönüyordu. Yerel Node bunu göstermez; denemek için:
 * `NODE_OPTIONS=--no-experimental-require-module npm start`.
 */
export function stripHTML(dirty: string): string {
  return sanitize(dirty, { allowedTags: [], allowedAttributes: {} })
}
