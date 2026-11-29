import { useCallback, useEffect, useState } from 'react'

function readDomTheme() {
  if (typeof document === 'undefined') return 'dark'
  const current = document.documentElement.getAttribute('data-theme')
  return current === 'light' ? 'light' : 'dark'
}

/**
 * Syncs theme state with the root [data-theme] attribute and persists choice to localStorage.
 */
export function useTheme() {
  const [theme, setTheme] = useState(readDomTheme)

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setTheme(readDomTheme())
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => observer.disconnect()
  }, [])

  const toggleTheme = useCallback(() => {
    const next = readDomTheme() === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Ignore storage errors (e.g. private browsing).
    }
    setTheme(next)
  }, [])

  return { theme, toggleTheme }
}
