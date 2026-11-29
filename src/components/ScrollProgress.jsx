import { motion, useReducedMotion, useScroll } from 'framer-motion'

/**
 * Fixed top scroll-progress bar styled in the continuous electric-blue to magenta palette.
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
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[linear-gradient(90deg,#369BFF_0%,#22D3EE_38%,#A78BFA_72%,#EC4899_100%)] shadow-[0_0_12px_rgba(54,155,255,0.65)]"
    />
  )
}
