import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const COSMIC_DUST = [
  { top: '8%', left: '14%', size: 'h-1 w-1', opacity: 'opacity-40', color: 'bg-[#369BFF]' },
  { top: '18%', left: '84%', size: 'h-1.5 w-1.5', opacity: 'opacity-30', color: 'bg-[#A78BFA]' },
  { top: '31%', left: '22%', size: 'h-1 w-1', opacity: 'opacity-25', color: 'bg-[#22D3EE]' },
  { top: '44%', left: '90%', size: 'h-1 w-1', opacity: 'opacity-35', color: 'bg-[#C51F50]' },
  { top: '58%', left: '10%', size: 'h-1.5 w-1.5', opacity: 'opacity-30', color: 'bg-[#369BFF]' },
  { top: '71%', left: '78%', size: 'h-1 w-1', opacity: 'opacity-30', color: 'bg-[#A78BFA]' },
  { top: '85%', left: '28%', size: 'h-1 w-1', opacity: 'opacity-25', color: 'bg-[#EC4899]' },
  { top: '92%', left: '66%', size: 'h-1.5 w-1.5', opacity: 'opacity-30', color: 'bg-[#22D3EE]' },
]

function readParallaxEligibility() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return (
    window.matchMedia('(min-width: 768px)').matches &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Single continuous deep-navy cosmic canvas spanning the entire viewport behind all sections.
 * Combines scroll-driven ambient glow transitions with subtle cursor-reactive camera parallax.
 */
export function GlobalAtmosphere() {
  const shouldReduceMotion = useReducedMotion()
  const [enableCameraParallax, setEnableCameraParallax] = useState(readParallaxEligibility)
  const parallaxLayerRef = useRef(null)
  const { scrollYProgress } = useScroll()

  const blueDriftY = useTransform(scrollYProgress, [0, 1], ['0%', '34%'])
  const blueDriftX = useTransform(scrollYProgress, [0, 0.3, 0.65, 1], ['0%', '10%', '-8%', '4%'])
  const violetDriftY = useTransform(scrollYProgress, [0, 1], ['-12%', '26%'])
  const violetDriftX = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], ['-6%', '8%', '-5%', '6%'])
  const magentaDriftY = useTransform(scrollYProgress, [0, 1], ['12%', '-28%'])
  const dustParallaxY = useTransform(scrollYProgress, [0, 1], [0, -140])
  const sceneHueIntensity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.38, 0.56, 0.76, 1],
    [0.14, 0.26, 0.2, 0.28, 0.24, 0.3],
  )
  const crimsonWaveOpacity = useTransform(
    scrollYProgress,
    [0, 0.22, 0.42, 0.62, 0.82, 1],
    [0.14, 0.08, 0.28, 0.16, 0.24, 0.32],
  )

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }
    const mdQuery = window.matchMedia('(min-width: 768px)')
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const sync = () => {
      setEnableCameraParallax(mdQuery.matches && hoverQuery.matches && !motionQuery.matches)
    }

    mdQuery.addEventListener('change', sync)
    hoverQuery.addEventListener('change', sync)
    motionQuery.addEventListener('change', sync)
    return () => {
      mdQuery.removeEventListener('change', sync)
      hoverQuery.removeEventListener('change', sync)
      motionQuery.removeEventListener('change', sync)
    }
  }, [])

  useEffect(() => {
    if (!enableCameraParallax) return undefined

    let rafId = null
    let targetX = 0
    let targetY = 0
    let curX = 0
    let curY = 0

    const tick = () => {
      curX += (targetX - curX) * 0.08
      curY += (targetY - curY) * 0.08

      const el = parallaxLayerRef.current
      if (el) {
        el.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`
      }

      if (Math.abs(targetX - curX) + Math.abs(targetY - curY) > 0.15) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        rafId = null
      }
    }

    const handleMove = (event) => {
      if (event.pointerType !== 'mouse') return
      const nx = event.clientX / Math.max(window.innerWidth, 1) - 0.5
      const ny = event.clientY / Math.max(window.innerHeight, 1) - 0.5
      targetX = -nx * 26
      targetY = -ny * 18
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', handleMove)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [enableCameraParallax])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050814]"
    >
      <div className="cosmic-micro-grid absolute inset-0 opacity-50" />

      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(120% 90% at 50% 0%, rgba(16, 26, 50, 0.65) 0%, rgba(5, 8, 20, 0.92) 70%)',
        }}
      />

      {/* Pointer-responsive camera depth wrapper */}
      <div ref={parallaxLayerRef} className="absolute -inset-6 will-change-transform">
        <motion.div
          style={shouldReduceMotion ? undefined : { y: blueDriftY, x: blueDriftX }}
          className="absolute -top-32 -left-32 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(54,155,255,0.16)_0%,rgba(34,211,238,0.06)_45%,transparent_72%)] blur-3xl will-change-transform"
        />

        <motion.div
          style={
            shouldReduceMotion ? undefined : { y: violetDriftY, x: violetDriftX, opacity: sceneHueIntensity }
          }
          className="absolute top-1/3 left-1/2 h-[720px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.42)_0%,rgba(54,155,255,0.18)_48%,transparent_74%)] blur-3xl will-change-transform"
        />

        <motion.div
          style={
            shouldReduceMotion ? undefined : { y: magentaDriftY, opacity: crimsonWaveOpacity }
          }
          className="absolute -right-28 bottom-0 h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle,rgba(197,31,80,0.45)_0%,rgba(236,72,153,0.18)_46%,transparent_74%)] blur-3xl will-change-transform"
        />

        <motion.div
          style={shouldReduceMotion ? undefined : { y: dustParallaxY }}
          className="absolute inset-0 will-change-transform"
        >
          {COSMIC_DUST.map((dot, idx) => (
            <span
              key={idx}
              style={{ top: dot.top, left: dot.left }}
              className={`absolute hidden rounded-full sm:block ${dot.size} ${dot.opacity} ${dot.color}`}
            />
          ))}
        </motion.div>
      </div>
    </div>
  )
}
