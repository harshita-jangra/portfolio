import { useEffect, useRef, useState } from 'react'
import {
  animate,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

/**
 * Scroll-driven 3D scene choreography presets across [0, 0.24, 0.73, 1].
 * Every section enters with a distinct cinematic camera move, locks flat and
 * razor-sharp across the [0.24, 0.73] reading plateau, and exits boldly into the next scene.
 */
const STAGE_PRESETS = {
  // Hero -> About: About emerges out of deep 3D space with a zoom-in & depth-unblur
  about: {
    scales: [0.68, 1, 1, 0.8],
    xs: [0, 0, 0, -210],
    ys: [110, 0, 0, -36],
    rotateXs: [-16, 0, 0, 8],
    rotateYs: [0, 0, 0, -24],
    rotateZs: [0, 0, 0, -4],
    opacities: [0.08, 1, 1, 0.1],
    blurs: [8, 0, 0, 7],
    entrySweep: 'depth-iris',
    exitSweep: 'side-slash-left',
    mobileScales: [0.92, 1, 1, 0.94],
    mobileXs: [0, 0, 0, -28],
    mobileYs: [28, 0, 0, -18],
    mobileRotateZs: [0, 0, 0, -2],
    entryShake: false,
  },
  // About -> Skills (sideways sweep in from right) -> Projects (circular spin away)
  skills: {
    scales: [0.8, 1, 1, 0.74],
    xs: [230, 0, 0, -90],
    ys: [24, 0, 0, -85],
    rotateXs: [10, 0, 0, 14],
    rotateYs: [24, 0, 0, -20],
    rotateZs: [4, 0, 0, -14],
    opacities: [0.1, 1, 1, 0.08],
    blurs: [8, 0, 0, 8],
    entrySweep: 'side-slash-right',
    exitSweep: 'orbital-crimson',
    mobileScales: [0.93, 1, 1, 0.92],
    mobileXs: [34, 0, 0, -20],
    mobileYs: [18, 0, 0, -22],
    mobileRotateZs: [2.5, 0, 0, -3],
    entryShake: true,
  },
  // Skills -> Projects (dramatic circular spin in) -> Open Source (deep zoom-out motion blur)
  projects: {
    scales: [0.68, 1, 1, 0.56],
    xs: [-135, 0, 0, 0],
    ys: [82, 0, 0, -110],
    rotateXs: [16, 0, 0, 20],
    rotateYs: [-24, 0, 0, 0],
    rotateZs: [-22, 0, 0, 4],
    opacities: [0.08, 1, 1, 0.06],
    blurs: [9, 0, 0, 11],
    entrySweep: 'orbital-spin',
    exitSweep: 'warp-zoom-out',
    mobileScales: [0.9, 1, 1, 0.91],
    mobileXs: [-24, 0, 0, 0],
    mobileYs: [28, 0, 0, -28],
    mobileRotateZs: [-4, 0, 0, 2],
    entryShake: true,
  },
  // Projects -> Open Source (emerge from depth + light sweep) -> Profiles (spiral out)
  'open-source': {
    scales: [1.22, 1, 1, 0.68],
    xs: [0, 0, 0, -115],
    ys: [92, 0, 0, -72],
    rotateXs: [-14, 0, 0, 14],
    rotateYs: [10, 0, 0, 22],
    rotateZs: [3, 0, 0, 16],
    opacities: [0.08, 1, 1, 0.08],
    blurs: [9, 0, 0, 9],
    entrySweep: 'diagonal-light-sweep',
    exitSweep: 'spiral-particles',
    mobileScales: [1.06, 1, 1, 0.92],
    mobileXs: [0, 0, 0, -24],
    mobileYs: [26, 0, 0, -22],
    mobileRotateZs: [2, 0, 0, 3.5],
    entryShake: false,
  },
  // Open Source -> Profiles (spiral/orbital in) -> Contact (dramatic camera pullback)
  profiles: {
    scales: [0.7, 1, 1, 0.62],
    xs: [115, 0, 0, 0],
    ys: [70, 0, 0, -92],
    rotateXs: [14, 0, 0, 18],
    rotateYs: [-22, 0, 0, 0],
    rotateZs: [-18, 0, 0, 0],
    opacities: [0.08, 1, 1, 0.08],
    blurs: [8, 0, 0, 9],
    entrySweep: 'spiral-particles',
    exitSweep: 'pullback-aura',
    mobileScales: [0.91, 1, 1, 0.92],
    mobileXs: [22, 0, 0, 0],
    mobileYs: [26, 0, 0, -24],
    mobileRotateZs: [-3.5, 0, 0, 0],
    entryShake: false,
  },
  // Profiles -> Contact (bold push-in cinematic reveal)
  contact: {
    scales: [1.24, 1, 1, 0.96],
    xs: [0, 0, 0, 0],
    ys: [105, 0, 0, -14],
    rotateXs: [-16, 0, 0, 0],
    rotateYs: [12, 0, 0, 0],
    rotateZs: [0, 0, 0, 0],
    opacities: [0.08, 1, 1, 0.94],
    blurs: [9, 0, 0, 0],
    entrySweep: 'horizon-reveal',
    exitSweep: null,
    mobileScales: [1.06, 1, 1, 1],
    mobileXs: [0, 0, 0, 0],
    mobileYs: [30, 0, 0, 0],
    mobileRotateZs: [0, 0, 0, 0],
    entryShake: true,
  },
}

const SWEEP_STYLES = {
  'depth-iris':
    'radial-gradient(60% 55% at 50% 50%, rgba(54, 155, 255, 0.28) 0%, rgba(167, 139, 250, 0.16) 45%, transparent 75%)',
  'side-slash-left':
    'linear-gradient(105deg, transparent 15%, rgba(54, 155, 255, 0.24) 45%, rgba(167, 139, 250, 0.22) 60%, transparent 85%)',
  'side-slash-right':
    'linear-gradient(75deg, transparent 15%, rgba(167, 139, 250, 0.24) 42%, rgba(54, 155, 255, 0.26) 58%, transparent 85%)',
  'orbital-spin':
    'conic-gradient(from 90deg, rgba(54, 155, 255, 0.28), rgba(167, 139, 250, 0.24), rgba(197, 31, 80, 0.26), transparent 68%)',
  'orbital-crimson':
    'conic-gradient(from 220deg, rgba(197, 31, 80, 0.26), rgba(167, 139, 250, 0.24), rgba(54, 155, 255, 0.22), transparent 68%)',
  'warp-zoom-out':
    'radial-gradient(55% 65% at 50% 42%, rgba(197, 31, 80, 0.26) 0%, rgba(54, 155, 255, 0.20) 48%, transparent 78%)',
  'diagonal-light-sweep':
    'linear-gradient(116deg, transparent 22%, rgba(54, 155, 255, 0.30) 46%, rgba(245, 247, 255, 0.16) 51%, rgba(167, 139, 250, 0.24) 58%, transparent 78%)',
  'spiral-particles':
    'radial-gradient(58% 58% at 50% 50%, rgba(167, 139, 250, 0.28) 0%, rgba(236, 72, 153, 0.16) 46%, rgba(54, 155, 255, 0.12) 64%, transparent 80%)',
  'pullback-aura':
    'radial-gradient(64% 52% at 50% 54%, rgba(236, 72, 153, 0.22) 0%, rgba(167, 139, 250, 0.18) 46%, transparent 76%)',
  'horizon-reveal':
    'linear-gradient(180deg, transparent 15%, rgba(54, 155, 255, 0.22) 45%, rgba(167, 139, 250, 0.20) 58%, rgba(236, 72, 153, 0.16) 72%, transparent 90%)',
}

function readViewportMode() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return { isDesktop: false, reducedMotion: false }
  }
  return {
    isDesktop: window.matchMedia('(min-width: 768px)').matches,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  }
}

/**
 * Scroll-driven cinematic 3D camera rig wrapping each section's scene stage.
 * Drives distinct, bidirectional 3D transitions (zoom, yaw/pitch/roll, sideways sweeps,
 * directional blur, and luminous transition waves) across [0, 0.24] and [0.73, 1],
 * while settling completely flat and blur-free ('none') inside [0.24, 0.73].
 */
export function CinematicCameraStage({
  targetRef,
  preset = 'skills',
  impactKey = 0,
  className = '',
  children,
}) {
  const shouldReduceMotion = useReducedMotion()
  const [viewport, setViewport] = useState(readViewportMode)
  const stageLayerRef = useRef(null)
  const shakeLayerRef = useRef(null)
  const hasPlayedEntryShakeRef = useRef(false)

  const config = STAGE_PRESETS[preset] ?? STAGE_PRESETS.skills

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const mdQuery = window.matchMedia('(min-width: 768px)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setViewport(readViewportMode())

    mdQuery.addEventListener('change', sync)
    motionQuery.addEventListener('change', sync)
    return () => {
      mdQuery.removeEventListener('change', sync)
      motionQuery.removeEventListener('change', sync)
    }
  }, [])

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
    mass: 0.42,
  })

  const isDesktopCamera = viewport.isDesktop && !viewport.reducedMotion && !shouldReduceMotion
  const isMobileMotion = !viewport.isDesktop && !viewport.reducedMotion && !shouldReduceMotion

  // Desktop 3D scene transforms
  const scale = useTransform(
    smoothProgress,
    [0, 0.24, 0.73, 1],
    isDesktopCamera ? config.scales : config.mobileScales,
  )
  const x = useTransform(
    smoothProgress,
    [0, 0.24, 0.73, 1],
    isDesktopCamera ? config.xs : config.mobileXs,
  )
  const y = useTransform(
    smoothProgress,
    [0, 0.24, 0.73, 1],
    isDesktopCamera ? config.ys : config.mobileYs,
  )
  const rotateX = useTransform(
    smoothProgress,
    [0, 0.24, 0.73, 1],
    isDesktopCamera ? config.rotateXs : [0, 0, 0, 0],
  )
  const rotateY = useTransform(
    smoothProgress,
    [0, 0.24, 0.73, 1],
    isDesktopCamera ? config.rotateYs : [0, 0, 0, 0],
  )
  const rotateZ = useTransform(
    smoothProgress,
    [0, 0.24, 0.73, 1],
    isDesktopCamera ? config.rotateZs : config.mobileRotateZs,
  )
  const opacity = useTransform(
    smoothProgress,
    [0, 0.18, 0.76, 1],
    isDesktopCamera ? config.opacities : [0.35, 1, 1, 0.4],
  )

  // Luminous energy sweep opacity & travel during entry [0, 0.25] and exit [0.72, 1]
  const entrySweepOpacity = useTransform(smoothProgress, [0, 0.1, 0.25], [0, 0.85, 0])
  const entrySweepX = useTransform(smoothProgress, [0, 0.25], ['-18%', '18%'])
  const entrySweepScale = useTransform(smoothProgress, [0, 0.14, 0.25], [0.8, 1.15, 1.25])
  const exitSweepOpacity = useTransform(smoothProgress, [0.72, 0.86, 1], [0, 0.8, 0])
  const exitSweepX = useTransform(smoothProgress, [0.72, 1], ['-12%', '20%'])

  // Direct DOM blur control: crisp `filter: none` inside [0.235, 0.735] so glassmorphism
  // backdrop-filters never flatten while reading, and smooth motion blur during transitions.
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const el = stageLayerRef.current
    if (!el) return
    if (!isDesktopCamera) {
      if (el.style.filter) el.style.filter = ''
      return
    }

    let blurPx = 0
    if (latest < 0.235) {
      const t = Math.max(0, Math.min(1, 1 - latest / 0.235))
      blurPx = config.blurs[0] * t * t
    } else if (latest > 0.735) {
      const t = Math.max(0, Math.min(1, (latest - 0.735) / 0.265))
      blurPx = config.blurs[3] * t * t
    }

    el.style.filter = blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : 'none'
  })

  // Subtle one-shot controlled camera impact on major section entry
  useEffect(() => {
    if (!isDesktopCamera || !config.entryShake) return undefined
    const targetEl = targetRef?.current
    const shakeEl = shakeLayerRef.current
    if (!targetEl || !shakeEl || typeof IntersectionObserver === 'undefined') return undefined

    let controls = null
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry?.isIntersecting && !hasPlayedEntryShakeRef.current) {
          hasPlayedEntryShakeRef.current = true
          controls = animate(
            shakeEl,
            {
              x: [0, -3, 2.4, -1.4, 0.6, 0],
              y: [0, 2, -1.5, 0.8, 0],
            },
            { duration: 0.42, ease: 'easeOut' },
          )
          observer.disconnect()
        }
      },
      { threshold: 0.22 },
    )

    observer.observe(targetEl)
    return () => {
      observer.disconnect()
      controls?.stop?.()
    }
  }, [isDesktopCamera, config.entryShake, targetRef])

  // Imperative cinematic camera push + micro-shake when triggered (e.g. Envelope open / Submit)
  useEffect(() => {
    if (!impactKey || !isDesktopCamera) return undefined
    const shakeEl = shakeLayerRef.current
    if (!shakeEl) return undefined

    const controls = animate(
      shakeEl,
      {
        x: [0, -4, 3.2, -1.8, 0.9, 0],
        y: [0, 2.8, -2.2, 1, 0],
        scale: [1, 1.022, 0.996, 1],
      },
      { duration: 0.44, ease: [0.22, 1, 0.36, 1] },
    )
    return () => controls?.stop?.()
  }, [impactKey, isDesktopCamera])

  if (!isDesktopCamera && !isMobileMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <div className={`relative [perspective:1500px] ${className}`}>
      {/* Entry cinematic light sweep / energy wave */}
      {isDesktopCamera && config.entrySweep && SWEEP_STYLES[config.entrySweep] && (
        <motion.div
          aria-hidden="true"
          style={{
            opacity: entrySweepOpacity,
            x: entrySweepX,
            scale: entrySweepScale,
            background: SWEEP_STYLES[config.entrySweep],
          }}
          className="pointer-events-none absolute -inset-10 z-20 rounded-[3rem] blur-2xl will-change-transform"
        />
      )}

      {/* Exit cinematic light sweep / energy wave */}
      {isDesktopCamera && config.exitSweep && SWEEP_STYLES[config.exitSweep] && (
        <motion.div
          aria-hidden="true"
          style={{
            opacity: exitSweepOpacity,
            x: exitSweepX,
            background: SWEEP_STYLES[config.exitSweep],
          }}
          className="pointer-events-none absolute -inset-10 z-20 rounded-[3rem] blur-2xl will-change-transform"
        />
      )}

      <motion.div
        ref={stageLayerRef}
        style={{ scale, x, y, rotateX, rotateY, rotateZ, opacity }}
        className="origin-center will-change-transform"
      >
        <div ref={shakeLayerRef}>{children}</div>
      </motion.div>
    </div>
  )
}
