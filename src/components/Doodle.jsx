import { motion, useReducedMotion } from 'framer-motion'

const DOODLE_PATHS = [
  {
    viewBox: '0 0 40 14',
    className: 'h-3.5 w-10',
    d: 'M 2 9 Q 10 2, 19 8 T 38 6',
  },
  {
    viewBox: '0 0 24 24',
    className: 'h-5 w-5',
    d: 'M 12 2 L 14 10 L 22 12 L 14 14 L 12 22 L 10 14 L 2 12 L 10 10 Z',
  },
  {
    viewBox: '0 0 20 28',
    className: 'h-6 w-4',
    d: 'M 14 3 L 6 3 L 6 25 L 14 25',
  },
  {
    viewBox: '0 0 32 20',
    className: 'h-4 w-8',
    d: 'M 2 15 Q 14 14, 26 7 M 20 5 L 28 6.5 L 24 13',
  },
]

/**
 * Deterministic decorative hand-drawn SVG stroke accent for section headings.
 */
export function Doodle({ order = 0 }) {
  const shouldReduceMotion = useReducedMotion()
  const index = Math.abs(Number(order) || 0) % DOODLE_PATHS.length
  const shape = DOODLE_PATHS[index]

  return (
    <svg
      viewBox={shape.viewBox}
      fill="none"
      aria-hidden="true"
      className={`shrink-0 text-accent/65 ${shape.className}`}
    >
      <motion.path
        d={shape.d}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.3 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={
          shouldReduceMotion ? { duration: 0 } : { duration: 0.55, ease: 'easeOut' }
        }
      />
    </svg>
  )
}
