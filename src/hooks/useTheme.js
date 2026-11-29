import { useCallback, useEffect, useState } from 'react'

const THEME_TRANSITION_CLASS = 'theme-transitioning'
let themeTransitionTimer = null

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
    const root = document.documentElement
    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!reducedMotion) {
      root.classList.add(THEME_TRANSITION_CLASS)
      if (themeTransitionTimer) {
        window.clearTimeout(themeTransitionTimer)
      }
      themeTransitionTimer = window.setTimeout(() => {
        root.classList.remove(THEME_TRANSITION_CLASS)
        themeTransitionTimer = null
      }, 260)
    }

    const next = readDomTheme() === 'dark' ? 'light' : 'dark'
    root.setAttribute('data-theme', next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Ignore storage errors (e.g. private browsing).
    }
    setTheme(next)
  }, [])

  return { theme, toggleTheme }
}
