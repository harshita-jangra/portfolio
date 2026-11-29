import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { Section, SectionHeading } from '../components/Section.jsx'
import { getEmail, identity, links } from '../data/site.js'

/**
 * Contact section providing a scraper-resistant mailto trigger and external profile links.
 */
export function Contact() {
  const shouldReduceMotion = useReducedMotion()
  const hasEmail = Boolean(getEmail())

  const handleEmailClick = () => {
    const email = getEmail()
    if (email) {
      window.location.href = `mailto:${email}`
    }
  }

  const socialLinks = [
    { label: 'GitHub', href: links.github },
    { label: 'LinkedIn', href: links.linkedin },
  ].filter((item) => Boolean(item.href))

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

  return (
    <Section id="contact">
      <SectionHeading order={6} title="Contact" />

      <motion.div
        {...motionProps}
        className="relative rounded-xl border border-border bg-panel/50 p-6 sm:p-8"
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

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl min-w-0 break-words">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              {identity.location}
            </p>
            <h3 className="mt-2 font-heading text-2xl font-bold text-text sm:text-3xl">
              Let&apos;s connect
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Have a project idea, collaboration, or opportunity in mind? Feel free to reach out.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {hasEmail && (
              <button
                type="button"
                onClick={handleEmailClick}
                aria-label="Send an email"
                className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded border border-accent bg-accent px-5 py-2.5 font-mono text-xs font-medium tracking-wide text-bg transition-opacity duration-150 hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send an email</span>
              </button>
            )}

            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${item.label} profile (opens in a new tab)`}
                className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded border border-border-ui bg-bg/70 px-4 py-2.5 font-mono text-xs font-medium text-text transition-colors duration-150 hover:border-accent hover:text-accent"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </Section>
  )
}
