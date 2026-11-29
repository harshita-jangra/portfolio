import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  GitBranch,
  GitFork,
  GitPullRequest,
} from 'lucide-react'
import { CinematicCameraStage } from '../components/CinematicCameraStage.jsx'
import { openSource } from '../data/openSource.js'
import { links } from '../data/site.js'

function GitHubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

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
 * Reusable liquid-glass card wrapper providing subtle idle float on desktop,
 * mouse-responsive 3D tilt, specular cursor reflection, sweeping glass gleam,
 * and scroll-driven 3D entrance light sweep + spiral exit.
 */
function LiquidGlassCard({
  children,
  floatClass = '',
  glowRgba,
  borderGradient,
  enableTilt,
  cardIndex = 0,
  scrollProgress,
  isDesktop,
  reducedMotion,
  className = '',
  sheenColor = 'rgba(54, 155, 255, 0.14)',
}) {
  const cardRef = useRef(null)
  const enterStart = 0.02 + cardIndex * 0.035
  const enterEnd = 0.21 + cardIndex * 0.02
  const exitStart = 0.74
  const exitEnd = 0.98

  const scale = useTransform(
    scrollProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    isDesktop ? [0.78, 1, 1, 0.76] : [0.92, 1, 1, 0.94],
  )
  const y = useTransform(
    scrollProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    isDesktop ? [64, 0, 0, -52] : [20, 0, 0, -14],
  )
  const rotateX = useTransform(
    scrollProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    isDesktop ? [-18, 0, 0, 14] : [0, 0, 0, 0],
  )
  const rotateY = useTransform(
    scrollProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    isDesktop ? [(cardIndex - 1) * 16, 0, 0, (cardIndex - 1) * -14] : [0, 0, 0, 0],
  )
  const rotateZ = useTransform(
    scrollProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    isDesktop ? [0, 0, 0, (cardIndex - 1) * 9] : [0, 0, 0, 0],
  )
  const opacity = useTransform(
    scrollProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    [0.12, 1, 1, 0.14],
  )
  const sheenSweepX = useTransform(scrollProgress, [enterStart, enterEnd + 0.04], ['-120%', '220%'])
  const sheenSweepOpacity = useTransform(
    scrollProgress,
    [enterStart, enterStart + 0.08, enterEnd + 0.04],
    [0, 0.95, 0],
  )

  const handlePointerMove = (event) => {
    if (!enableTilt || event.pointerType !== 'mouse') return
    const el = cardRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const relX = (event.clientX - rect.left) / rect.width
    const relY = (event.clientY - rect.top) / rect.height

    const rotateY = ((relX - 0.5) * 6.5).toFixed(2)
    const rotateX = ((0.5 - relY) * 6.5).toFixed(2)

    el.style.setProperty('--rx', `${rotateX}deg`)
    el.style.setProperty('--ry', `${rotateY}deg`)
    el.style.setProperty('--lift', '-4px')
    el.style.setProperty('--mx', `${(relX * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(relY * 100).toFixed(1)}%`)
  }

  const handlePointerLeave = () => {
    const el = cardRef.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--lift', '0px')
    el.style.setProperty('--mx', '50%')
    el.style.setProperty('--my', '50%')
  }

  return (
    <div className={`min-w-0 [perspective:1200px] ${className}`}>
      <motion.div
        style={
          reducedMotion
            ? undefined
            : { scale, y, rotateX, rotateY, rotateZ, opacity, transformStyle: 'preserve-3d' }
        }
        className={`h-full origin-center will-change-transform ${floatClass}`}
      >
        <article
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{
            '--glass-glow': glowRgba,
            '--glass-border-gradient': borderGradient,
            transform: enableTilt
              ? 'perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translate3d(0, var(--lift, 0px), 0)'
              : undefined,
          }}
          className="glass-panel-3d group relative flex h-full min-w-0 flex-col overflow-hidden break-words rounded-3xl p-6 text-[#F5F7FF] transition-[transform,box-shadow] duration-200 ease-out hover:shadow-[0_28px_72px_-16px_rgba(3,6,16,0.95),0_0_42px_-10px_rgba(54,155,255,0.28)] sm:p-7"
        >
          {/* Scroll-driven diagonal light sweep across card on Projects -> Open Source transition */}
          {!reducedMotion && isDesktop && (
            <motion.span
              aria-hidden="true"
              style={{ x: sheenSweepX, opacity: sheenSweepOpacity }}
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 -skew-x-18 bg-[linear-gradient(90deg,transparent,rgba(54,155,255,0.34),rgba(245,247,255,0.26),rgba(167,139,250,0.28),transparent)]"
            />
          )}

          {/* Cursor-following specular highlight */}
          <span
            aria-hidden="true"
            style={{
              background: `radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(245, 247, 255, 0.14), ${sheenColor} 45%, transparent 74%)`,
            }}
            className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
              enableTilt ? 'opacity-0 group-hover:opacity-100' : 'opacity-0'
            }`}
          />

          {/* Subtle diagonal glass light reflection sweeping on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-18 bg-[linear-gradient(90deg,transparent,rgba(245,247,255,0.12),transparent)] opacity-0 transition-all duration-700 ease-out group-hover:translate-x-[320%] group-hover:opacity-100"
          />

          {/* Top-left crisp glass sheen */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(122deg,rgba(255,255,255,0.09)_0%,rgba(255,255,255,0.02)_30%,transparent_54%)]"
          />

          <div className="relative z-10 flex h-full flex-col">{children}</div>
        </article>
      </motion.div>
    </div>
  )
}

/**
 * Cinematic liquid-glass Open Source section preserving PivotKit metadata,
 * clickable credited PR mini-cards, and repository action links.
 */
export function OpenSource() {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef(null)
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

  const sectionBeamX = useTransform(smoothProgress, [0, 0.26], ['-55%', '125%'])
  const sectionBeamOpacity = useTransform(smoothProgress, [0, 0.12, 0.26], [0, 0.78, 0])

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

  const contributions = Array.isArray(openSource.creditedContributions)
    ? openSource.creditedContributions
    : []

  const repositoryActions = [
    openSource.upstreamUrl
      ? {
          label: 'View upstream repository',
          href: openSource.upstreamUrl,
          Icon: GitBranch,
          accent: 'primary',
          ariaLabel: `View upstream repository for ${openSource.projectName} (opens in a new tab)`,
        }
      : null,
    openSource.forkUrl
      ? {
          label: 'My fork',
          href: openSource.forkUrl,
          Icon: GitFork,
          accent: 'blue',
          ariaLabel: `My fork for ${openSource.projectName} (opens in a new tab)`,
        }
      : null,
    openSource.releaseNotesUrl
      ? {
          label: 'Release notes',
          href: openSource.releaseNotesUrl,
          Icon: BookOpen,
          accent: 'violet',
          ariaLabel: `Release notes for ${openSource.projectName} (opens in a new tab)`,
        }
      : null,
    links.github
      ? {
          label: 'More on GitHub',
          href: links.github,
          Icon: GitHubIcon,
          accent: 'crimson',
          ariaLabel: 'More on GitHub (opens in a new tab)',
        }
      : null,
  ].filter(Boolean)

  return (
    <section
      id="open-source"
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
              'radial-gradient(44% 44% at 84% 58%, rgba(197, 31, 80, 0.12) 0%, transparent 66%)',
            ].join(', '),
          }}
        />
        <div className="skills-orb-a absolute -top-24 -left-16 hidden h-80 w-80 rounded-full bg-[#369BFF]/14 blur-3xl md:block" />
        <div className="skills-orb-b absolute -right-16 bottom-8 hidden h-96 w-96 rounded-full bg-[#C51F50]/14 blur-3xl md:block" />
      </div>

      <CinematicCameraStage targetRef={sectionRef} preset="open-source">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Section Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: 'easeOut' }}
          className="mb-10 max-w-2xl sm:mb-12"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#369BFF]">
              04
            </span>
            <motion.svg
              viewBox="0 0 36 12"
              fill="none"
              aria-hidden="true"
              className="h-3 w-9 text-[#369BFF]/75"
            >
              <motion.path
                d="M2 6 Q 12 1, 20 6 T 34 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={shouldReduceMotion ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.6, ease: 'easeOut' }}
              />
            </motion.svg>
          </div>

          <h2 className="mt-2 font-heading text-[clamp(1.85rem,4.4vw,2.65rem)] font-bold tracking-tight text-[#F5F7FF] [text-shadow:0_0_24px_rgba(54,155,255,0.28)]">
            Open Source Contributions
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
        </motion.div>

        {/* Three-Card Liquid Glass Bento Grid */}
        <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          {/* Section-wide luminous light sweep beam on Projects -> Open Source entrance */}
          {!shouldReduceMotion && isDesktop && (
            <motion.div
              aria-hidden="true"
              style={{ x: sectionBeamX, opacity: sectionBeamOpacity }}
              className="pointer-events-none absolute -inset-y-10 left-0 z-30 w-1/3 -skew-x-18 bg-[linear-gradient(90deg,transparent,rgba(54,155,255,0.28),rgba(245,247,255,0.18),rgba(167,139,250,0.26),transparent)] blur-2xl will-change-transform"
            />
          )}

          {/* CARD 1 — Featured Contribution: PivotKit */}
          <LiquidGlassCard
            cardIndex={0}
            scrollProgress={smoothProgress}
            isDesktop={isDesktop}
            reducedMotion={Boolean(shouldReduceMotion)}
            enableTilt={enableTilt}
            floatClass="skills-panel-float"
            glowRgba="rgba(54, 155, 255, 0.30)"
            borderGradient="linear-gradient(135deg, rgba(245, 247, 255, 0.36) 0%, rgba(54, 155, 255, 0.58) 32%, rgba(245, 247, 255, 0.08) 64%, rgba(167, 139, 250, 0.32) 100%)"
            sheenColor="rgba(54, 155, 255, 0.18)"
            className="lg:col-span-5"
          >
            {/* Subtle blue ambient orb inside featured card */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -left-12 h-40 w-40 rounded-full bg-[#369BFF]/14 blur-2xl"
            />

            <div className="flex items-center justify-between gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#369BFF]/40 bg-[#070B18]/75 text-[#369BFF] shadow-[0_0_24px_rgba(54,155,255,0.28)]">
                <GitBranch className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="rounded-full border border-[#369BFF]/35 bg-[#369BFF]/12 px-3 py-1 font-mono text-[11px] tracking-wider uppercase text-[#369BFF]">
                Featured Project
              </span>
            </div>

            <h3 className="mt-6 font-heading text-2xl font-bold tracking-tight text-[#F5F7FF] [text-shadow:0_0_20px_rgba(54,155,255,0.24)] sm:text-3xl">
              {openSource.projectName}
            </h3>

            {openSource.description && (
              <p className="mt-3 text-sm leading-relaxed text-[#F5F7FF]/75 sm:text-base">
                {openSource.description}
              </p>
            )}
          </LiquidGlassCard>

          {/* CARD 2 — Credited Contributions (PR #968 & PR #976 floating glass mini-cards) */}
          <LiquidGlassCard
            cardIndex={1}
            scrollProgress={smoothProgress}
            isDesktop={isDesktop}
            reducedMotion={Boolean(shouldReduceMotion)}
            enableTilt={enableTilt}
            floatClass="skills-panel-float-delayed"
            glowRgba="rgba(167, 139, 250, 0.24)"
            borderGradient="linear-gradient(135deg, rgba(245, 247, 255, 0.30) 0%, rgba(54, 155, 255, 0.40) 28%, rgba(245, 247, 255, 0.06) 64%, rgba(197, 31, 80, 0.36) 100%)"
            sheenColor="rgba(197, 31, 80, 0.14)"
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-2.5">
              <GitPullRequest className="h-4 w-4 text-[#369BFF]" aria-hidden="true" />
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#369BFF]">
                Credited Contributions
              </h3>
            </div>

            {contributions.length > 0 && (
              <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {contributions.map((item, idx) => (
                  <li key={item.number} className="min-w-0">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View pull request #${item.number} on ${openSource.projectName} (opens in a new tab)`}
                      style={{
                        '--chip-glow':
                          idx % 2 === 0
                            ? 'rgba(54, 155, 255, 0.34)'
                            : 'rgba(197, 31, 80, 0.34)',
                      }}
                      className="glass-chip-3d group/pr relative flex min-h-[76px] items-center justify-between gap-3 overflow-hidden rounded-2xl px-4 py-3.5 text-[#F5F7FF] transition-transform duration-200 hover:-translate-y-1"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(122deg,rgba(255,255,255,0.1)_0%,transparent_55%)]"
                      />
                      <div className="relative z-10 flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border bg-[#070B18]/75 ${
                            idx % 2 === 0
                              ? 'border-[#369BFF]/35 text-[#369BFF]'
                              : 'border-[#C51F50]/35 text-[#C51F50]'
                          }`}
                        >
                          <GitPullRequest className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="block font-heading text-base font-bold text-[#F5F7FF]">
                            PR #{item.number}
                          </span>
                          <span className="block font-mono text-[11px] text-[#F5F7FF]/60">
                            {openSource.projectName}
                          </span>
                        </div>
                      </div>

                      <ExternalLink
                        className="relative z-10 h-4 w-4 shrink-0 text-[#369BFF] transition-transform duration-150 group-hover/pr:translate-x-0.5 group-hover/pr:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            )}

            {openSource.creditedNote && (
              <p className="mt-auto border-t border-[#F5F7FF]/10 pt-4 font-body text-sm leading-relaxed text-[#F5F7FF]/75">
                {openSource.creditedNote}
              </p>
            )}
          </LiquidGlassCard>

          {/* CARD 3 — Repository Links */}
          {repositoryActions.length > 0 && (
            <LiquidGlassCard
              cardIndex={2}
              scrollProgress={smoothProgress}
              isDesktop={isDesktop}
              reducedMotion={Boolean(shouldReduceMotion)}
              enableTilt={enableTilt}
              floatClass="skills-panel-float-slow"
              glowRgba="rgba(197, 31, 80, 0.22)"
              borderGradient="linear-gradient(135deg, rgba(245, 247, 255, 0.28) 0%, rgba(54, 155, 255, 0.36) 28%, rgba(245, 247, 255, 0.06) 64%, rgba(197, 31, 80, 0.40) 100%)"
              sheenColor="rgba(54, 155, 255, 0.14)"
              className="lg:col-span-12"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#369BFF]">
                  Repository Links
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {repositoryActions.map((action) => {
                  const ActionIcon = action.Icon
                  const isPrimary = action.accent === 'primary'
                  const isCrimson = action.accent === 'crimson'

                  return (
                    <a
                      key={action.label}
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-magnetic={isPrimary ? 'true' : undefined}
                      aria-label={action.ariaLabel}
                      className={`group/btn relative flex min-h-[54px] items-center justify-between gap-3 overflow-hidden rounded-2xl px-4 py-3 font-mono text-xs font-medium transition-[transform,border-color,box-shadow,background-color] duration-200 hover:-translate-y-0.5 ${
                        isPrimary
                          ? 'border border-[#369BFF] bg-[#369BFF] text-[#070B18] shadow-[0_0_24px_rgba(54,155,255,0.28)] hover:shadow-[0_0_32px_rgba(54,155,255,0.44)]'
                          : isCrimson
                            ? 'glass-chip-3d text-[#F5F7FF] hover:shadow-[0_0_24px_rgba(197,31,80,0.3)]'
                            : 'glass-chip-3d text-[#F5F7FF] hover:shadow-[0_0_24px_rgba(54,155,255,0.28)]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <ActionIcon
                          className={`h-4 w-4 shrink-0 ${
                            isPrimary
                              ? 'text-[#070B18]'
                              : isCrimson
                                ? 'text-[#C51F50]'
                                : 'text-[#369BFF]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="truncate">{action.label}</span>
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 shrink-0 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 ${
                          isPrimary ? 'text-[#070B18]' : 'text-[#369BFF]'
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  )
                })}
              </div>
            </LiquidGlassCard>
          )}
        </div>
      </div>
      </CinematicCameraStage>
    </section>
  )
}
