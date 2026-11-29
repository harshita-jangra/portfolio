import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { identity } from '../data/site.js'
import { useTheme } from '../hooks/useTheme.js'

const MOBILE_MENU_ID = 'primary-mobile-menu'

/**
 * Sticky translucent navigation bar with responsive mobile drawer and theme toggle.
 */
export function Navbar({ navItems, activeSection }) {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  // Derive initials from identity.name rather than hard-coding them.
  const initials = identity.name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  useEffect(() => {
    if (!menuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const themeLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="inline-flex min-h-[44px] items-center font-heading text-lg font-bold tracking-tight text-text transition-colors duration-150 hover:text-accent"
        >
          <span className="sm:hidden">{initials}</span>
          <span className="sr-only sm:not-sr-only"> {identity.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-4 md:flex lg:gap-6">
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex min-h-[44px] items-center px-1 font-mono text-xs tracking-wide transition-colors duration-150 ${
                  isActive ? 'text-accent' : 'text-muted hover:text-text'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-border-ui bg-panel/60 text-text transition-colors duration-150 hover:text-accent"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-border-ui bg-panel/60 text-text transition-colors duration-150 hover:text-accent md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id={MOBILE_MENU_ID}
          aria-label="Mobile navigation"
          className="max-h-[calc(100svh-4rem-env(safe-area-inset-top))] overflow-y-auto border-t border-border bg-bg/95 px-4 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur-md transition-opacity duration-150 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-[44px] items-center py-2 font-mono text-sm transition-colors duration-150 ${
                      isActive ? 'text-accent' : 'text-muted hover:text-text'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
