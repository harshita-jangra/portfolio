/**
 * Extracts the last non-empty pathname segment from a profile URL,
 * applying decodeURIComponent safely and returning the raw segment on decode error.
 */
export function extractHandle(url) {
  try {
    const { pathname } = new URL(url)
    const segments = pathname.split('/').filter(Boolean)
    if (segments.length === 0) return null
    const rawSegment = segments[segments.length - 1]
    try {
      return decodeURIComponent(rawSegment)
    } catch {
      return rawSegment
    }
  } catch {
    return null
  }
}
