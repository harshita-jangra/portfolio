import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { CinematicCameraStage } from '../components/CinematicCameraStage.jsx'
import { ProfileCard } from '../components/ProfileCard.jsx'
import { ProfilesCursorParticles } from '../components/ProfilesCursorParticles.jsx'
import { identity, links } from '../data/site.js'

const PROFILES_PORTRAIT_SRC = '/images/WhatsApp%20Image%202026-11-29%20at%2021.55.30.jpeg'

/**
 * Generates an inclined closed elliptical SVG path in stage pixels (w x h)
 * following a curved 3D trajectory radiating past the outstretched hand across
 * varied depths and tilt angles without crossing the portrait's face.
 */
function buildHandOrbitPath({ cx, cy, rx, ry, tiltDeg }, w, h) {
  const rad = (tiltDeg * Math.PI) / 180
  const cos = Math.cos(rad)
  const sin = Math.sin(rad)
  const kappa = 0.5522847498

  const transformPoint = (lx, ly) => ({
    x: Number((cx * w + lx * w * cos - ly * h * sin).toFixed(1)),
    y: Number((cy * h + lx * w * sin + ly * h * cos).toFixed(1)),
  })

  // Start at +angle 0 (foreground / hand-side) -> top -> left -> bottom
  const p0 = transformPoint(rx, 0)
  const c01 = transformPoint(rx, ry * kappa)
  const c10 = transformPoint(rx * kappa, ry)
  const p1 = transformPoint(0, ry)
  const c12 = transformPoint(-rx * kappa, ry)
  const c21 = transformPoint(-rx, ry * kappa)
  const p2 = transformPoint(-rx, 0)
  const c23 = transformPoint(-rx, -ry * kappa)
  const c32 = transformPoint(-rx * kappa, -ry)
  const p3 = transformPoint(0, -ry)
  const c30 = transformPoint(rx * kappa, -ry)
  const c03 = transformPoint(rx, -ry * kappa)

  return [
    `M ${p0.x} ${p0.y}`,
    `C ${c01.x} ${c01.y}, ${c10.x} ${c10.y}, ${p1.x} ${p1.y}`,
    `C ${c12.x} ${c12.y}, ${c21.x} ${c21.y}, ${p2.x} ${p2.y}`,
    `C ${c23.x} ${c23.y}, ${c32.x} ${c32.y}, ${p3.x} ${p3.y}`,
    `C ${c30.x} ${c30.y}, ${c03.x} ${c03.y}, ${p0.x} ${p0.y}`,
    'Z',
  ].join(' ')
}

/**
 * 8 orbital cards: the 4 original coding profiles plus 4 visual duplicates
 * on distinct curved paths, speeds, 3D depths, directions, and tilt angles.
 */
const ORBIT_CONFIGS = [
  {
    instanceKey: 'leetcode-primary',
    key: 'leetcode',
    name: 'LeetCode',
    orbit: { cx: 0.21, cy: 0.53, rx: 0.095, ry: 0.23, tiltDeg: -16 },
    durationDesktop: 17,
    durationTablet: 21,
    delaySec: -2,
    direction: 'normal',
    depthClass: 'profile-orbit-near',
    staticOffset: '92%',
    trailColor: 'rgba(54, 155, 255, 0.34)',
    mobileFloatClass: 'profile-mobile-float-0',
  },
  {
    instanceKey: 'codeforces-primary',
    key: 'codeforces',
    name: 'Codeforces',
    orbit: { cx: 0.5, cy: 0.82, rx: 0.35, ry: 0.08, tiltDeg: -4 },
    durationDesktop: 25,
    durationTablet: 29,
    delaySec: -6,
    direction: 'normal',
    depthClass: 'profile-orbit-near',
    staticOffset: '34%',
    trailColor: 'rgba(167, 139, 250, 0.32)',
    mobileFloatClass: 'profile-mobile-float-1',
  },
  {
    instanceKey: 'codechef-primary',
    key: 'codechef',
    name: 'CodeChef',
    orbit: { cx: 0.27, cy: 0.78, rx: 0.15, ry: 0.11, tiltDeg: 14 },
    durationDesktop: 20,
    durationTablet: 24,
    delaySec: -10,
    direction: 'normal',
    depthClass: 'profile-orbit-mid',
    staticOffset: '54%',
    trailColor: 'rgba(54, 155, 255, 0.28)',
    mobileFloatClass: 'profile-mobile-float-2',
  },
  {
    instanceKey: 'hackerrank-primary',
    key: 'hackerrank',
    name: 'HackerRank',
    orbit: { cx: 0.79, cy: 0.54, rx: 0.095, ry: 0.24, tiltDeg: 16 },
    durationDesktop: 22,
    durationTablet: 26,
    delaySec: -15,
    direction: 'normal',
    depthClass: 'profile-orbit-mid',
    staticOffset: '76%',
    trailColor: 'rgba(236, 72, 153, 0.30)',
    mobileFloatClass: 'profile-mobile-float-3',
  },
  {
    instanceKey: 'leetcode-echo',
    key: 'leetcode',
    name: 'LeetCode',
    orbit: { cx: 0.21, cy: 0.33, rx: 0.085, ry: 0.21, tiltDeg: -22 },
    durationDesktop: 23,
    durationTablet: 27,
    delaySec: -12,
    direction: 'reverse',
    depthClass: 'profile-orbit-deep',
    staticOffset: '68%',
    trailColor: 'rgba(54, 155, 255, 0.26)',
    mobileFloatClass: 'profile-mobile-float-1',
  },
  {
    instanceKey: 'codeforces-echo',
    key: 'codeforces',
    name: 'Codeforces',
    orbit: { cx: 0.5, cy: 0.73, rx: 0.36, ry: 0.1, tiltDeg: 4 },
    durationDesktop: 29,
    durationTablet: 33,
    delaySec: -19,
    direction: 'reverse',
    depthClass: 'profile-orbit-deep',
    staticOffset: '82%',
    trailColor: 'rgba(167, 139, 250, 0.26)',
    mobileFloatClass: 'profile-mobile-float-2',
  },
  {
    instanceKey: 'codechef-echo',
    key: 'codechef',
    name: 'CodeChef',
    orbit: { cx: 0.79, cy: 0.33, rx: 0.085, ry: 0.21, tiltDeg: 22 },
    durationDesktop: 24,
    durationTablet: 28,
    delaySec: -7,
    direction: 'reverse',
    depthClass: 'profile-orbit-deep',
    staticOffset: '18%',
    trailColor: 'rgba(54, 155, 255, 0.24)',
    mobileFloatClass: 'profile-mobile-float-3',
  },
  {
    instanceKey: 'hackerrank-echo',
    key: 'hackerrank',
    name: 'HackerRank',
    orbit: { cx: 0.73, cy: 0.78, rx: 0.15, ry: 0.11, tiltDeg: -14 },
    durationDesktop: 26,
    durationTablet: 30,
    delaySec: -18,
    direction: 'normal',
    depthClass: 'profile-orbit-near',
    staticOffset: '42%',
    trailColor: 'rgba(236, 72, 153, 0.28)',
    mobileFloatClass: 'profile-mobile-float-0',
  },
]

const AMBIENT_PARTICLES = [
  { top: '14%', left: '12%', size: 'h-1 w-1', opacity: 'opacity-45', color: 'bg-[#369BFF]' },
  { top: '26%', left: '84%', size: 'h-1.5 w-1.5', opacity: 'opacity-35', color: 'bg-[#A78BFA]' },
  { top: '54%', left: '8%', size: 'h-1 w-1', opacity: 'opacity-35', color: 'bg-[#EC4899]' },
  { top: '68%', left: '38%', size: 'h-1.5 w-1.5', opacity: 'opacity-40', color: 'bg-[#369BFF]' },
  { top: '76%', left: '90%', size: 'h-1.5 w-1.5', opacity: 'opacity-35', color: 'bg-[#A78BFA]' },
  { top: '88%', left: '52%', size: 'h-1 w-1', opacity: 'opacity-30', color: 'bg-[#369BFF]' },
]

const TRANSITION_PARTICLE_STREAMS = [
  { top: '16%', width: 'w-24', gradient: 'from-transparent via-[#369BFF] to-[#A78BFA]', offset: 0 },
  { top: '28%', width: 'w-32', gradient: 'from-transparent via-[#A78BFA] to-[#EC4899]', offset: 1 },
  { top: '42%', width: 'w-20', gradient: 'from-transparent via-[#369BFF] to-white/80', offset: 2 },
  { top: '58%', width: 'w-36', gradient: 'from-transparent via-[#EC4899] to-[#369BFF]', offset: 3 },
  { top: '72%', width: 'w-28', gradient: 'from-transparent via-[#A78BFA] to-[#369BFF]', offset: 4 },
  { top: '84%', width: 'w-24', gradient: 'from-transparent via-[#369BFF] to-[#EC4899]', offset: 5 },
]

function readEnvironmentFlags() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return { enableTilt: false, isTablet: false, enableOrbit: false, isDesktop: false }
  }
  const matchesWidthMd = window.matchMedia('(min-width: 768px)').matches
  const matchesWidthLg = window.matchMedia('(min-width: 1024px)').matches
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return {
    enableTilt: matchesWidthMd && finePointer && !reducedMotion,
    isTablet: matchesWidthMd && !matchesWidthLg,
    enableOrbit: matchesWidthMd,
    isDesktop: matchesWidthMd,
  }
}

/**
 * Futuristic 3D hand-following orbital Coding Profiles section where 4 liquid-glass
 * cards sweep smoothly past the outstretched hand across tilted elliptical paths.
 */
export function Profiles() {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const [stageSize, setStageSize] = useState({ width: 1152, height: 640 })
  const [envFlags, setEnvFlags] = useState(readEnvironmentFlags)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
    mass: 0.42,
  })

  // Open Source -> Profiles spiral emergence & Profiles -> Contact outward orbital dispersion
  const orbitClusterScale = useTransform(
    smoothProgress,
    [0, 0.24, 0.73, 1],
    envFlags.isDesktop ? [0.54, 1, 1, 1.44] : [0.92, 1, 1, 1.08],
  )
  const orbitClusterRotateZ = useTransform(
    smoothProgress,
    [0, 0.24, 0.73, 1],
    envFlags.isDesktop ? [-26, 0, 0, 14] : [0, 0, 0, 0],
  )
  const orbitClusterOpacity = useTransform(
    smoothProgress,
    [0, 0.22, 0.74, 1],
    [0.14, 1, 1, 0.14],
  )
  const streamTravelX = useTransform(smoothProgress, [0, 0.26], ['-30vw', '115vw'])
  const streamOpacity = useTransform(smoothProgress, [0, 0.1, 0.26], [0, 0.9, 0])

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const mdQuery = window.matchMedia('(min-width: 768px)')
    const lgQuery = window.matchMedia('(min-width: 1024px)')
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncFlags = () => setEnvFlags(readEnvironmentFlags())

    mdQuery.addEventListener('change', syncFlags)
    lgQuery.addEventListener('change', syncFlags)
    pointerQuery.addEventListener('change', syncFlags)
    motionQuery.addEventListener('change', syncFlags)

    return () => {
      mdQuery.removeEventListener('change', syncFlags)
      lgQuery.removeEventListener('change', syncFlags)
      pointerQuery.removeEventListener('change', syncFlags)
      motionQuery.removeEventListener('change', syncFlags)
    }
  }, [])

  useEffect(() => {
    const el = stageRef.current
    if (!el || typeof ResizeObserver === 'undefined') return undefined

    const updateSize = () => {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: Math.round(rect.width), height: Math.round(rect.height) })
      }
    }

    updateSize()
    const observer = new ResizeObserver(updateSize)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const activeProfiles = useMemo(
    () =>
      ORBIT_CONFIGS.map((cfg) => ({
        ...cfg,
        url: links[cfg.key],
        pathD: buildHandOrbitPath(cfg.orbit, stageSize.width, stageSize.height),
      })).filter((item) => Boolean(item.url)),
    [stageSize.width, stageSize.height],
  )

  const handleStagePointerMove = (event) => {
    if (!envFlags.enableTilt || event.pointerType !== 'mouse') return
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const relX = (event.clientX - rect.left) / rect.width - 0.5
    const relY = (event.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty('--px', `${(relX * 18).toFixed(1)}px`)
    el.style.setProperty('--py', `${(relY * 14).toFixed(1)}px`)
  }

  const resetStagePointer = () => {
    const el = stageRef.current
    if (!el) return
    el.style.setProperty('--px', '0px')
    el.style.setProperty('--py', '0px')
  }

  if (activeProfiles.length === 0) {
    return null
  }

  return (
    <section
      id="profiles"
      ref={sectionRef}
      className="relative overflow-x-clip scroll-mt-20 py-20 text-[#F5F7FF] sm:py-24 lg:py-28"
    >
      {/* Open Source -> Coding Profiles glowing particle travel streaks */}
      {!shouldReduceMotion && envFlags.isDesktop && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[26] overflow-hidden"
        >
          {TRANSITION_PARTICLE_STREAMS.map((streak) => (
            <motion.span
              key={streak.offset}
              style={{
                top: streak.top,
                x: streamTravelX,
                opacity: streamOpacity,
                marginLeft: `${streak.offset * -90}px`,
              }}
              className={`absolute left-0 h-[2px] ${streak.width} -rotate-12 rounded-full bg-gradient-to-r ${streak.gradient} shadow-[0_0_16px_rgba(54,155,255,0.85)] will-change-transform`}
            />
          ))}
        </div>
      )}

      {/* Section-scoped interactive cursor particle & light-trail layer (desktop) / ambient motes (mobile) */}
      <ProfilesCursorParticles containerRef={sectionRef} />

      {/* Localized cosmic halos bleeding seamlessly into GlobalAtmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: [
              'radial-gradient(48% 44% at 24% 46%, rgba(54, 155, 255, 0.12) 0%, transparent 66%)',
              'radial-gradient(44% 46% at 78% 58%, rgba(167, 139, 250, 0.12) 0%, rgba(236, 72, 153, 0.07) 44%, transparent 68%)',
            ].join(', '),
          }}
        />
        <div className="skills-orb-a absolute -top-24 left-8 hidden h-80 w-80 rounded-full bg-[#369BFF]/14 blur-3xl md:block" />
        <div className="skills-orb-b absolute right-6 bottom-6 hidden h-96 w-96 rounded-full bg-[#A78BFA]/15 blur-3xl md:block" />

        {AMBIENT_PARTICLES.map((particle, idx) => (
          <span
            key={idx}
            style={{ top: particle.top, left: particle.left }}
            className={`hidden sm:block absolute rounded-full ${particle.size} ${particle.opacity} ${particle.color}`}
          />
        ))}
      </div>

      <CinematicCameraStage targetRef={sectionRef} preset="profiles">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Section Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: 'easeOut' }}
          className="mx-auto mb-8 max-w-2xl text-center sm:mb-10"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#369BFF]">05</p>
          <h2 className="mt-2 font-heading text-[clamp(1.85rem,4.4vw,2.65rem)] font-bold tracking-tight uppercase text-[#F5F7FF] [text-shadow:0_0_24px_rgba(54,155,255,0.28)]">
            Coding Profiles
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-0.5 w-28 rounded-full bg-[linear-gradient(90deg,#369BFF_0%,#A78BFA_52%,#EC4899_100%)] shadow-[0_0_16px_rgba(167,139,250,0.45)]"
          />
          <p className="mt-4 text-sm leading-relaxed text-[#F5F7FF]/75 sm:text-base">
            Find me across the platforms where I learn, compete, and solve problems.
          </p>
        </motion.div>

        {/* Hand-Following 3D Orbital Stage (tablet/desktop) + Compact Stack (mobile) */}
        <motion.div
          ref={stageRef}
          onPointerMove={handleStagePointerMove}
          onPointerLeave={resetStagePointer}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-6xl md:h-[560px] lg:h-[640px]"
        >
          {/* Decorative futuristic floating HUD shards & telemetry fragments (non-clickable, no fake profiles) */}
          <div
            aria-hidden="true"
            style={{
              transform: envFlags.enableTilt
                ? 'translate3d(var(--px, 0px), var(--py, 0px), 0)'
                : undefined,
            }}
            className="pointer-events-none absolute inset-0 z-[17] hidden transition-transform duration-300 ease-out md:block"
          >
            <div className="hud-fragment-float glass-chip-3d absolute top-14 left-[14%] flex items-center gap-2 rounded-xl px-3 py-1.5 opacity-65">
              <span className="h-1.5 w-1.5 rounded-full bg-[#369BFF] shadow-[0_0_8px_#369BFF]" />
              <span className="h-1 w-9 rounded-full bg-[#F5F7FF]/25" />
            </div>

            <div className="hud-fragment-float glass-chip-3d absolute top-20 right-[16%] flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 opacity-60 [animation-delay:1.2s]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]" />
              <span className="h-1 w-6 rounded-full bg-[#369BFF]/35" />
              <span className="h-1 w-3 rounded-full bg-[#EC4899]/40" />
            </div>

            <div className="hud-fragment-float glass-chip-3d absolute bottom-24 left-[8%] flex h-10 w-10 items-center justify-center rounded-xl opacity-55 [animation-delay:0.6s]">
              <span className="h-2.5 w-2.5 rounded-sm border border-[#369BFF]/60" />
            </div>

            <div className="hud-fragment-float glass-chip-3d absolute right-[10%] bottom-16 flex items-center gap-1.5 rounded-full px-3 py-1.5 opacity-60 [animation-delay:1.9s]">
              <span className="h-1 w-4 rounded-full bg-[#A78BFA]/45" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#EC4899]" />
            </div>
          </div>
          {/* Central Prominent Portrait Layer */}
          <div className="pointer-events-none relative mx-auto aspect-[3/2] w-full max-w-[460px] md:absolute md:inset-x-0 md:top-1/2 md:z-[15] md:aspect-auto md:h-[92%] md:max-w-[780px] md:-translate-y-1/2 lg:max-w-[920px]">
            {/* Soft blue & violet aura behind subject and outstretched hand */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10"
              style={{
                backgroundImage:
                  'radial-gradient(48% 58% at 38% 50%, rgba(54, 155, 255, 0.22), transparent 72%), radial-gradient(48% 58% at 64% 48%, rgba(167, 139, 250, 0.24), rgba(236, 72, 153, 0.12) 55%, transparent 76%)',
                filter: 'blur(30px)',
              }}
            />

            {/* Soft depth-of-field echo */}
            <img
              src={PROFILES_PORTRAIT_SRC}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full scale-[1.03] object-cover object-[50%_20%] opacity-35 blur-md select-none"
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 48% 48% at 50% 48%, #000 35%, transparent 95%)',
                maskImage:
                  'radial-gradient(ellipse 48% 48% at 50% 48%, #000 35%, transparent 95%)',
              }}
            />

            {/* Main portrait keeping face & outstretched hand clearly prominent */}
            <img
              src={PROFILES_PORTRAIT_SRC}
              width={1536}
              height={1024}
              alt={`${identity.name} reaching forward toward orbiting coding profile cards`}
              loading="lazy"
              className="h-full w-full object-cover object-[50%_20%] brightness-[0.92] contrast-[1.04] select-none"
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 49% 49% at 50% 48%, #000 50%, rgba(0,0,0,0.72) 70%, rgba(0,0,0,0.22) 88%, transparent 100%)',
                maskImage:
                  'radial-gradient(ellipse 49% 49% at 50% 48%, #000 50%, rgba(0,0,0,0.72) 70%, rgba(0,0,0,0.22) 88%, transparent 100%)',
              }}
            />

            {/* Gentle atmospheric vignette without darkening outer square edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_48%_at_50%_48%,rgba(7,11,24,0.1)_0%,rgba(7,11,24,0.08)_55%,transparent_86%)]"
            />
          </div>

          {/* Glowing Hand-Aligned Elliptical Orbit Trails SVG (Tablet/Desktop) */}
          <svg
            viewBox={`0 0 ${stageSize.width} ${stageSize.height}`}
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[18] hidden h-full w-full md:block"
          >
            <defs>
              <linearGradient id="orbit-trail-blue" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(54, 155, 255, 0.08)" />
                <stop offset="45%" stopColor="rgba(54, 155, 255, 0.55)" />
                <stop offset="75%" stopColor="rgba(167, 139, 250, 0.45)" />
                <stop offset="100%" stopColor="rgba(236, 72, 153, 0.14)" />
              </linearGradient>
              <linearGradient id="orbit-trail-violet" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(167, 139, 250, 0.1)" />
                <stop offset="50%" stopColor="rgba(167, 139, 250, 0.5)" />
                <stop offset="100%" stopColor="rgba(54, 155, 255, 0.16)" />
              </linearGradient>
            </defs>

            {/* Subtle luminous focal ring & hand-guiding curved trajectory streamlines from outstretched fingertips */}
            <circle
              cx={stageSize.width * 0.405}
              cy={stageSize.height * 0.56}
              r={26}
              stroke="rgba(54, 155, 255, 0.28)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <path
              d={`M ${(stageSize.width * 0.405).toFixed(1)} ${(stageSize.height * 0.56).toFixed(1)} Q ${(stageSize.width * 0.28).toFixed(1)} ${(stageSize.height * 0.44).toFixed(1)} ${(stageSize.width * 0.20).toFixed(1)} ${(stageSize.height * 0.30).toFixed(1)}`}
              stroke="url(#orbit-trail-blue)"
              strokeWidth="1.25"
              strokeDasharray="6 10"
              opacity="0.48"
              className="orbit-trail-flow"
            />
            <path
              d={`M ${(stageSize.width * 0.405).toFixed(1)} ${(stageSize.height * 0.58).toFixed(1)} Q ${(stageSize.width * 0.36).toFixed(1)} ${(stageSize.height * 0.78).toFixed(1)} ${(stageSize.width * 0.68).toFixed(1)} ${(stageSize.height * 0.80).toFixed(1)}`}
              stroke="url(#orbit-trail-violet)"
              strokeWidth="1.25"
              strokeDasharray="6 12"
              opacity="0.45"
              className="orbit-trail-flow"
            />

            {activeProfiles.map((platform, idx) => (
              <g key={platform.instanceKey}>
                <path
                  d={platform.pathD}
                  stroke={idx % 2 === 0 ? 'url(#orbit-trail-blue)' : 'url(#orbit-trail-violet)'}
                  strokeWidth="1.15"
                  opacity={idx < 4 ? '0.52' : '0.36'}
                />
                <path
                  d={platform.pathD}
                  stroke={idx % 2 === 0 ? '#369BFF' : '#A78BFA'}
                  strokeWidth="1.35"
                  strokeDasharray="10 34"
                  opacity={idx < 4 ? '0.5' : '0.35'}
                  className="orbit-trail-flow"
                />
              </g>
            ))}
          </svg>

          {/* Eight 3D Glass Profile Cards: spiral into orbits on entry, disperse outward on Contact exit */}
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : {
                    scale: orbitClusterScale,
                    rotateZ: orbitClusterRotateZ,
                    opacity: orbitClusterOpacity,
                  }
            }
            className="relative z-20 mt-6 origin-center md:mt-0 md:h-full md:w-full will-change-transform"
          >
          <ul
            aria-label="Coding platform profiles"
            className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:relative md:block md:h-full md:w-full"
          >
            {activeProfiles.map((platform) => {
              const duration = envFlags.isTablet
                ? platform.durationTablet
                : platform.durationDesktop

              const orbitStyle = !envFlags.enableOrbit
                ? undefined
                : shouldReduceMotion
                  ? {
                      offsetPath: `path("${platform.pathD}")`,
                      offsetDistance: platform.staticOffset,
                    }
                  : {
                      offsetPath: `path("${platform.pathD}")`,
                      animationDuration: `${duration}s`,
                      animationDelay: `${platform.delaySec}s`,
                      animationDirection: platform.direction,
                    }

              return (
                <ProfileCard
                  key={platform.instanceKey}
                  platformName={platform.name}
                  url={platform.url}
                  orbitStyle={orbitStyle}
                  orbitDepthClass={platform.depthClass}
                  mobileFloatClass={platform.mobileFloatClass}
                  enableTilt={envFlags.enableTilt}
                  className="md:w-[196px] lg:w-[218px]"
                />
              )
            })}
          </ul>
          </motion.div>
        </motion.div>
      </div>
      </CinematicCameraStage>
    </section>
  )
}
