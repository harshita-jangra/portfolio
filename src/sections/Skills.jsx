import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Code2, Cpu, Database, Layers, Wrench, X } from 'lucide-react'
import { CinematicCameraStage } from '../components/CinematicCameraStage.jsx'
import { SkillGlassCard } from '../components/SkillGlassCard.jsx'
import { SkillIcon } from '../components/SkillIcon.jsx'
import { projects } from '../data/projects.js'
import { skillGroups } from '../data/skills.js'

const CATEGORY_META = {
  Languages: {
    displayTitle: 'Programming Languages',
    Icon: Code2,
    accentHex: '#369BFF',
    glowRgba: 'rgba(54, 155, 255, 0.24)',
    borderGradient:
      'linear-gradient(135deg, rgba(245, 247, 255, 0.30) 0%, rgba(54, 155, 255, 0.48) 30%, rgba(245, 247, 255, 0.06) 66%, rgba(54, 155, 255, 0.24) 100%)',
    orbStyle:
      'radial-gradient(60% 60% at 18% 12%, rgba(54, 155, 255, 0.14), transparent 72%)',
    floatClass: 'skills-panel-float',
  },
  Frontend: {
    displayTitle: 'Frontend Development',
    Icon: Layers,
    accentHex: '#A78BFA',
    glowRgba: 'rgba(167, 139, 250, 0.24)',
    borderGradient:
      'linear-gradient(135deg, rgba(245, 247, 255, 0.28) 0%, rgba(54, 155, 255, 0.40) 28%, rgba(245, 247, 255, 0.06) 62%, rgba(167, 139, 250, 0.38) 100%)',
    orbStyle:
      'radial-gradient(60% 60% at 82% 14%, rgba(167, 139, 250, 0.14), transparent 72%)',
    floatClass: '',
  },
  'Backend and Databases': {
    displayTitle: 'Backend & Databases',
    Icon: Database,
    accentHex: '#369BFF',
    glowRgba: 'rgba(197, 31, 80, 0.22)',
    borderGradient:
      'linear-gradient(135deg, rgba(245, 247, 255, 0.28) 0%, rgba(54, 155, 255, 0.38) 28%, rgba(245, 247, 255, 0.06) 62%, rgba(197, 31, 80, 0.36) 100%)',
    orbStyle:
      'radial-gradient(60% 60% at 22% 86%, rgba(54, 155, 255, 0.12), transparent 70%), radial-gradient(50% 50% at 88% 20%, rgba(197, 31, 80, 0.12), transparent 72%)',
    floatClass: '',
  },
  Tools: {
    displayTitle: 'Development Tools',
    Icon: Wrench,
    accentHex: '#C51F50',
    glowRgba: 'rgba(197, 31, 80, 0.24)',
    borderGradient:
      'linear-gradient(135deg, rgba(245, 247, 255, 0.28) 0%, rgba(167, 139, 250, 0.36) 30%, rgba(245, 247, 255, 0.06) 64%, rgba(197, 31, 80, 0.42) 100%)',
    orbStyle:
      'radial-gradient(60% 60% at 84% 82%, rgba(197, 31, 80, 0.14), transparent 72%), radial-gradient(45% 45% at 15% 15%, rgba(167, 139, 250, 0.12), transparent 70%)',
    floatClass: 'skills-panel-float-delayed',
  },
}

const ATMOSPHERIC_PARTICLES = [
  { top: '12%', left: '8%', size: 'h-1 w-1', opacity: 'opacity-40', color: 'bg-[#369BFF]' },
  { top: '24%', left: '86%', size: 'h-1.5 w-1.5', opacity: 'opacity-30', color: 'bg-[#C51F50]' },
  { top: '42%', left: '16%', size: 'h-1 w-1', opacity: 'opacity-25', color: 'bg-[#A78BFA]' },
  { top: '58%', left: '92%', size: 'h-1 w-1', opacity: 'opacity-35', color: 'bg-[#369BFF]' },
  { top: '76%', left: '28%', size: 'h-1.5 w-1.5', opacity: 'opacity-25', color: 'bg-[#C51F50]' },
  { top: '88%', left: '72%', size: 'h-1 w-1', opacity: 'opacity-35', color: 'bg-[#A78BFA]' },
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

const CARD_SCATTER_VECTORS = [
  { outX: -145, outY: -78, outRotZ: -16, outRotY: -22, inRotY: -24 },
  { outX: 145, outY: -78, outRotZ: 16, outRotY: 22, inRotY: 24 },
  { outX: -145, outY: 78, outRotZ: 14, outRotY: -20, inRotY: -22 },
  { outX: 145, outY: 78, outRotZ: -14, outRotY: 20, inRotY: 22 },
]

/**
 * Scroll-driven 3D staggered expansion (About -> Skills) and radial outward scatter
 * (Skills -> Projects) wrapper for each category glass panel.
 */
function SkillsPanelMotionSlot({ index, scrollProgress, isDesktop, reducedMotion, children }) {
  const vec = CARD_SCATTER_VECTORS[index % CARD_SCATTER_VECTORS.length]
  const enterStart = 0.02 + index * 0.032
  const enterEnd = 0.21 + index * 0.022
  const exitStart = 0.73 + (3 - index) * 0.014
  const exitEnd = 0.98

  const scale = useTransform(
    scrollProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    isDesktop ? [0.68, 1, 1, 0.74] : [0.92, 1, 1, 0.93],
  )
  const x = useTransform(
    scrollProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    isDesktop ? [index % 2 === 0 ? 70 : 120, 0, 0, vec.outX] : [0, 0, 0, 0],
  )
  const y = useTransform(
    scrollProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    isDesktop ? [58, 0, 0, vec.outY] : [20, 0, 0, -14],
  )
  const rotateX = useTransform(
    scrollProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    isDesktop ? [20, 0, 0, 12] : [0, 0, 0, 0],
  )
  const rotateY = useTransform(
    scrollProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    isDesktop ? [vec.inRotY, 0, 0, vec.outRotY] : [0, 0, 0, 0],
  )
  const rotateZ = useTransform(
    scrollProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    isDesktop ? [index % 2 === 0 ? -6 : 6, 0, 0, vec.outRotZ] : [0, 0, 0, 0],
  )
  const opacity = useTransform(
    scrollProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    [0.15, 1, 1, 0.16],
  )

  if (reducedMotion) {
    return <div className="min-w-0">{children}</div>
  }

  return (
    <div className="min-w-0 [perspective:1200px]">
      <motion.div
        style={{ scale, x, y, rotateX, rotateY, rotateZ, opacity, transformStyle: 'preserve-3d' }}
        className="h-full origin-center will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}

/**
 * Futuristic 3D frosted-glass Skills section driven by skillGroups and joined
 * cleanly with confirmed projects data when a skill is selected.
 */
export function Skills() {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const [selectedKey, setSelectedKey] = useState(null)
  const [enableTilt, setEnableTilt] = useState(readTiltEligibility)
  const [isDesktop, setIsDesktop] = useState(readDesktopViewport)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
    mass: 0.42,
  })

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const widthQuery = window.matchMedia('(min-width: 768px)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncTilt = () => {
      setIsDesktop(widthQuery.matches)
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

  const selectedItem = (() => {
    if (!selectedKey) return null
    for (const group of skillGroups) {
      for (const skill of group.skills) {
        if (`${group.category}::${skill.name}` === selectedKey) {
          const meta = CATEGORY_META[group.category] ?? {
            displayTitle: group.category,
            accentHex: '#369BFF',
          }
          const matchedProjects = (Array.isArray(skill.usedIn) ? skill.usedIn : []).map(
            (projectName) => {
              const found = projects.find(
                (proj) => proj.title.toLowerCase() === projectName.toLowerCase(),
              )
              return found ?? { id: projectName, title: projectName, summary: null }
            },
          )
          return {
            ...skill,
            category: group.category,
            displayCategory: meta.displayTitle,
            accentHex: meta.accentHex,
            matchedProjects,
          }
        }
      }
    }
    return null
  })()

  const handleToggle = (key) => {
    setSelectedKey((prev) => (prev === key ? null : key))
  }

  const chipListVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.04,
      },
    },
  }

  const chipVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0, transition: { duration: 0 } },
      }
    : {
        hidden: { opacity: 0, y: 10 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.35, ease: 'easeOut' },
        },
      }

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-x-clip scroll-mt-20 py-20 text-[#F5F7FF] sm:py-24 lg:py-28"
    >
      {/* Localized blue/violet/crimson ambient halos centered safely inside section */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: [
              'radial-gradient(46% 40% at 18% 48%, rgba(54, 155, 255, 0.12) 0%, transparent 66%)',
              'radial-gradient(44% 42% at 84% 58%, rgba(197, 31, 80, 0.12) 0%, transparent 66%)',
            ].join(', '),
          }}
        />
        <div className="skills-orb-a absolute -top-24 -left-16 hidden h-80 w-80 rounded-full bg-[#369BFF]/14 blur-3xl md:block" />
        <div className="skills-orb-b absolute -right-20 bottom-10 hidden h-96 w-96 rounded-full bg-[#C51F50]/14 blur-3xl md:block" />
        <div className="absolute top-1/2 left-1/2 hidden h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A78BFA]/8 blur-3xl lg:block" />

        {ATMOSPHERIC_PARTICLES.map((particle, idx) => (
          <span
            key={idx}
            style={{ top: particle.top, left: particle.left }}
            className={`hidden sm:block absolute rounded-full ${particle.size} ${particle.opacity} ${particle.color}`}
          />
        ))}
      </div>

      <CinematicCameraStage targetRef={sectionRef} preset="skills">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Section Introduction */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: 'easeOut' }}
          className="mb-10 max-w-2xl sm:mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#369BFF]">
            02 — WHAT I WORK WITH
          </p>
          <h2 className="mt-2 font-heading text-[clamp(1.85rem,4.4vw,2.65rem)] font-bold tracking-tight text-[#F5F7FF] [text-shadow:0_0_24px_rgba(54,155,255,0.28)]">
            Technical Skills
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
            A collection of technologies and tools I use to build meaningful digital experiences.
          </p>
        </motion.div>

        {/* Glass Skill Selection / Project Usage Panel */}
        <div
          aria-live="polite"
          style={{
            '--glass-glow': selectedItem ? 'rgba(54, 155, 255, 0.22)' : 'rgba(54, 155, 255, 0.1)',
          }}
          className="glass-panel-3d mb-10 overflow-hidden rounded-2xl p-5 sm:p-6"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.015)_28%,transparent_54%)]"
          />

          {selectedItem ? (
            <div className="relative z-10 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span
                    style={{ color: selectedItem.accentHex }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F5F7FF]/15 bg-[#070B18]/75 shadow-[0_0_20px_rgba(54,155,255,0.25)]"
                  >
                    <SkillIcon name={selectedItem.name} className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[#369BFF]">
                      {selectedItem.displayCategory}
                    </p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2.5">
                      <h3 className="font-heading text-xl font-bold text-[#F5F7FF]">
                        {selectedItem.name}
                      </h3>
                      <span className="rounded-full border border-[#F5F7FF]/14 bg-[#070B18]/65 px-2.5 py-0.5 font-mono text-[11px] text-[#F5F7FF]/80">
                        {selectedItem.level}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedKey(null)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#F5F7FF]/15 bg-[#070B18]/60 px-3.5 py-2 font-mono text-xs text-[#F5F7FF]/80 transition-colors duration-150 hover:border-[#369BFF]/60 hover:text-[#F5F7FF]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear selection</span>
                </button>
              </div>

              {selectedItem.matchedProjects.length > 0 ? (
                <div className="border-t border-[#F5F7FF]/10 pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#F5F7FF]/60">
                    Used in projects
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                    {selectedItem.matchedProjects.map((project) => (
                      <div
                        key={project.id ?? project.title}
                        className="rounded-xl border border-[#F5F7FF]/12 bg-[#070B18]/65 p-3.5 backdrop-blur-md"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-heading text-sm font-bold text-[#F5F7FF]">
                            {project.title}
                          </p>
                          {project.status && (
                            <span className="rounded border border-[#369BFF]/35 bg-[#369BFF]/10 px-2 py-0.5 font-mono text-[10px] text-[#369BFF]">
                              {project.status}
                            </span>
                          )}
                        </div>
                        {project.summary && (
                          <p className="mt-1.5 text-xs leading-relaxed text-[#F5F7FF]/75">
                            {project.summary}
                          </p>
                        )}
                        {(project.liveUrl || project.repoUrl) && (
                          <div className="mt-2.5 flex flex-wrap gap-3">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#369BFF] hover:underline"
                              >
                                <span>Live demo</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>
                            )}
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#F5F7FF]/75 hover:text-[#F5F7FF] hover:underline"
                              >
                                <span>GitHub</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="border-t border-[#F5F7FF]/10 pt-3 font-mono text-xs text-[#F5F7FF]/65">
                  Core technology in active toolkit — select another skill to inspect project usage.
                </p>
              )}
            </div>
          ) : (
            <div className="relative z-10 flex items-center gap-3 text-[#F5F7FF]/75">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#369BFF]/30 bg-[#070B18]/70 text-[#369BFF]">
                <Cpu className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="font-mono text-xs sm:text-sm">
                Select any skill card below to inspect level and project usage.
              </p>
            </div>
          )}
        </div>

        {/* Four 3D Frosted Glass Category Panels with scroll-driven 3D staggered expansion & scatter */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
          {skillGroups.map((group, groupIndex) => {
            const meta = CATEGORY_META[group.category] ?? {
              displayTitle: group.category,
              Icon: Code2,
              accentHex: '#369BFF',
              glowRgba: 'rgba(54, 155, 255, 0.22)',
              borderGradient: undefined,
              orbStyle: '',
              floatClass: '',
            }
            const CategoryIcon = meta.Icon
            const countLabel = String(group.skills.length).padStart(2, '0')

            return (
              <SkillsPanelMotionSlot
                key={group.category}
                index={groupIndex}
                scrollProgress={smoothProgress}
                isDesktop={isDesktop}
                reducedMotion={Boolean(shouldReduceMotion)}
              >
              <section
                aria-label={meta.displayTitle}
                style={{
                  '--glass-glow': meta.glowRgba,
                  '--glass-border-gradient': meta.borderGradient,
                }}
                className={`glass-panel-3d relative h-full overflow-hidden rounded-3xl p-6 sm:p-7 ${meta.floatClass}`}
              >
                {/* Internal subtle gradient reflection + corner aura */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ backgroundImage: meta.orbStyle }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.11)_0%,rgba(255,255,255,0.025)_28%,transparent_54%)]"
                />

                {/* Category header with icon, title, and count */}
                <div className="relative z-10 mb-5 flex items-center justify-between gap-3 border-b border-[#F5F7FF]/10 pb-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      style={{ color: meta.accentHex }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5F7FF]/14 bg-[#070B18]/75 shadow-[inset_0_1px_0_rgba(245,247,255,0.16)]"
                    >
                      <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate font-heading text-base font-bold tracking-tight text-[#F5F7FF] sm:text-lg">
                        {meta.displayTitle}
                      </h3>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full border border-[#F5F7FF]/14 bg-[#070B18]/60 px-2.5 py-0.5 font-mono text-[11px] text-[#F5F7FF]/70">
                    {countLabel}
                  </span>
                </div>

                {/* Aligned grid of mini 3D glass skill chips */}
                <motion.ul
                  aria-label={`${meta.displayTitle} technologies`}
                  variants={chipListVariants}
                  initial={shouldReduceMotion ? false : 'hidden'}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  className="relative z-10 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2"
                >
                  {group.skills.map((skill) => {
                    const key = `${group.category}::${skill.name}`
                    return (
                      <SkillGlassCard
                        key={key}
                        skill={skill}
                        isSelected={selectedKey === key}
                        onSelect={() => handleToggle(key)}
                        accentColor={meta.accentHex}
                        glowRgba={meta.glowRgba}
                        enableTilt={enableTilt}
                        variants={chipVariants}
                      />
                    )
                  })}
                </motion.ul>
              </section>
              </SkillsPanelMotionSlot>
            )
          })}
        </div>
      </div>
      </CinematicCameraStage>
    </section>
  )
}
