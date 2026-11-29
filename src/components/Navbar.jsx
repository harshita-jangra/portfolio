import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Menu, SlidersHorizontal, Volume2, VolumeX, X } from 'lucide-react'
import { identity } from '../data/site.js'
import { useAudio } from '../hooks/useAudio.js'

const MOBILE_MENU_ID = 'primary-mobile-menu'
const VOLUME_POPOVER_ID = 'sound-volume-popover'

/**
 * Fixed transparent dark navigation bar with animated active-section indicator,
 * subtle frosted blur on scroll, centered desktop links, and sound ON/OFF + volume popover.
 */
export function Navbar({ navItems, activeSection }) {
  const shouldReduceMotion = useReducedMotion()
  const { soundEnabled, volume, toggleSound, setVolume } = useAudio()
  const [menuOpen, setMenuOpen] = useState(false)
  const [volumeOpen, setVolumeOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButtonRef = useRef(null)
  const soundClusterRef = useRef(null)

  useEffect(() => {
    const syncScrollState = () => {
      setScrolled(window.scrollY > 24)
    }

    syncScrollState()
    window.addEventListener('scroll', syncScrollState, { passive: true })
    return () => window.removeEventListener('scroll', syncScrollState)
  }, [])

  useEffect(() => {
    if (!menuOpen && !volumeOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (volumeOpen) setVolumeOpen(false)
        if (menuOpen) {
          setMenuOpen(false)
          menuButtonRef.current?.focus()
        }
      }
    }

    const handleOutsidePointer = (event) => {
      if (
        volumeOpen &&
        soundClusterRef.current &&
        event.target instanceof Node &&
        !soundClusterRef.current.contains(event.target)
      ) {
        setVolumeOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('pointerdown', handleOutsidePointer)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('pointerdown', handleOutsidePointer)
    }
  }, [menuOpen, volumeOpen])

  const volumePercent = Math.round(volume * 100)

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled
          ? 'border-b border-[#F5F7FF]/12 bg-[#050814]/82 shadow-[0_8px_36px_rgba(3,6,18,0.55)] backdrop-blur-xl'
          : 'border-b border-[#F5F7FF]/[0.05] bg-gradient-to-b from-[#050814]/80 via-[#050814]/35 to-transparent backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-10">
        <a
          href="#hero"
          data-sound-cue="navClick"
          className="inline-flex min-h-[44px] items-center justify-self-start font-heading text-base font-bold tracking-tight text-[#F5F7FF] transition-colors duration-150 hover:text-[#369BFF] sm:text-lg"
        >
          {identity.name}
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center justify-self-center gap-5 md:flex lg:gap-7"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-sound-cue="navClick"
                aria-current={isActive ? 'location' : undefined}
                className={`group/nav relative inline-flex min-h-[44px] items-center px-1.5 font-mono text-xs tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-[#369BFF]'
                    : 'text-[#F5F7FF]/75 hover:text-[#F5F7FF]'
                }`}
              >
                <span className="transition-transform duration-150 group-hover/nav:-translate-y-0.5">
                  {item.label}
                </span>

                {/* Subtle hover underline for inactive links */}
                {!isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1.5 bottom-2 left-1.5 h-px origin-left scale-x-0 bg-[#F5F7FF]/45 transition-transform duration-200 group-hover/nav:scale-x-100"
                  />
                )}

                {/* Smooth shared active-section indicator */}
                {isActive && (
                  <motion.span
                    layoutId={shouldReduceMotion ? undefined : 'nav-active-underline'}
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    aria-hidden="true"
                    className="absolute right-1 bottom-2 left-1 h-[2px] rounded-full bg-[linear-gradient(90deg,#369BFF_0%,#A78BFA_100%)] shadow-[0_0_10px_rgba(54,155,255,0.65)]"
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center justify-self-end gap-2">
          {/* Sound ON/OFF Toggle + Volume Control Popover */}
          <div ref={soundClusterRef} className="relative flex items-center">
            <div
              className={`inline-flex items-center rounded-xl border transition-all duration-200 ${
                soundEnabled
                  ? 'border-[#369BFF]/75 bg-[linear-gradient(135deg,rgba(54,155,255,0.22)_0%,rgba(167,139,250,0.20)_100%)] shadow-[0_0_22px_rgba(54,155,255,0.42),0_0_34px_rgba(167,139,250,0.25)]'
                  : 'border-[#F5F7FF]/18 bg-[#101A32]/65'
              }`}
            >
              <button
                type="button"
                onClick={toggleSound}
                data-sound-cue="none"
                aria-pressed={soundEnabled}
                aria-label={soundEnabled ? 'Mute website sound effects' : 'Enable website sound effects'}
                className={`relative inline-flex h-11 items-center gap-2 px-3 font-mono text-[11px] font-medium transition-colors duration-150 ${
                  soundEnabled
                    ? 'text-[#F5F7FF] hover:text-[#369BFF]'
                    : 'text-[#F5F7FF]/70 hover:text-[#F5F7FF]'
                }`}
              >
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4 text-[#369BFF] drop-shadow-[0_0_8px_rgba(54,155,255,0.85)]" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{soundEnabled ? 'SFX ON' : 'SFX OFF'}</span>
                {soundEnabled && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#A78BFA] shadow-[0_0_8px_#A78BFA]"
                  />
                )}
              </button>

              <button
                type="button"
                onClick={() => setVolumeOpen((prev) => !prev)}
                data-sound-cue="none"
                aria-expanded={volumeOpen}
                aria-controls={VOLUME_POPOVER_ID}
                aria-label="Adjust sound effects volume"
                className={`inline-flex h-11 w-9 items-center justify-center border-l transition-colors duration-150 ${
                  soundEnabled
                    ? 'border-[#369BFF]/35 text-[#F5F7FF]/85 hover:text-[#369BFF]'
                    : 'border-[#F5F7FF]/12 text-[#F5F7FF]/55 hover:text-[#F5F7FF]'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {volumeOpen && (
              <div
                id={VOLUME_POPOVER_ID}
                role="dialog"
                aria-label="Sound effects volume"
                className="absolute top-full right-0 z-50 mt-2.5 w-60 rounded-2xl border border-[#F5F7FF]/18 bg-[#070B18]/94 p-4 text-[#F5F7FF] shadow-[0_20px_54px_rgba(3,6,18,0.9),0_0_30px_rgba(54,155,255,0.2)] backdrop-blur-xl"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#369BFF]">
                    Master Volume
                  </span>
                  <span className="font-mono text-xs font-medium text-[#F5F7FF]">
                    {volumePercent}%
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={toggleSound}
                    data-sound-cue="none"
                    aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#F5F7FF]/14 bg-[#101A32]/75 text-[#F5F7FF] transition-colors hover:border-[#369BFF]/60 hover:text-[#369BFF]"
                  >
                    {soundEnabled ? (
                      <Volume2 className="h-3.5 w-3.5 text-[#369BFF]" aria-hidden="true" />
                    ) : (
                      <VolumeX className="h-3.5 w-3.5 text-[#F5F7FF]/60" aria-hidden="true" />
                    )}
                  </button>

                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={volume}
                    aria-label="Sound effects volume level"
                    onChange={(event) => setVolume(Number(event.target.value))}
                    style={{
                      background: `linear-gradient(90deg, #369BFF 0%, #A78BFA ${volumePercent}%, rgba(245,247,255,0.16) ${volumePercent}%)`,
                    }}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full accent-[#369BFF]"
                  />
                </div>

                <p className="mt-2.5 font-mono text-[10px] leading-snug text-[#F5F7FF]/60">
                  {soundEnabled
                    ? 'Cinematic transitions & UI audio active.'
                    : 'Audio muted — click SFX OFF or the speaker icon to enable.'}
                </p>
              </div>
            )}
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            data-sound-cue="navClick"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#F5F7FF]/18 bg-[#101A32]/65 text-[#F5F7FF] transition-colors duration-150 hover:border-[#369BFF]/70 hover:text-[#369BFF] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id={MOBILE_MENU_ID}
          aria-label="Mobile navigation"
          className="max-h-[calc(100svh-4rem-env(safe-area-inset-top))] overflow-y-auto border-t border-[#F5F7FF]/12 bg-[#050814]/95 px-4 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur-xl transition-opacity duration-150 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    data-sound-cue="navClick"
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-[44px] items-center py-2 font-mono text-sm transition-colors duration-150 ${
                      isActive ? 'text-[#369BFF]' : 'text-[#F5F7FF]/80 hover:text-[#F5F7FF]'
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
