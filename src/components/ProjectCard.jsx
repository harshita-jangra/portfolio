import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

/**
 * Blueprint-styled project card ("drawing sheet") rendering confirmed fields from project data.
 * Null or empty optional fields are omitted entirely.
 */
export function ProjectCard({ project, index, shouldReduceMotion }) {
  const sheetLabel = `SHEET ${String(index + 1).padStart(2, '0')}`
  const isEarlyOrMvp = /mvp|progress|idea|prototype/i.test(project.status)

  const hasFeatures = Array.isArray(project.features) && project.features.length > 0
  const hasStack = Array.isArray(project.stack) && project.stack.length > 0
  const hasLinks = Boolean(project.liveUrl || project.repoUrl)

  const motionProps = shouldReduceMotion
    ? {
        initial: false,
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0 },
      }
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: {
          duration: 0.45,
          delay: Math.min(index * 0.08, 0.32),
          ease: 'easeOut',
        },
      }

  return (
    <motion.article
      {...motionProps}
      className="project-card relative flex h-full min-w-0 flex-col break-words rounded-xl border border-border bg-panel/50 p-6 transition-[transform,border-color,box-shadow] duration-200"
    >
      {/* Drawing sheet header strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <span className="font-mono text-xs tracking-widest text-muted">{sheetLabel}</span>
        <span
          className={`rounded border px-2.5 py-0.5 font-mono text-[11px] ${
            isEarlyOrMvp
              ? 'border-accent/60 bg-accent/15 text-accent'
              : 'border-border bg-bg/70 text-muted'
          }`}
        >
          {project.status}
        </span>
      </div>

      {/* Title and summary */}
      <h3 className="mt-4 font-heading text-xl font-bold text-text">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>

      {/* Optional handwritten note */}
      {project.note && (
        <div className="mt-3">
          <p className="font-hand text-lg leading-snug text-accent">{project.note}</p>
          <svg
            viewBox="0 0 180 8"
            fill="none"
            aria-hidden="true"
            className="mt-0.5 h-2 w-40 text-accent/60"
            preserveAspectRatio="none"
          >
            <path
              d="M2 5C45 2 120 7 178 3"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}

      {/* Optional features list */}
      {hasFeatures && (
        <ul className="mt-4 space-y-1.5 text-sm text-text">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Spacer pushes stack and links cleanly to the card bottom */}
      <div className="mt-auto pt-5">
        {hasStack && (
          <ul aria-label={`${project.title} tech stack`} className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded border border-border bg-bg/70 px-2.5 py-0.5 font-mono text-xs text-text"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        {hasLinks && (
          <div className={`flex flex-wrap gap-3 ${hasStack ? 'mt-4 border-t border-border pt-4' : ''}`}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live demo for ${project.title} (opens in a new tab)`}
                className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded border border-accent bg-accent px-4 py-2 font-mono text-xs font-medium text-bg transition-opacity duration-150 hover:opacity-90"
              >
                <span>Live demo</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View GitHub repository for ${project.title} (opens in a new tab)`}
                className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded border border-border-ui bg-bg/70 px-4 py-2 font-mono text-xs font-medium text-text transition-colors duration-150 hover:border-accent hover:text-accent"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  )
}
