import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'
import { evaluateHeroVisualSupport } from '../../utils/webgl.js'
import { NodeGraphFallback } from './NodeGraphFallback.jsx'

const LazyNodeGraphScene = lazy(() => import('./NodeGraphScene.jsx'))

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {
    this.props.onError?.()
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function readInitialSmallScreen() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(max-width: 767px)').matches
}

function readInitialFinePointer() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(pointer: fine)').matches
}

function readInitialPageVisible() {
  if (typeof document === 'undefined') return true
  return !document.hidden
}

/**
 * Decides between the lazy-loaded 3D WebGL scene and the static SVG fallback
 * based on device capabilities, reduced-motion preference, visibility, and errors.
 */
export function HeroVisual() {
  const containerRef = useRef(null)
  const [canUse3D, setCanUse3D] = useState(() => evaluateHeroVisualSupport())
  const [readyToLoad3D, setReadyToLoad3D] = useState(false)
  const [isSmallScreen, setIsSmallScreen] = useState(readInitialSmallScreen)
  const [hasFinePointer, setHasFinePointer] = useState(readInitialFinePointer)
  const [isInView, setIsInView] = useState(true)
  const [isPageVisible, setIsPageVisible] = useState(readInitialPageVisible)
  const [contextLost, setContextLost] = useState(false)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const screenQuery = window.matchMedia('(max-width: 767px)')
    const pointerQuery = window.matchMedia('(pointer: fine)')

    const handleMotionChange = () => {
      setCanUse3D(evaluateHeroVisualSupport({ contextLost, hasError }))
    }
    const handleScreenChange = (event) => setIsSmallScreen(event.matches)
    const handlePointerChange = (event) => setHasFinePointer(event.matches)

    motionQuery.addEventListener('change', handleMotionChange)
    screenQuery.addEventListener('change', handleScreenChange)
    pointerQuery.addEventListener('change', handlePointerChange)

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange)
      screenQuery.removeEventListener('change', handleScreenChange)
      pointerQuery.removeEventListener('change', handlePointerChange)
    }
  }, [contextLost, hasError])

  useEffect(() => {
    if (!canUse3D || contextLost || hasError || readyToLoad3D) {
      return undefined
    }

    // Defer 3D chunk loading until after hero text and portrait paint.
    if (typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(() => setReadyToLoad3D(true), { timeout: 1200 })
      return () => window.cancelIdleCallback(idleId)
    }

    const timeoutId = window.setTimeout(() => setReadyToLoad3D(true), 150)
    return () => window.clearTimeout(timeoutId)
  }, [canUse3D, contextLost, hasError, readyToLoad3D])

  useEffect(() => {
    const element = containerRef.current
    if (!element || typeof IntersectionObserver === 'undefined') {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          setIsInView(entry.isIntersecting)
        }
      },
      { threshold: 0.05 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPageVisible(!document.hidden)
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  const show3DScene = canUse3D && !contextLost && !hasError && readyToLoad3D
  const isActive = isInView && isPageVisible
  const allowPointerTilt = hasFinePointer && !isSmallScreen

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-40 sm:opacity-50 md:opacity-75"
    >
      {show3DScene ? (
        <SceneErrorBoundary fallback={<NodeGraphFallback />} onError={() => setHasError(true)}>
          <Suspense fallback={<NodeGraphFallback />}>
            <LazyNodeGraphScene
              isSmallScreen={isSmallScreen}
              isActive={isActive}
              allowPointerTilt={allowPointerTilt}
              onContextLost={() => setContextLost(true)}
            />
          </Suspense>
        </SceneErrorBoundary>
      ) : (
        <NodeGraphFallback />
      )}
    </div>
  )
}
