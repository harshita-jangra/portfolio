import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, GitPullRequest } from 'lucide-react'
import { Section, SectionHeading } from '../components/Section.jsx'
import { openSource } from '../data/openSource.js'
import { links } from '../data/site.js'

/**
 * Open Source section showcasing PivotKit contributions and credited PR links from data.
 */
export function OpenSource() {
  const shouldReduceMotion = useReducedMotion()

  const motionProps = shouldReduceMotion
    ? {
        initial: false,
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0 },
      }
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.45, ease: 'easeOut' },
      }

  const contributions = Array.isArray(openSource.creditedContributions)
    ? openSource.creditedContributions
    : []

  const actionLinks = [
    openSource.upstreamUrl
      ? {
          label: 'View upstream repository',
          href: openSource.upstreamUrl,
          primary: true,
        }
      : null,
    openSource.forkUrl
      ? {
          label: 'My fork',
          href: openSource.forkUrl,
          primary: false,
        }
      : null,
    openSource.releaseNotesUrl
      ? {
          label: 'Release notes',
          href: openSource.releaseNotesUrl,
          primary: false,
        }
      : null,
  ].filter(Boolean)

  return (
    <Section id="open-source">
      <SectionHeading order={4} title="Open Source" />

      <motion.article
        {...motionProps}
        className="relative min-w-0 break-words rounded-xl border border-border bg-panel/50 p-6 sm:p-8"
      >
        {/* Blueprint corner registration marks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1.5 -left-1.5 h-3.5 w-3.5 border-t-2 border-l-2 border-accent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1.5 -right-1.5 h-3.5 w-3.5 border-t-2 border-r-2 border-accent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 border-accent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-accent"
        />

        <div className="flex items-center gap-2.5">
          <GitPullRequest className="h-5 w-5 text-accent" aria-hidden="true" />
          <h3 className="font-heading text-2xl font-bold text-text">{openSource.projectName}</h3>
        </div>

        {openSource.description && (
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted sm:text-base">
            {openSource.description}
          </p>
        )}

        {contributions.length > 0 && (
          <div className="mt-6 border-t border-border pt-5">
            <h4 className="font-mono text-xs uppercase tracking-widest text-accent">
              Credited contributions
            </h4>

            <ul className="mt-3 flex flex-wrap gap-3">
              {contributions.map((item) => (
                <li key={item.number}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View pull request #${item.number} on ${openSource.projectName} (opens in a new tab)`}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded border border-border-ui bg-bg/70 px-3.5 py-2 font-mono text-xs text-text transition-colors duration-150 hover:border-accent hover:text-accent"
                  >
                    <span>PR #{item.number}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            {openSource.creditedNote && (
              <p className="mt-3 font-hand text-lg text-accent">{openSource.creditedNote}</p>
            )}
          </div>
        )}

        {(actionLinks.length > 0 || links.github) && (
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
            {actionLinks.map((action) => (
              <a
                key={action.label}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${action.label} for ${openSource.projectName} (opens in a new tab)`}
                className={
                  action.primary
                    ? 'inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded border border-accent bg-accent px-4 py-2 font-mono text-xs font-medium text-bg transition-opacity duration-150 hover:opacity-90'
                    : 'inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded border border-border-ui bg-bg/70 px-4 py-2 font-mono text-xs font-medium text-text transition-colors duration-150 hover:border-accent hover:text-accent'
                }
              >
                <span>{action.label}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}

            {links.github && (
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View more contributions on GitHub (opens in a new tab)"
                className="ml-auto inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 px-1 font-mono text-xs text-muted underline decoration-border underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
              >
                <span>More on GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </motion.article>
    </Section>
  )
}
