import { useEffect, useRef, useState } from 'react'

function readCursorEligibility() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  const desktopWidth = window.matchMedia('(min-width: 768px)').matches
  const canHoverFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return desktopWidth && canHoverFine && !reducedMotion
}

function resolveCursorVariant(target) {
  if (!(target instanceof Element)) return 'default'
  if (target.closest('input, textarea, [contenteditable="true"]')) return 'text'
  if (target.closest('button, a, [role="button"]')) return 'interactive'
  if (target.closest('.glass-panel-3d, .glass-chip-3d')) return 'card'
  return 'default'
}

/**
 * Advanced interactive custom cursor system active strictly on fine-pointer hover devices
 * without reduced motion. Uses one requestAnimationFrame interpolation loop manipulating
 * transforms directly on DOM refs (zero React re-renders per pointer move).
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(readCursorEligibility)
  const spotlightRef = useRef(null)
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const trailRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const widthQuery = window.matchMedia('(min-width: 768px)')
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncEligibility = () => {
      setEnabled(widthQuery.matches && hoverQuery.matches && !motionQuery.matches)
    }

    widthQuery.addEventListener('change', syncEligibility)
    hoverQuery.addEventListener('change', syncEligibility)
    motionQuery.addEventListener('change', syncEligibility)

    return () => {
      widthQuery.removeEventListener('change', syncEligibility)
      hoverQuery.removeEventListener('change', syncEligibility)
      motionQuery.removeEventListener('change', syncEligibility)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    let rafId = null
    let targetX = -200
    let targetY = -200
    let ringX = -200
    let ringY = -200
    let trailX = -200
    let trailY = -200
    let isVisible = false
    let isPressed = false
    let variant = 'default'
    let activeMagneticEl = null

    const releaseMagnetic = () => {
      if (activeMagneticEl) {
        activeMagneticEl.style.removeProperty('translate')
        activeMagneticEl = null
      }
    }

    const renderFrame = () => {
      const dot = dotRef.current
      const ring = ringRef.current
      const trail = trailRef.current
      const spotlight = spotlightRef.current

      if (!isVisible) {
        rafId = null
        return
      }

      ringX += (targetX - ringX) * 0.22
      ringY += (targetY - ringY) * 0.22
      trailX += (targetX - trailX) * 0.1
      trailY += (targetY - trailY) * 0.1

      const dotScale = isPressed ? 0.72 : variant === 'interactive' ? 0.6 : variant === 'text' ? 0.45 : 1
      const ringScale = isPressed
        ? 0.85
        : variant === 'interactive'
          ? 1.55
          : variant === 'card'
            ? 1.35
            : variant === 'text'
              ? 0.7
              : 1

      if (dot) {
        dot.style.opacity = variant === 'text' ? '0.45' : '1'
        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${dotScale})`
      }

      if (ring) {
        ring.style.opacity = variant === 'text' ? '0.25' : '0.9'
        ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${ringScale})`
        ring.style.borderColor =
          variant === 'interactive'
            ? 'rgba(167, 139, 250, 0.85)'
            : variant === 'card'
              ? 'rgba(54, 155, 255, 0.65)'
              : 'rgba(54, 155, 255, 0.52)'
        ring.style.backgroundColor =
          variant === 'interactive'
            ? 'rgba(54, 155, 255, 0.08)'
            : 'transparent'
      }

      if (trail) {
        trail.style.opacity = variant === 'text' ? '0' : '0.45'
        trail.style.transform = `translate3d(${trailX.toFixed(2)}px, ${trailY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${
          variant === 'interactive' ? 1.25 : 0.9
        })`
      }

      if (spotlight) {
        spotlight.style.opacity = '1'
        spotlight.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%)`
      }

      const delta = Math.abs(targetX - trailX) + Math.abs(targetY - trailY)
      if (delta > 0.35) {
        rafId = window.requestAnimationFrame(renderFrame)
      } else {
        rafId = null
      }
    }

    const scheduleFrame = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(renderFrame)
      }
    }

    const handlePointerMove = (event) => {
      if (event.pointerType !== 'mouse') return
      targetX = event.clientX
      targetY = event.clientY
      if (!isVisible) {
        ringX = targetX
        ringY = targetY
        trailX = targetX
        trailY = targetY
        isVisible = true
      }

      variant = resolveCursorVariant(event.target)

      // Subtle magnetic pull on opted-in buttons/links
      const magneticCandidate =
        event.target instanceof Element ? event.target.closest('[data-magnetic="true"]') : null
      if (magneticCandidate instanceof HTMLElement) {
        if (activeMagneticEl && activeMagneticEl !== magneticCandidate) {
          releaseMagnetic()
        }
        activeMagneticEl = magneticCandidate
        const rect = magneticCandidate.getBoundingClientRect()
        const pullX = ((event.clientX - (rect.left + rect.width / 2)) / Math.max(rect.width, 1)) * 10
        const pullY = ((event.clientY - (rect.top + rect.height / 2)) / Math.max(rect.height, 1)) * 8
        magneticCandidate.style.translate = `${pullX.toFixed(1)}px ${pullY.toFixed(1)}px`
      } else {
        releaseMagnetic()
      }

      scheduleFrame()
    }

    const handlePointerDown = (event) => {
      if (event.pointerType !== 'mouse') return
      isPressed = true
      scheduleFrame()
    }

    const handlePointerUp = () => {
      isPressed = false
      scheduleFrame()
    }

    const hideCursor = () => {
      isVisible = false
      releaseMagnetic()
      if (dotRef.current) dotRef.current.style.opacity = '0'
      if (ringRef.current) ringRef.current.style.opacity = '0'
      if (trailRef.current) trailRef.current.style.opacity = '0'
      if (spotlightRef.current) spotlightRef.current.style.opacity = '0'
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('pointerup', handlePointerUp, { passive: true })
    document.documentElement.addEventListener('mouseleave', hideCursor)
    window.addEventListener('blur', hideCursor)

    return () => {
      releaseMagnetic()
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerUp)
      document.documentElement.removeEventListener('mouseleave', hideCursor)
      window.removeEventListener('blur', hideCursor)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [enabled])

  if (!enabled) {
    return null
  }

  return (
    <>
      {/* Soft ambient cursor spotlight over world canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
      >
        <div
          ref={spotlightRef}
          style={{ opacity: 0 }}
          className="h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(54,155,255,0.12)_0%,rgba(167,139,250,0.06)_45%,transparent_72%)] transition-opacity duration-200 will-change-transform"
        />
      </div>

      {/* Crisp foreground dot + interpolated outer ring + trailing echo */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[65] overflow-hidden"
      >
        <div
          ref={trailRef}
          style={{ opacity: 0 }}
          className="h-11 w-11 rounded-full border border-[#A78BFA]/30 blur-[0.5px] will-change-transform"
        />
        <div
          ref={ringRef}
          style={{ opacity: 0 }}
          className="h-8 w-8 rounded-full border border-[#369BFF]/55 shadow-[0_0_18px_rgba(54,155,255,0.28)] transition-[border-color,background-color,opacity] duration-150 will-change-transform"
        />
        <div
          ref={dotRef}
          style={{ opacity: 0 }}
          className="h-2 w-2 rounded-full bg-[#369BFF] shadow-[0_0_12px_#369BFF,0_0_24px_rgba(167,139,250,0.8)] will-change-transform"
        />
      </div>
    </>
  )
}
