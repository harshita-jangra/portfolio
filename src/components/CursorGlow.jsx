import { useEffect, useRef, useState } from 'react'

function readGlowEligibility() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  const canHoverFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return canHoverFine && !reducedMotion
}

/**
 * Pointer-following accent glow active only on fine-pointer hover devices without reduced motion.
 * Updates DOM transforms inside requestAnimationFrame with zero per-move React state updates.
 */
export function CursorGlow() {
  const [enabled, setEnabled] = useState(readGlowEligibility)
  const orbRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncEligibility = () => {
      setEnabled(hoverQuery.matches && !motionQuery.matches)
    }

    hoverQuery.addEventListener('change', syncEligibility)
    motionQuery.addEventListener('change', syncEligibility)

    return () => {
      hoverQuery.removeEventListener('change', syncEligibility)
      motionQuery.removeEventListener('change', syncEligibility)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    let rafId = null
    let nextX = 0
    let nextY = 0
    let hasMoved = false

    const updatePosition = () => {
      rafId = null
      const orb = orbRef.current
      if (!orb || !hasMoved) return
      orb.style.transform = `translate3d(${nextX}px, ${nextY}px, 0) translate(-50%, -50%)`
      orb.style.opacity = '1'
    }

    const handlePointerMove = (event) => {
      nextX = event.clientX
      nextY = event.clientY
      hasMoved = true
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updatePosition)
      }
    }

    const hideOrb = () => {
      const orb = orbRef.current
      if (orb) {
        orb.style.opacity = '0'
      }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', hideOrb)
    window.addEventListener('blur', hideOrb)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.documentElement.removeEventListener('mouseleave', hideOrb)
      window.removeEventListener('blur', hideOrb)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [enabled])

  if (!enabled) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
    >
      <div
        ref={orbRef}
        style={{ opacity: 0 }}
        className="cursor-glow-orb h-80 w-80 rounded-full transition-opacity duration-200 will-change-transform"
      />
    </div>
  )
}
