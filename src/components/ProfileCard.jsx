import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

function extractHandle(url) {
  try {
    const { pathname } = new URL(url)
    const segments = pathname.split('/').filter(Boolean)
    return segments.length > 0 ? segments[segments.length - 1] : null
  } catch {
    return null
  }
}

/**
 * Reusable coding-platform link card showing platform name and handle derived from the URL.
 */
export function ProfileCard({ platformName, url, index, shouldReduceMotion }) {
  const handle = extractHandle(url)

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
        transition: {
          duration: 0.4,
          delay: Math.min(index * 0.08, 0.24),
          ease: 'easeOut',
        },
      }

  return (
    <motion.li {...motionProps} className="h-full">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${platformName} profile (opens in a new tab)`}
        className="profile-card group flex h-full items-center justify-between gap-3 rounded-xl border border-border bg-panel/50 p-5 transition-[border-color,box-shadow] duration-200"
      >
        <div className="min-w-0">
          <h3 className="font-heading text-lg font-bold text-text transition-colors duration-150 group-hover:text-accent">
            {platformName}
          </h3>
          {handle && (
            <p className="mt-1 truncate font-mono text-xs text-muted">{handle}</p>
          )}
        </div>

        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-accent"
          aria-hidden="true"
        />
      </a>
    </motion.li>
  )
}
