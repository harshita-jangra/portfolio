import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, X } from 'lucide-react'
import { audioManager } from '../utils/audioManager.js'

/**
 * Accessible frosted-glass project inspection dialog showing full confirmed
 * features, tech stack, status, note, and external Live Demo / GitHub links.
 */
export function ProjectModal({ project, index, onClose, shouldReduceMotion }) {
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined

    void audioManager.play('modalOpen')
    previousFocusRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        void audioManager.play('modalClose')
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus()
      }
    }
  }, [project, onClose])

  const handleClose = () => {
    void audioManager.play('modalClose')
    onClose()
  }

  if (!project) return null

  const numberLabel = `PROJECT ${String(index + 1).padStart(2, '0')}`
  const isEarlyOrMvp = /mvp|progress|idea|prototype/i.test(project.status)
  const hasFeatures = Array.isArray(project.features) && project.features.length > 0
  const hasStack = Array.isArray(project.stack) && project.stack.length > 0
  const hasLinks = Boolean(project.liveUrl || project.repoUrl)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Frosted dark navy backdrop */}
      <motion.div
        aria-hidden="true"
        onClick={handleClose}
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
        className="fixed inset-0 bg-[#070B18]/82 backdrop-blur-md"
      />

      {/* Modal glass sheet */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
        style={{
          '--glass-glow': 'rgba(54, 155, 255, 0.26)',
          '--glass-border-gradient':
            'linear-gradient(135deg, rgba(245, 247, 255, 0.34) 0%, rgba(54, 155, 255, 0.5) 32%, rgba(245, 247, 255, 0.08) 64%, rgba(197, 31, 80, 0.42) 100%)',
        }}
        className="glass-panel-3d relative z-10 max-h-[calc(100svh-2rem)] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 text-[#F5F7FF] sm:p-8"
      >
        {/* Ambient electric-blue / crimson lighting inside modal */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -left-16 h-48 w-48 rounded-full bg-[#369BFF]/14 blur-3xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-[#C51F50]/16 blur-3xl"
        />

        <div className="relative z-10">
          {/* Header strip */}
          <div className="flex items-start justify-between gap-4 border-b border-[#F5F7FF]/12 pb-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs tracking-widest text-[#369BFF]">
                {numberLabel}
              </span>
              <span
                className={`rounded-full border px-3 py-0.5 font-mono text-[11px] ${
                  isEarlyOrMvp
                    ? 'border-[#C51F50]/45 bg-[#C51F50]/14 text-[#F5F7FF]'
                    : 'border-[#369BFF]/45 bg-[#369BFF]/14 text-[#369BFF]'
                }`}
              >
                {project.status}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              data-sound-cue="none"
              onClick={handleClose}
              aria-label="Close project details"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F5F7FF]/18 bg-[#070B18]/70 text-[#F5F7FF] transition-colors duration-150 hover:border-[#369BFF]/70 hover:text-[#369BFF]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <h3
            id="project-modal-title"
            className="mt-5 font-heading text-2xl font-bold tracking-tight text-[#F5F7FF] sm:text-3xl"
          >
            {project.title}
          </h3>

          <p className="mt-3 text-base leading-relaxed text-[#F5F7FF]/85">{project.summary}</p>

          {project.note && (
            <p className="mt-3 rounded-xl border border-[#369BFF]/25 bg-[#070B18]/55 px-4 py-2.5 font-mono text-xs leading-relaxed text-[#369BFF]">
              {project.note}
            </p>
          )}

          {hasFeatures && (
            <div className="mt-6 border-t border-[#F5F7FF]/12 pt-5">
              <h4 className="font-mono text-xs uppercase tracking-widest text-[#369BFF]">
                Implemented Features
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#F5F7FF]/90">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#369BFF] shadow-[0_0_8px_#369BFF]"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasStack && (
            <div className="mt-6 border-t border-[#F5F7FF]/12 pt-5">
              <h4 className="font-mono text-xs uppercase tracking-widest text-[#369BFF]">
                Technology Stack
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-[#F5F7FF]/16 bg-[#070B18]/70 px-3 py-1 font-mono text-xs text-[#F5F7FF]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#F5F7FF]/12 pt-5">
            {hasLinks ? (
              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open live demo for ${project.title} (opens in a new tab)`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#369BFF] bg-[#369BFF] px-5 py-2.5 font-mono text-xs font-medium text-[#070B18] shadow-[0_0_24px_rgba(54,155,255,0.28)] transition-opacity duration-150 hover:opacity-95"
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
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#F5F7FF]/22 bg-[#070B18]/70 px-5 py-2.5 font-mono text-xs font-medium text-[#F5F7FF] transition-colors duration-150 hover:border-[#369BFF]/70 hover:text-[#369BFF]"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            ) : (
              <p className="font-mono text-xs text-[#F5F7FF]/55">
                Repository &amp; live deployment not published yet.
              </p>
            )}

            <button
              type="button"
              data-sound-cue="none"
              onClick={handleClose}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#F5F7FF]/18 bg-[#101A32]/70 px-4 py-2 font-mono text-xs text-[#F5F7FF]/80 transition-colors duration-150 hover:border-[#F5F7FF]/35 hover:text-[#F5F7FF]"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
