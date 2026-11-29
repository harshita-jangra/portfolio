import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { FolderClosed } from 'lucide-react'
import { CinematicCameraStage } from '../components/CinematicCameraStage.jsx'
import { GlassEnvelope } from '../components/GlassEnvelope.jsx'
import { ProjectCard } from '../components/ProjectCard.jsx'
import { ProjectModal } from '../components/ProjectModal.jsx'
import { projects } from '../data/projects.js'

const ATMOSPHERIC_PARTICLES = [
  { top: '14%', left: '12%', size: 'h-1 w-1', opacity: 'opacity-35', color: 'bg-[#369BFF]' },
  { top: '28%', left: '84%', size: 'h-1.5 w-1.5', opacity: 'opacity-30', color: 'bg-[#C51F50]' },
  { top: '52%', left: '7%', size: 'h-1 w-1', opacity: 'opacity-25', color: 'bg-[#A78BFA]' },
  { top: '68%', left: '91%', size: 'h-1 w-1', opacity: 'opacity-35', color: 'bg-[#369BFF]' },
  { top: '86%', left: '24%', size: 'h-1.5 w-1.5', opacity: 'opacity-25', color: 'bg-[#C51F50]' },
]

function readTiltEligibility() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    window.matchMedia('(min-width: 768px)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function readDesktopViewport() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(min-width: 768px)').matches
}

/**
 * Interactive 3D Glass Envelope Projects section.
 * Enters as one coordinated 3D circular/rotational cinematic composition on scroll
 * and settles into a stable stage; clicking the envelope launches all 5 project cards
 * along 3D arcs into a readable grid with modal inspection.
 */
export function Projects() {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const [isDesktopViewport, setIsDesktopViewport] = useState(readDesktopViewport)
  const [phase, setPhase] = useState('closed') // 'closed' | 'activating' | 'open' | 'closing'
  const [cameraImpactKey, setCameraImpactKey] = useState(0)
  const [showLightTrails, setShowLightTrails] = useState(false)
  const [enableTilt, setEnableTilt] = useState(readTiltEligibility)
  const [launchDeltas, setLaunchDeltas] = useState([])
  const [deltasReady, setDeltasReady] = useState(false)
  const [inspected, setInspected] = useState(null) // { project, index } | null

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
    mass: 0.42,
  })

  const ringRotateZ = useTransform(smoothProgress, [0, 0.24, 0.73, 1], [-150, 0, 0, 110])
  const ringScale = useTransform(smoothProgress, [0, 0.16, 0.24, 0.73, 1], [0.65, 1.08, 1, 1, 0.54])
  const ringOpacity = useTransform(smoothProgress, [0, 0.14, 0.26, 0.72, 1], [0, 0.85, 0.18, 0.18, 0])
  const edgeFlareX = useTransform(smoothProgress, [0, 0.25], ['-45%', '85%'])
  const edgeFlareOpacity = useTransform(smoothProgress, [0, 0.12, 0.25], [0, 0.65, 0])

  const envelopeRef = useRef(null)
  const gridRef = useRef(null)
  const cardRefs = useRef([])
  const originPointRef = useRef(null)
  const timersRef = useRef([])

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id)
    }
    timersRef.current = []
  }, [])

  useEffect(() => {
    return () => clearTimers()
  }, [clearTimers])

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const widthQuery = window.matchMedia('(min-width: 768px)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncTilt = () => {
      setIsDesktopViewport(widthQuery.matches)
      setEnableTilt(pointerQuery.matches && widthQuery.matches && !motionQuery.matches)
    }

    pointerQuery.addEventListener('change', syncTilt)
    widthQuery.addEventListener('change', syncTilt)
    motionQuery.addEventListener('change', syncTilt)

    return () => {
      pointerQuery.removeEventListener('change', syncTilt)
      widthQuery.removeEventListener('change', syncTilt)
      motionQuery.removeEventListener('change', syncTilt)
    }
  }, [])

  // Compute exact (dx, dy) from each card slot back to the envelope's center
  // before the first paint when opening so every card flies out of the envelope.
  useLayoutEffect(() => {
    if (phase !== 'open' || deltasReady || shouldReduceMotion) {
      return
    }
    const origin = originPointRef.current
    if (!origin) {
      setDeltasReady(true)
      return
    }

    const deltas = projects.map((_, idx) => {
      const cardEl = cardRefs.current[idx]
      if (!cardEl) return { x: 0, y: -120 }
      const rect = cardEl.getBoundingClientRect()
      const cardCx = rect.left + rect.width / 2
      const cardCy = rect.top + rect.height / 2
      return {
        x: Math.round(origin.cx - cardCx),
        y: Math.round(origin.cy - cardCy),
      }
    })
    setLaunchDeltas(deltas)
    setDeltasReady(true)
  }, [phase, deltasReady, shouldReduceMotion])

  const handleOpenEnvelope = () => {
    if (phase !== 'closed') return

    // Record exact envelope viewport center right before Phase 1 activation
    if (envelopeRef.current) {
      const envRect = envelopeRef.current.getBoundingClientRect()
      originPointRef.current = {
        cx: envRect.left + envRect.width / 2,
        cy: envRect.top + envRect.height / 2,
      }
    }

    if (shouldReduceMotion) {
      setLaunchDeltas([])
      setDeltasReady(true)
      setPhase('open')
      return
    }

    clearTimers()
    setDeltasReady(false)
    setPhase('activating')

    const openTimer = window.setTimeout(() => {
      setShowLightTrails(true)
      setCameraImpactKey((prev) => prev + 1)
      setPhase('open')

      const trailOffTimer = window.setTimeout(() => {
        setShowLightTrails(false)
      }, 650)
      timersRef.current.push(trailOffTimer)
    }, 340)

    timersRef.current.push(openTimer)
  }

  const handleCloseEnvelope = () => {
    if (phase !== 'open') return
    setInspected(null)

    if (shouldReduceMotion) {
      setLaunchDeltas([])
      setDeltasReady(false)
      setPhase('closed')
      return
    }

    clearTimers()

    // Aim return trajectory toward the upper center of the project grid where the envelope sits
    if (gridRef.current) {
      const gridRect = gridRef.current.getBoundingClientRect()
      const targetCx = gridRect.left + gridRect.width / 2
      const targetCy = gridRect.top + 150
      const closingDeltas = projects.map((_, idx) => {
        const cardEl = cardRefs.current[idx]
        if (!cardEl) return { x: 0, y: -100 }
        const rect = cardEl.getBoundingClientRect()
        return {
          x: Math.round(targetCx - (rect.left + rect.width / 2)),
          y: Math.round(targetCy - (rect.top + rect.height / 2)),
        }
      })
      setLaunchDeltas(closingDeltas)
    }

    setPhase('closing')

    const finishTimer = window.setTimeout(() => {
      setLaunchDeltas([])
      setDeltasReady(false)
      setShowLightTrails(false)
      setPhase('closed')
    }, 440)

    timersRef.current.push(finishTimer)
  }

  const showEnvelopeView = phase === 'closed' || phase === 'activating'
  const showGridView = phase === 'open' || phase === 'closing'

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-x-clip scroll-mt-20 py-20 text-[#F5F7FF] sm:py-24 lg:py-28"
    >
      {/* Localized blue/crimson halos bleeding seamlessly into GlobalAtmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: [
              'radial-gradient(46% 42% at 18% 48%, rgba(54, 155, 255, 0.12) 0%, transparent 66%)',
              'radial-gradient(46% 44% at 84% 58%, rgba(197, 31, 80, 0.12) 0%, transparent 66%)',
            ].join(', '),
          }}
        />
        <div className="skills-orb-a absolute -top-24 left-6 hidden h-80 w-80 rounded-full bg-[#369BFF]/14 blur-3xl md:block" />
        <div className="skills-orb-b absolute right-4 bottom-8 hidden h-96 w-96 rounded-full bg-[#C51F50]/14 blur-3xl md:block" />

        {ATMOSPHERIC_PARTICLES.map((particle, idx) => (
          <span
            key={idx}
            style={{ top: particle.top, left: particle.left }}
            className={`hidden sm:block absolute rounded-full ${particle.size} ${particle.opacity} ${particle.color}`}
          />
        ))}
      </div>

      <CinematicCameraStage targetRef={sectionRef} preset="projects" impactKey={cameraImpactKey}>
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 [perspective:1600px] sm:px-10 lg:px-14">
        {/* Scroll-driven circular orbital ring synchronized with Skills -> Projects spin & Projects -> Open Source zoom-out */}
        {!shouldReduceMotion && isDesktopViewport && (
          <motion.div
            aria-hidden="true"
            style={{
              rotateZ: ringRotateZ,
              scale: ringScale,
              opacity: ringOpacity,
              rotateX: 58,
              background:
                'conic-gradient(from 40deg, rgba(54, 155, 255, 0.38), rgba(167, 139, 250, 0.34), rgba(197, 31, 80, 0.38), transparent 62%, rgba(54, 155, 255, 0.28))',
              WebkitMaskImage: 'radial-gradient(closest-side, transparent 84%, #000 94%, transparent 100%)',
              maskImage: 'radial-gradient(closest-side, transparent 84%, #000 94%, transparent 100%)',
              boxShadow: '0 0 70px rgba(54, 155, 255, 0.28)',
            }}
            className="pointer-events-none absolute top-1/2 left-1/2 -z-10 hidden h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform md:block lg:h-[680px] lg:w-[680px]"
          />
        )}

        {/* Scroll-driven glowing edge flare during spinning entrance */}
        {!shouldReduceMotion && isDesktopViewport && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: edgeFlareOpacity, x: edgeFlareX }}
            className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-[linear-gradient(115deg,transparent_25%,rgba(54,155,255,0.20)_48%,rgba(167,139,250,0.18)_56%,transparent_75%)] blur-xl will-change-transform"
          />
        )}

        <div className="relative">
        {/* Section Header + Close Folder Control when open */}
        <div className="mb-10 flex flex-col gap-6 sm:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#369BFF]">
              03 — MY WORK
            </p>
            <h2 className="mt-2 font-heading text-[clamp(1.85rem,4.4vw,2.65rem)] font-bold tracking-tight text-[#F5F7FF] [text-shadow:0_0_24px_rgba(54,155,255,0.28)]">
              Selected Projects
            </h2>
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={
                shouldReduceMotion ? { duration: 0 } : { duration: 0.6, delay: 0.1, ease: 'easeOut' }
              }
              className="mt-3 h-0.5 w-28 origin-left rounded-full bg-[linear-gradient(90deg,#369BFF_0%,#A78BFA_52%,#C51F50_100%)] shadow-[0_0_16px_rgba(54,155,255,0.45)]"
            />
            <p className="mt-4 text-sm leading-relaxed text-[#F5F7FF]/75 sm:text-base">
              A collection of ideas, experiments and products I&apos;ve built.
            </p>
          </div>

          {showGridView && (
            <div className="flex items-center gap-3 self-start md:self-end">
              <span className="font-mono text-xs uppercase tracking-wider text-[#F5F7FF]/55">
                {projects.length} projects
              </span>
              <button
                type="button"
                onClick={handleCloseEnvelope}
                disabled={phase === 'closing'}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#F5F7FF]/20 bg-[#101A32]/75 px-4 py-2 font-mono text-xs font-medium text-[#F5F7FF] backdrop-blur-md transition-colors duration-150 hover:border-[#369BFF]/70 hover:text-[#369BFF] disabled:opacity-60"
              >
                <FolderClosed className="h-4 w-4 text-[#369BFF]" aria-hidden="true" />
                <span>{phase === 'closing' ? 'Closing folder...' : 'Close Folder'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Closed / Activating Envelope Stage vs Opened 3D Card Grid */}
        {showEnvelopeView && (
          <div className="relative flex flex-col items-center py-6 sm:py-10">
            <p className="mb-8 text-center font-mono text-xs tracking-wide text-[#369BFF]/90 sm:text-sm">
              Open the envelope to explore my work.
            </p>

            <GlassEnvelope
              projects={projects}
              phase={phase}
              envelopeRef={envelopeRef}
              onOpen={handleOpenEnvelope}
              shouldReduceMotion={shouldReduceMotion}
            />
          </div>
        )}

        {showGridView && (
          <div ref={gridRef} className="relative">
            {/* Subtle outward radial light trails visible briefly as cards fly out of envelope */}
            {showLightTrails && !shouldReduceMotion && (
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0.85, scale: 0.45 }}
                animate={{ opacity: 0, scale: 1.25 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-72 w-full max-w-3xl rounded-full"
                style={{
                  backgroundImage:
                    'radial-gradient(50% 60% at 35% 45%, rgba(54, 155, 255, 0.28), transparent 70%), radial-gradient(50% 60% at 65% 55%, rgba(197, 31, 80, 0.26), transparent 72%)',
                  filter: 'blur(28px)',
                }}
              />
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  shouldReduceMotion={shouldReduceMotion}
                  enableTilt={enableTilt}
                  launchDelta={launchDeltas[index]}
                  deltasReady={deltasReady}
                  isClosing={phase === 'closing'}
                  isFullWidth={projects.length % 2 === 1 && index === projects.length - 1}
                  cardRef={(el) => {
                    cardRefs.current[index] = el
                  }}
                  onInspect={(proj, idx) => setInspected({ project: proj, index: idx })}
                />
              ))}
            </div>
          </div>
        )}
        </div>
      </div>
      </CinematicCameraStage>

      {/* Expanded Frosted Glass Detail Modal */}
      <AnimatePresence>
        {inspected && (
          <ProjectModal
            project={inspected.project}
            index={inspected.index}
            onClose={() => setInspected(null)}
            shouldReduceMotion={shouldReduceMotion}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
