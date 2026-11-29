import { motion, useReducedMotion, useScroll } from 'framer-motion'

/**
 * Fixed top scroll-progress bar driven by framer-motion's scrollYProgress motion value.
 */
export function ScrollProgress() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()

  if (shouldReduceMotion) {
    return null
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-accent"
    />
  )
}
