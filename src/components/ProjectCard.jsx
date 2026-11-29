import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Maximize2 } from 'lucide-react'

/**
 * 3D frosted-glass project card that emerges from the glass envelope into a clean,
 * readable layout, with desktop cursor-reactive tilt and modal detail inspection.
 */
export function ProjectCard({
  project,
  index,
  shouldReduceMotion,
  enableTilt,
  launchDelta,
  deltasReady,
  isClosing,
  onInspect,
  isFullWidth = false,
  cardRef,
}) {
  const innerRef = useRef(null)

  const numberLabel = `PROJECT ${String(index + 1).padStart(2, '0')}`
  const isEarlyOrMvp = /mvp|progress|idea|prototype/i.test(project.status)
  const hasFeatures = Array.isArray(project.features) && project.features.length > 0
  const hasStack = Array.isArray(project.stack) && project.stack.length > 0
  const hasLinks = Boolean(project.liveUrl || project.repoUrl)

  const handlePointerMove = (event) => {
    if (!enableTilt || event.pointerType !== 'mouse') return
    const el = innerRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const relX = (event.clientX - rect.left) / rect.width
    const relY = (event.clientY - rect.top) / rect.height

    const rotateY = ((relX - 0.5) * 7).toFixed(2)
    const rotateX = ((0.5 - relY) * 7).toFixed(2)

    el.style.setProperty('--rx', `${rotateX}deg`)
    el.style.setProperty('--ry', `${rotateY}deg`)
    el.style.setProperty('--lift', '-4px')
    el.style.setProperty('--mx', `${(relX * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(relY * 100).toFixed(1)}%`)
  }

  const handlePointerLeave = () => {
    const el = innerRef.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--lift', '0px')
    el.style.setProperty('--mx', '50%')
    el.style.setProperty('--my', '50%')
  }

  const handleCardSurfaceClick = (event) => {
    if (event.target.closest('a, button')) return
    onInspect?.(project, index)
  }

  const originX = launchDelta?.x ?? 0
  const originY = launchDelta?.y ?? 0
  const rotY = index % 2 === 0 ? -24 : 24
  const rotZ = (index - 2) * 7

  const initialState = shouldReduceMotion
    ? { opacity: 1, x: 0, y: 0, scale: 1, rotateX: 0, rotateY: 0, rotateZ: 0 }
    : {
        opacity: 0,
        x: originX,
        y: originY,
        scale: 0.28,
        rotateX: 16,
        rotateY: rotY,
        rotateZ: rotZ,
      }

  const targetState = shouldReduceMotion
    ? { opacity: 1, x: 0, y: 0, scale: 1, rotateX: 0, rotateY: 0, rotateZ: 0 }
    : isClosing
      ? {
          opacity: 0,
          x: originX,
          y: originY,
          scale: 0.28,
          rotateX: 12,
          rotateY: rotY,
          rotateZ: rotZ * 0.75,
        }
      : {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotateX: 0,
          rotateY: 0,
          rotateZ: 0,
        }

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : isClosing
      ? {
          duration: 0.34,
          delay: Math.max(0, (4 - index) * 0.03),
          ease: [0.4, 0, 0.2, 1],
        }
      : {
          type: 'spring',
          stiffness: 155,
          damping: 21,
          mass: 0.9,
          delay: index * 0.08,
        }

  return (
    <div ref={cardRef} className={`min-w-0 [perspective:1100px] ${isFullWidth ? 'md:col-span-2' : ''}`}>
      <motion.div
        key={deltasReady || shouldReduceMotion ? 'launched' : 'measuring'}
        initial={shouldReduceMotion || deltasReady ? initialState : { opacity: 0 }}
        animate={shouldReduceMotion || deltasReady ? targetState : { opacity: 0 }}
        transition={transition}
        className="h-full"
      >
      <article
        ref={innerRef}
        onClick={handleCardSurfaceClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          '--glass-glow': isEarlyOrMvp ? 'rgba(197, 31, 80, 0.18)' : 'rgba(54, 155, 255, 0.18)',
          '--glass-border-gradient': isEarlyOrMvp
            ? 'linear-gradient(135deg, rgba(245, 247, 255, 0.28) 0%, rgba(167, 139, 250, 0.34) 30%, rgba(245, 247, 255, 0.06) 64%, rgba(197, 31, 80, 0.42) 100%)'
            : 'linear-gradient(135deg, rgba(245, 247, 255, 0.30) 0%, rgba(54, 155, 255, 0.44) 30%, rgba(245, 247, 255, 0.06) 64%, rgba(197, 31, 80, 0.28) 100%)',
          transform: enableTilt
            ? 'perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translate3d(0, var(--lift, 0px), 0)'
            : undefined,
        }}
        className="glass-panel-3d group relative flex h-full min-w-0 cursor-pointer flex-col overflow-hidden break-words rounded-3xl p-6 text-[#F5F7FF] transition-[transform,box-shadow] duration-200 ease-out hover:shadow-[0_28px_70px_-16px_rgba(3,6,16,0.94),0_0_40px_-10px_rgba(54,155,255,0.28)] sm:p-7"
      >
        {/* Cursor-tracking specular glass sheen */}
        <span
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(245, 247, 255, 0.14), rgba(54, 155, 255, 0.08) 45%, transparent 74%)',
          }}
          className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
            enableTilt ? 'opacity-0 group-hover:opacity-100' : 'opacity-0'
          }`}
        />

        {/* Subtle diagonal top reflection streak */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(122deg,rgba(255,255,255,0.09)_0%,rgba(255,255,255,0.02)_30%,transparent_54%)]"
        />

        {/* Header bar: Project number, status pill, and expand details button */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#F5F7FF]/12 pb-3.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs tracking-widest text-[#369BFF]">
              {numberLabel}
            </span>
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                isEarlyOrMvp
                  ? 'border-[#C51F50]/45 bg-[#C51F50]/12 text-[#F5F7FF]/90'
                  : 'border-[#369BFF]/40 bg-[#369BFF]/12 text-[#369BFF]'
              }`}
            >
              {project.status}
            </span>
          </div>

          <button
            type="button"
            data-sound-cue="cardInteract"
            onClick={() => onInspect?.(project, index)}
            aria-label={`View full details for ${project.title}`}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#F5F7FF]/14 bg-[#070B18]/65 px-2.5 py-1 font-mono text-[11px] text-[#F5F7FF]/75 transition-colors duration-150 hover:border-[#369BFF]/60 hover:text-[#F5F7FF]"
          >
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
            <span>Details</span>
          </button>
        </div>

        {/* Title and always-readable description */}
        <div className={`relative z-10 ${isFullWidth ? 'md:flex md:items-start md:justify-between md:gap-8' : ''}`}>
          <div className="min-w-0 flex-1">
            <h3 className="mt-4 font-heading text-xl font-bold tracking-tight text-[#F5F7FF] sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#F5F7FF]/80 sm:text-base">
              {project.summary}
            </p>

            {project.note && (
              <p className="mt-3 rounded-lg border border-[#369BFF]/20 bg-[#070B18]/45 px-3 py-2 font-mono text-xs leading-relaxed text-[#369BFF]">
                {project.note}
              </p>
            )}
          </div>

          {/* Features list (readable right away without hover) */}
          {hasFeatures && (
            <ul
              className={`relative z-10 mt-4 space-y-2 text-sm text-[#F5F7FF]/90 ${
                isFullWidth ? 'md:mt-4 md:w-1/2' : ''
              }`}
            >
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#369BFF]"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Tech stack chips & action links pinned cleanly to bottom */}
        {(hasStack || hasLinks) && (
          <div className="relative z-10 mt-auto pt-6">
            {hasStack && (
              <ul aria-label={`${project.title} tech stack`} className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-[#F5F7FF]/14 bg-[#070B18]/65 px-2.5 py-1 font-mono text-xs text-[#F5F7FF]/90 transition-colors duration-150 group-hover:border-[#369BFF]/40 group-hover:bg-[#101A32]/85"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            )}

            {hasLinks && (
              <div
                className={`flex flex-wrap gap-3 ${
                  hasStack ? 'mt-4 border-t border-[#F5F7FF]/12 pt-4' : ''
                }`}
              >
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-magnetic="true"
                    data-sound-cue="cardInteract"
                    aria-label={`Open live demo for ${project.title} (opens in a new tab)`}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-lg border border-[#369BFF] bg-[#369BFF] px-4 py-2 font-mono text-xs font-medium text-[#070B18] shadow-[0_0_20px_rgba(54,155,255,0.25)] transition-[opacity,box-shadow] duration-150 hover:opacity-95 hover:shadow-[0_0_26px_rgba(54,155,255,0.4)]"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View GitHub repository for ${project.title} (opens in a new tab)`}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-lg border border-[#F5F7FF]/22 bg-[#070B18]/65 px-4 py-2 font-mono text-xs font-medium text-[#F5F7FF] backdrop-blur-sm transition-colors duration-150 hover:border-[#369BFF]/70 hover:text-[#369BFF]"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </article>
      </motion.div>
    </div>
  )
}
