import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { identity } from '../data/site.js'
import { About } from '../sections/About.jsx'
import { Hero } from '../sections/Hero.jsx'

const HERO_PORTRAIT_SRC = '/images/WhatsApp%20Image%202026-11-29%20at%2020.28.07.jpeg'

const STICKY_PARTICLES = [
  { top: '16%', left: '12%', size: 'h-1.5 w-1.5', color: 'bg-[#369BFF]/45' },
  { top: '34%', left: '88%', size: 'h-1 w-1', color: 'bg-[#A78BFA]/45' },
  { top: '72%', left: '16%', size: 'h-1 w-1', color: 'bg-[#C51F50]/40' },
  { top: '82%', left: '82%', size: 'h-1.5 w-1.5', color: 'bg-[#369BFF]/35' },
]

function readDesktopCursorPortraitEligibility() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    window.matchMedia('(min-width: 768px)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Shared seamless Hero and About wrapper creating a continuous desktop
 * sticky portrait scroll-storytelling experience (scroll scale, parallax depth,
 * shifting blue-to-violet halo, and subtle cursor perspective) while stacking
 * normally on mobile.
 */
export function HeroAboutShowcase() {
  const shouldReduceMotion = useReducedMotion()
  const containerRef = useRef(null)
  const tiltRef = useRef(null)
  const [enablePointerDepth, setEnablePointerDepth] = useState(
    readDesktopCursorPortraitEligibility,
  )

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const widthQuery = window.matchMedia('(min-width: 768px)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const sync = () => {
      setEnablePointerDepth(pointerQuery.matches && widthQuery.matches && !motionQuery.matches)
    }

    pointerQuery.addEventListener('change', sync)
    widthQuery.addEventListener('change', sync)
    motionQuery.addEventListener('change', sync)

    return () => {
      pointerQuery.removeEventListener('change', sync)
      widthQuery.removeEventListener('change', sync)
      motionQuery.removeEventListener('change', sync)
    }
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const portraitScale = useTransform(scrollYProgress, [0, 0.34, 0.62, 1], [1, 0.86, 1.05, 0.94])
  const portraitY = useTransform(scrollYProgress, [0, 0.38, 1], [0, -16, -34])
  const portraitRotateY = useTransform(scrollYProgress, [0, 0.38, 0.72, 1], [0, -6, 2, -10])
  const violetHaloOpacity = useTransform(scrollYProgress, [0, 0.36, 0.7, 1], [0.22, 0.88, 0.76, 0.95])
  const transitionWaveScale = useTransform(scrollYProgress, [0.08, 0.36, 0.62], [0.68, 1.24, 0.96])
  const transitionWaveOpacity = useTransform(scrollYProgress, [0.06, 0.34, 0.56], [0, 0.72, 0.14])

  const handlePortraitMove = (event) => {
    if (!enablePointerDepth || event.pointerType !== 'mouse') return
    const el = tiltRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const relX = (event.clientX - rect.left) / rect.width - 0.5
    const relY = (event.clientY - rect.top) / rect.height - 0.5

    el.style.setProperty('--prx', `${(-relY * 5.5).toFixed(2)}deg`)
    el.style.setProperty('--pry', `${(relX * 5.5).toFixed(2)}deg`)
  }

  const resetPortraitMove = () => {
    const el = tiltRef.current
    if (!el) return
    el.style.setProperty('--prx', '0deg')
    el.style.setProperty('--pry', '0deg')
  }

  const photoTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.6, ease: 'easeOut' }

  return (
    <div ref={containerRef} className="relative w-full overflow-x-clip text-[#F5F7FF]">
      {/* Localized soft focal glows positioned clear of section edges so there is zero seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: [
            'radial-gradient(48% 34% at 18% 26%, rgba(54, 155, 255, 0.13) 0%, transparent 66%)',
            'radial-gradient(46% 36% at 82% 36%, rgba(197, 31, 80, 0.14) 0%, transparent 66%)',
            'radial-gradient(46% 30% at 28% 72%, rgba(167, 139, 250, 0.10) 0%, transparent 64%)',
          ].join(', '),
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-start px-6 sm:px-10 md:grid-cols-[45fr_55fr] md:grid-rows-[auto_auto] md:gap-x-8 lg:gap-x-12 lg:px-14">
        <Hero />

        {/* Right sticky column spanning Hero + About on desktop */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 1, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={photoTransition}
          className="order-1 pt-20 pb-2 md:order-none md:col-start-2 md:row-start-1 md:row-span-2 md:h-full md:pt-0 md:pb-0"
        >
          <div className="md:sticky md:top-16 md:flex md:h-[calc(100vh-4rem)] md:items-center md:justify-center">
            <motion.div
              onPointerMove={handlePortraitMove}
              onPointerLeave={resetPortraitMove}
              style={
                shouldReduceMotion
                  ? undefined
                  : { scale: portraitScale, y: portraitY, rotateY: portraitRotateY }
              }
              className="relative mx-auto aspect-[6/7] max-h-[45svh] w-full max-w-[350px] [perspective:1100px] sm:max-w-[400px] md:max-h-[calc(100vh-5rem)] md:max-w-none lg:h-[min(88vh,860px)] lg:max-h-none will-change-transform"
            >
              {/* Hero -> About dramatic depth shockwave ring */}
              {!shouldReduceMotion && (
                <motion.div
                  aria-hidden="true"
                  style={{ scale: transitionWaveScale, opacity: transitionWaveOpacity }}
                  className="pointer-events-none absolute -inset-8 -z-10 hidden rounded-full border border-[#369BFF]/35 bg-[radial-gradient(circle,rgba(54,155,255,0.20)_0%,rgba(167,139,250,0.14)_46%,transparent_72%)] blur-2xl md:block"
                />
              )}
              {/* Dynamic blue/crimson -> blue/violet scroll halo behind silhouette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 -z-10"
                style={{
                  backgroundImage:
                    'radial-gradient(46% 56% at 32% 48%, rgba(54, 155, 255, 0.18), transparent 72%), radial-gradient(48% 58% at 72% 48%, rgba(197, 31, 80, 0.22), transparent 74%)',
                }}
              />
              <motion.div
                aria-hidden="true"
                style={shouldReduceMotion ? undefined : { opacity: violetHaloOpacity }}
                className="pointer-events-none absolute -inset-6 -z-10"
              >
                <div
                  className="h-full w-full"
                  style={{
                    backgroundImage:
                      'radial-gradient(48% 56% at 52% 44%, rgba(167, 139, 250, 0.2), transparent 72%)',
                  }}
                />
              </motion.div>

              {/* Subtle diagonal atmospheric light streak & ambient particles */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/4 -left-8 hidden h-px w-[115%] -rotate-12 bg-[linear-gradient(90deg,transparent,rgba(54,155,255,0.28),rgba(167,139,250,0.22),transparent)] blur-[1px] md:block"
              />
              {STICKY_PARTICLES.map((p, idx) => (
                <span
                  key={idx}
                  aria-hidden="true"
                  style={{ top: p.top, left: p.left }}
                  className={`pointer-events-none hidden sm:block absolute rounded-full ${p.size} ${p.color}`}
                />
              ))}

              {/* Subtle pointer-reactive 3D portrait container */}
              <div
                ref={tiltRef}
                style={{
                  transform: enablePointerDepth
                    ? 'perspective(1100px) rotateX(var(--prx, 0deg)) rotateY(var(--pry, 0deg))'
                    : undefined,
                }}
                className="h-full w-full transition-transform duration-300 ease-out"
              >
                <img
                  src={HERO_PORTRAIT_SRC}
                  width={1161}
                  height={1355}
                  alt={`Portrait of ${identity.name}`}
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-[50%_15%] select-none"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 49% 50% at 50% 48%, #000 48%, rgba(0,0,0,0.72) 68%, rgba(0,0,0,0.22) 86%, transparent 100%)',
                    maskImage:
                      'radial-gradient(ellipse 49% 50% at 50% 48%, #000 48%, rgba(0,0,0,0.72) 68%, rgba(0,0,0,0.22) 86%, transparent 100%)',
                  }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>

        <About />
      </div>
    </div>
  )
}
