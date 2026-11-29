import { motion, useReducedMotion } from 'framer-motion'
import { EducationCard } from '../components/EducationCard.jsx'
import { Section, SectionHeading } from '../components/Section.jsx'
import { education, goals, identity, interests, learning } from '../data/site.js'

/**
 * About section rendering intro, learning focus, availability/goals, a subtle handwritten
 * interests note, and the EducationCard in a two-column desktop layout.
 */
export function About() {
  const shouldReduceMotion = useReducedMotion()

  const getMotionProps = (delay = 0) =>
    shouldReduceMotion
      ? {
          initial: false,
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0 },
        }
      : {
          initial: { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.45, delay, ease: 'easeOut' },
        }

  const openToItems = [
    ...(Array.isArray(goals?.openTo) ? goals.openTo : []),
    ...(goals?.interest ? [goals.interest] : []),
  ]

  const directionItems = [
    goals?.shortTerm ? { label: 'Short term', value: goals.shortTerm } : null,
    goals?.longTerm ? { label: 'Long term', value: goals.longTerm } : null,
  ].filter(Boolean)

  return (
    <Section id="about">
      <SectionHeading order={1} title="About" />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start md:gap-8">
        {/* Left column: factual intro, learning pills, open-to items, direction, and note */}
        <div className="min-w-0 space-y-8 break-words md:col-span-7">
          {identity.intro && (
            <motion.p
              {...getMotionProps(0)}
              className="max-w-prose text-base leading-relaxed text-text sm:text-lg"
            >
              {identity.intro}
            </motion.p>
          )}

          {Array.isArray(learning) && learning.length > 0 && (
            <motion.div {...getMotionProps(0.06)}>
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                What I&apos;m learning
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {learning.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-border bg-panel/50 px-3.5 py-1 font-mono text-xs text-text"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {openToItems.length > 0 && (
            <motion.div {...getMotionProps(0.12)}>
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent">Open to</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {openToItems.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-border bg-bg/70 px-3 py-1 font-mono text-xs text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {directionItems.length > 0 && (
            <motion.div {...getMotionProps(0.18)}>
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                Where this is going
              </h3>
              <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {directionItems.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-border bg-panel/40 px-4 py-3"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-text">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          )}

          {Array.isArray(interests) && interests.length > 0 && (
            <motion.div {...getMotionProps(0.24)} className="flex items-center gap-2.5 pt-1">
              <svg
                viewBox="0 0 36 20"
                fill="none"
                aria-hidden="true"
                className="h-5 w-9 shrink-0 text-accent"
              >
                <path
                  d="M2 15C10 15 16 7 29 9"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <path
                  d="M25 5.5L30.5 9.2L25.2 13"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="font-hand text-xl text-muted">
                Also: {interests.join(', ')}
              </p>
            </motion.div>
          )}
        </div>

        {/* Right column: Education card */}
        <motion.div {...getMotionProps(0.1)} className="min-w-0 md:col-span-5">
          <EducationCard education={education} />
        </motion.div>
      </div>
    </Section>
  )
}
