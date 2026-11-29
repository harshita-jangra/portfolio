import { motion, useReducedMotion, useScroll } from 'framer-motion'

/**
 * Decorative vertical SVG circuit trace shown in empty gutter space on >= 1280px viewports.
 * Draws progressively with scroll progress via motion values, or stays static under reduced motion.
 */
export function PageTrace() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-3 z-[6] hidden w-8 text-[#369BFF]/30 xl:block"
    >
      <svg
        viewBox="0 0 32 800"
        fill="none"
        className="h-full w-full"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M 14 40 L 14 180 L 22 192 L 22 360 L 10 374 L 10 560 L 20 574 L 20 760"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength: shouldReduceMotion ? 1 : scrollYProgress }}
        />
        <circle cx="14" cy="40" r="2.5" className="fill-accent/60" />
        <circle cx="22" cy="192" r="2" className="fill-accent/50" />
        <circle cx="10" cy="374" r="2" className="fill-accent/50" />
        <circle cx="20" cy="574" r="2" className="fill-accent/50" />
        <circle cx="20" cy="760" r="2.5" className="fill-accent/60" />
      </svg>
    </div>
  )
}
