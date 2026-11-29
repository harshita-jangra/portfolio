import { useEffect } from 'react'
import { audioManager, TRANSITION_SOUND_KEYS } from '../utils/audioManager.js'

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'open-source', 'profiles', 'contact']

function findActiveSectionIndex() {
  const probeY = window.innerHeight * 0.45
  let bestIdx = 0
  let bestDistance = Infinity

  for (let i = 0; i < SECTION_IDS.length; i += 1) {
    const el = document.getElementById(SECTION_IDS[i])
    if (!el) continue
    const rect = el.getBoundingClientRect()
    if (rect.top <= probeY && rect.bottom >= probeY) {
      return i
    }
    const center = (rect.top + rect.bottom) / 2
    const dist = Math.abs(center - probeY)
    if (dist < bestDistance) {
      bestDistance = dist
      bestIdx = i
    }
  }

  return bestIdx
}

/**
 * Coordinates scroll-driven section transition audio (responsive to both scroll directions
 * without continuous repetition) and global hover/click sound feedback across interactive elements.
 */
export function SceneAudioController() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    let currentIdx = findActiveSectionIndex()
    let rafId = null
    let suppressUntil = 0
    let lastHoveredEl = null

    const evaluateScrollScene = () => {
      rafId = null
      const now = performance.now()
      const nextIdx = findActiveSectionIndex()

      if (nextIdx === currentIdx) return

      const prevIdx = currentIdx
      currentIdx = nextIdx

      if (!audioManager.getState().enabled) return
      if (now < suppressUntil) return

      const delta = Math.abs(nextIdx - prevIdx)
      if (delta === 1) {
        const pairIdx = Math.min(prevIdx, nextIdx)
        const cueKey = TRANSITION_SOUND_KEYS[pairIdx]
        if (cueKey) {
          void audioManager.play(cueKey)
        }
      } else if (delta > 1) {
        const destPairIdx = Math.max(0, Math.min(TRANSITION_SOUND_KEYS.length - 1, nextIdx - 1))
        const cueKey = TRANSITION_SOUND_KEYS[destPairIdx]
        suppressUntil = now + 750
        if (cueKey) {
          void audioManager.play(cueKey)
        }
      }
    }

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(evaluateScrollScene)
      }
    }

    const handlePointerOver = (event) => {
      if (event.pointerType !== 'mouse') return
      if (!audioManager.getState().enabled) return
      if (!(event.target instanceof Element)) return

      const interactive = event.target.closest('button, a[href], [role="button"]')
      if (!interactive) {
        lastHoveredEl = null
        return
      }
      if (interactive === lastHoveredEl) return
      lastHoveredEl = interactive

      if (interactive.hasAttribute('disabled')) return
      const cueAttr = interactive.getAttribute('data-sound-cue')
      if (cueAttr === 'none') return

      if (cueAttr === 'cardInteract') {
        void audioManager.play('cardInteract', { gainScale: 0.72 })
      } else {
        void audioManager.play('uiHover')
      }
    }

    const handleClick = (event) => {
      if (!audioManager.getState().enabled) return
      if (!(event.target instanceof Element)) return

      const interactive = event.target.closest('button, a[href], [role="button"]')
      if (!interactive || interactive.hasAttribute('disabled')) return

      const cueAttr = interactive.getAttribute('data-sound-cue')
      if (cueAttr === 'none') return

      // Suppress intermediate section sounds briefly on smooth anchor jumps
      if (interactive instanceof HTMLAnchorElement) {
        const href = interactive.getAttribute('href') || ''
        if (href.startsWith('#') && href.length > 1) {
          suppressUntil = performance.now() + 850
        }
      }

      if (cueAttr) {
        void audioManager.play(cueAttr)
      } else {
        void audioManager.play('uiClick')
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('pointerover', handlePointerOver, { passive: true })
    document.addEventListener('click', handleClick)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('pointerover', handlePointerOver)
      document.removeEventListener('click', handleClick)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return null
}
