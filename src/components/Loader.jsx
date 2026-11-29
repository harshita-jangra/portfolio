import { useCallback, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { identity } from '../data/site.js'

const LOADER_SESSION_KEY = 'portfolio_intro_seen'

function readShouldShowLoader() {
  if (typeof window === 'undefined') return false
  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return false
  }
  try {
    return window.sessionStorage.getItem(LOADER_SESSION_KEY) !== '1'
  } catch {
    return true
  }
}

function markLoaderSeen() {
  try {
    window.sessionStorage.setItem(LOADER_SESSION_KEY, '1')
  } catch {
    // Ignore storage errors (e.g. private browsing).
  }
}

/**
 * First-visit blueprint intro overlay showing SVG sheet lines and site identity text.
 * Non-blocking, skippable by click or key press, and disabled under reduced motion.
 */
export function Loader() {
  const shouldReduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(readShouldShowLoader)
  const [exiting, setExiting] = useState(false)

  const dismiss = useCallback(() => {
    markLoaderSeen()
    setExiting(true)
  }, [])

  useEffect(() => {
    if (!visible || shouldReduceMotion) return undefined

    markLoaderSeen()

    const exitTimer = window.setTimeout(() => {
      setExiting(true)
    }, 850)

    const unmountTimer = window.setTimeout(() => {
      setVisible(false)
    }, 1150)

    const handleKeyDown = () => {
      dismiss()
    }

    window.addEventListener('keydown', handleKeyDown, { once: true })

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(unmountTimer)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [visible, shouldReduceMotion, dismiss])

  useEffect(() => {
    if (!exiting || !visible) return undefined
    const timer = window.setTimeout(() => setVisible(false), 240)
    return () => window.clearTimeout(timer)
  }, [exiting, visible])

  if (shouldReduceMotion || !visible) {
    return null
  }

  return (
    <motion.div
      aria-hidden="true"
      onClick={dismiss}
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      className="fixed inset-0 z-[60] flex cursor-pointer items-center justify-center bg-bg/95 px-6 backdrop-blur-sm"
    >
      <div className="relative flex w-full max-w-md flex-col items-center p-8 text-center">
        <svg
          viewBox="0 0 360 160"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full text-accent/60"
          preserveAspectRatio="none"
        >
          <motion.rect
            x="4"
            y="4"
            width="352"
            height="152"
            rx="10"
            stroke="currentColor"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          />
          <motion.path
            d="M 18 24 L 44 24 M 316 136 L 342 136"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
          />
        </svg>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15, ease: 'easeOut' }}
          className="font-heading text-2xl font-bold tracking-tight text-text sm:text-3xl"
        >
          {identity.name}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.28, ease: 'easeOut' }}
          className="mt-2 font-mono text-xs tracking-wider text-accent"
        >
          {identity.tagline}
        </motion.p>
      </div>
    </motion.div>
  )
}
