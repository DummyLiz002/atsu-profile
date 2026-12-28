/**
 * Turns what people type ("instagram.com/nama") into a safe web address.
 * Returns null for anything that is not a normal http(s) link, so addresses
 * such as `javascript:` can never reach an href.
 */
export function normalizeUrl(input: string): string | null {
  const trimmed = input.trim()
  if (trimmed === '' || /\s/.test(trimmed)) return null

  const hasScheme = /^[a-z][a-z\d+.-]*:/i.test(trimmed) && !/^[^/]+:\d+(\/|$)/.test(trimmed)
  const candidate = hasScheme ? trimmed : `https://${trimmed}`

  let url: URL
  try {
    url = new URL(candidate)
  } catch {
    return null
  }

  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
  if (!url.hostname.includes('.')) return null
  if (url.username !== '' || url.password !== '') return null
  return url.href
}

/**
 * Short form for tables and inputs. Only `https://` is left out, because that is
 * what `normalizeUrl` adds back; `http://` has to stay visible to be kept.
 */
export function displayUrl(url: string): string {
  return url.replace(/^https:\/\//i, '').replace(/\/$/, '')
}
